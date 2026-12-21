import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { setTimeout as sleep } from 'node:timers/promises'
const run = basename(fileURLToPath(new URL('.', import.meta.url)))
const path = name => new URL('../../' + name, import.meta.url)
const config = name => readFileSync(path('private/' + name + '.txt'), 'utf8').trim()
const base = new URL(config('baseurl'))
if (base.origin !== 'https://maas-api.antdigital.com') throw Error('请检查网关')
const state = path('private/' + run + '.json')
const dir = path('output/' + run + '/')
mkdirSync(dir, {recursive:true})
const file = new URL('clawd.mp4',dir)
const headers = {Authorization:'Bearer ' + config('apikey'), 'Content-Type':'application/json'}
async function request(route, body) {
  const res = await fetch(new URL(route,base), {headers, redirect:'error',signal:AbortSignal.timeout(60000),
    method:body?'POST':'GET',body:JSON.stringify(body)})
  const data = await res.json()
  if (!res.ok || data.base_resp?.status_code) throw Error([res.status,data.error?.message,data.base_resp?.status_msg].join(' ').slice(0,240))
  return data
}
if (process.argv.includes('--submit') && !existsSync(state)) {
  const image = readFileSync(path('images/claude.clawd.png')).toString('base64')
  const prompt = "以参考图中橘红色像素小螃蟹Clawd为唯一主角，始终保留两只黑色方眼、四条方腿、白色贴纸描边。竖屏二次元平涂喜剧动画，青蓝与柠檬黄的夜间赛道，夸张弹性，清晰动作。0到4秒，低机位跟拍小螃蟹驾驶迷你黄色卡丁车冲上霓虹赛道，尾气喷出星星。4到8秒，弯道漂移，主角一骑绝尘，前方黑白格终点拱门和金色奖杯闪闪发光。8到11秒，正面慢镜头，主角冲破终点彩带，兴奋举钳，金色纸屑漫天。11到13秒，突然一块巨大的红色禁止通行圆牌从天而降，像捕兽网一样套住主角，空车继续冲出画面。13到15秒，特写，小螃蟹卡在禁止标志的斜杠后面，四条短腿悬空扑腾，呆滞眨眼，喜剧定格。无文字无字幕无人声无音乐，只配引擎、漂移、欢呼、突然刹车和滑稽弹簧音效。"
  const data = await request('/v2/video_generation',{model:'minimax-h3-fast',duration:15,resolution:'480P',ratio:'9:16',style:'style1',generate_audio:true,
    content:[{type:'text',text:prompt},{type:'image_url',role:'reference_image',image_url:{url:'data:image/png;base64,'+image}}]})
  const id = data.task_id ?? data.task?.task_id ?? data.data?.task_id
  writeFileSync(state,JSON.stringify(id?{id}:data),{flag:'wx'})
  if(!id) throw Error('检查私有任务记录')
}
const {id} = JSON.parse(readFileSync(state))
if(!id) throw Error('无任务号')
while (!existsSync(file)) {
  const data = await request('/v2/query/video_generation/'+encodeURIComponent(id))
  const task = data.task ?? data.data?.task ?? data
  console.log(task.status,Object.keys(task))
  writeFileSync(path('private/'+run+'-status.json'),JSON.stringify({status:task.status,error:task.error,checkedAt:new Date()}))
  if(task.status==='succeeded'){
    const url = new URL(task.video?.url ?? task.url ?? task.output?.url ?? task.content?.url)
    if(url.protocol!=='https:') throw Error('下载地址异常')
    const res=await fetch(url,{signal:AbortSignal.timeout(120000)})
    const bytes=Buffer.from(await res.arrayBuffer())
    if(!res.ok || bytes.toString('ascii',4,8)!=='ftyp') throw Error('视频下载失败')
    writeFileSync(file,bytes,{flag:'wx'})
    break
  }
  if(!process.argv.includes('--watch') || !['running','queued','pending','processing'].includes(task.status)) break
  await sleep(25000)
}
