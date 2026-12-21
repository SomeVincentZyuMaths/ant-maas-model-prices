import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {basename} from 'node:path'
const run=basename(fileURLToPath(new URL('.',import.meta.url)))
const wan=run.startsWith('wan')
const root=s=>new URL('../../'+s,import.meta.url)
const read=s=>fs.readFileSync(root('private/'+s+'.txt'),'utf8').trim()
const host=new URL(read('baseurl'))
if(host.origin!=='https://maas-api.antdigital.com')throw Error('host')
const headers={Authorization:'Bearer '+read('apikey'),'Content-Type':'application/json'}
const art='以参考图片中的小螃蟹为唯一主角，橘红像素方块身体、黑色小方眼、四条方腿、白色贴纸描边，造型始终一致。日系二次元平涂喜剧，竖屏，深蓝夜空、紫色霓虹和橘红高对比，场景是云端的程序员工作站。禁止对白、旁白、字幕和可读文字。只要动作音效和轻快电子配乐。'
const a='0-5秒，推镜头，小螃蟹在电脑前兴奋地飞速敲击键盘，键盘冒出小星星。5-10秒，屏幕里代码化作无数彩色方块往外涌，主角兴奋地腾空，双臂残影。10-15秒，天空突然变红，巨大的红色机械独眼在云端睁开，聚光灯锁定小螃蟹，主角僵住，汗珠滑落。'
const b='0-5秒，云端悬浮电脑工作站上方一只巨型机械红眼盯着主角，小螃蟹跳下键盘向右狂奔，成群红色三角警告弹窗紧追，侧面跟拍。5-10秒，小螃蟹跨越一道发光的红色虚线，机械眼射出红色激光精准打中它，夸张白烟腾起。10-15秒，烟雾散开，原地只剩一座刻着螃蟹图标的灰色小墓碑，一朵小白花弹出，镜头缓慢推进，荒诞定格。'
const url='data:image/png;base64,'+fs.readFileSync(root('images/claude.clawd.png')).toString('base64')
const out='output/'+run+'/'
fs.mkdirSync(root(out),{recursive:true})
for(const n of wan?[1]:[1,2]){
 const state=root('private/'+run+'-'+n+'.json')
 const file=root(out+'part'+n+'.mp4')
 if(fs.existsSync(file))continue
 const submit=!fs.existsSync(state)
 if(wan && submit) headers['X-DashScope-Async']='enable'
 if(submit&&!process.argv.includes('--submit'))continue
 const id=submit?'':JSON.parse(fs.readFileSync(state)).id
 if(!submit&&!id)throw Error('check state')
 const prompt=art+(wan?a+'接着进入后半段，第16至30秒按以下相对时间展开：'+b:n===1?a:b)
 const body=wan?{model:'wan3.0-video',input:{prompt,media:[{type:'reference_image',url}]},parameters:{duration:30,resolution:'480P',ratio:'9:16',audio:true}}:{model:'minimax-h3',duration:15,resolution:'768P',ratio:'9:16',generate_audio:true,content:[{type:'text',text:prompt},{type:'image_url',role:'reference_image',image_url:{url}}]}
 const route=submit?(wan?'/api/v1/services/aigc/video-generation/video-synthesis':'/v2/video_generation'):(wan?'/api/v1/tasks/':'/v2/query/video_generation/')+encodeURIComponent(id)
 const r=await fetch(new URL(route,host),{method:submit?'POST':'GET',headers,body:submit?JSON.stringify(body):undefined,redirect:'error',signal:AbortSignal.timeout(90000)})
 const data=await r.json()
 const task=data.output??data.task??data.data?.task??data
 const status=task.task_status??task.status
 console.log(run,n,r.status,status,(data.error?.message??task.message??task.error?.message??data.base_resp?.status_msg??'').slice(0,200))
 if(!r.ok||data.base_resp?.status_code)break
 const info={id:id||task.task_id||task.id,status,checked:new Date(),usage:data.usage??task.usage}
 fs.writeFileSync(state,JSON.stringify(info.id?info:data))
 if(status?.toLowerCase()==='succeeded'){
 const link=new URL(task.video_url??task.content?.url)
 if(link.protocol!=='https:')throw Error('download')
 const result=await fetch(link,{signal:AbortSignal.timeout(120000)})
 const buf=Buffer.from(await result.arrayBuffer())
 if(!result.ok||buf.toString('ascii',4,8)!=='ftyp')throw Error('download')
 fs.writeFileSync(file,buf,{flag:'wx'})
 }
}
