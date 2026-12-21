import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {basename} from 'node:path'
import {fileURLToPath} from 'node:url'
const run=basename(fileURLToPath(new URL('.',import.meta.url)))
const root=s=>new URL('../../'+s,import.meta.url)
const out=root('output/'+run+'/')
mkdirSync(out,{recursive:true})
const path=s=>fileURLToPath(new URL(s,out))
const config=s=>readFileSync(root('private/'+s+'.txt'),'utf8').trim()
const base=new URL(config('baseurl'))
if(base.origin!=='https://maas-api.antdigital.com') throw Error('网关地址异常')
const state=root('private/'+run+'.json')
const headers={Authorization:'Bearer '+config('apikey'),'Content-Type':'application/json'}
const submit=!existsSync(state)
if(submit&&!process.argv.includes('--submit')) throw Error('尚未提交')
const id=submit?'':JSON.parse(readFileSync(state)).id
if(!submit&&!id)throw Error('检查任务记录')
const prompt='15秒，9:16竖屏，单一连续镜头，复古16位像素街机游戏的立体微缩世界，等距视角，深靛蓝夜色、青绿色发光电路和琥珀橙像素光点。参考图1是主角造型，橘红色方块小螃蟹，白色轮廓，两颗黑方眼，四条小短腿，始终居中。0至4秒，主角在发光的电脑键盘小岛上轻轻蹦跳，背景漂浮着柔和的像素星星，镜头缓慢推近。4至8秒，一道水平红色扫描光从脚底向上扫过，主角悬浮起来，从脚到头逐渐拆成数百个发亮的橘红小方块。8至12秒，所有小方块像一道优美的螺旋星河环绕中心旋转，随后紧密聚合。12至15秒，小方块拼成一个鲜红色的巨大像素挂锁，金色锁扣咔哒合拢，悬浮在键盘上，停留一秒。动作因果清晰，前后始终是同一场景，绝不切镜，不出现第二只螃蟹。无文字、无人、无对白、无字幕。只要轻巧街机音效和清脆的上锁声。'
let body
if(submit){
 const url='data:image/png;base64,'+readFileSync(root('images/claude.clawd.png')).toString('base64')
 body=JSON.stringify({model:'wan3.0-video',input:{prompt,media:[{type:'reference_image',url}]},parameters:{resolution:'480P',duration:15,ratio:'9:16',audio:true}})
 writeFileSync(state,JSON.stringify({status:'submitting'}),{flag:'wx'})
 headers['X-DashScope-Async']='enable'
}
const res=await fetch(new URL(submit?'/api/v1/services/aigc/video-generation/video-synthesis':'/api/v1/tasks/'+encodeURIComponent(id),base),{method:submit?'POST':'GET',headers,body,redirect:'error',signal:AbortSignal.timeout(60000)})
const data=await res.json()
const task=data.output
console.log(res.status,task?.task_status,task?.message?.slice(0,180),data.error?.message?.slice(0,160),data.usage)
if(!res.ok||!task)process.exit(1)
writeFileSync(state,JSON.stringify({id:task.task_id||id,status:task.task_status,checked:new Date(),usage:data.usage}))
if(task.task_status==='SUCCEEDED'&&!existsSync(path('original.mp4'))){
 const link=new URL(task.video_url)
 if(link.protocol!=='https:')throw Error('地址错误')
 const r=await fetch(link,{signal:AbortSignal.timeout(120000)})
 const bytes=Buffer.from(await r.arrayBuffer())
 if(!r.ok||bytes.toString('ascii',4,8)!=='ftyp')throw Error('下载失败')
 writeFileSync(path('original.mp4'),bytes,{flag:'wx'})
}
