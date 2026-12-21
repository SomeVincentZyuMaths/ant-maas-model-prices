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
const prompt="30秒9:16竖屏动画喜剧，参考图1中的Clawd代表Claude账号，主角始终保持橘红色扁方身体、两个黑色小方眼、四条小方腿和短小方钳，造型一致。画面下方留字幕空间。不要文字、对白、旁白、字幕，只有动作音效和轻快配乐。微缩甜品店，手工黏土定格动画，薄荷绿和草莓红配色。0到5秒，Clawd戴白色小厨师帽站在旋转蛋糕台上，双钳挤奶油。5到10秒，奶油螺旋上升，一座华丽的三层蛋糕完成，主角骄傲叉腰。10到15秒，金色聚光灯下巨大银色餐罩从天而降，把它罩住。15到20秒，餐罩掀起，小螃蟹赫然坐在蛋糕最顶上成了装饰，慌忙拔腿挣脱奶油。20到25秒，沿着蛋糕滑梯飞速滑下，纵身跃向自由，落入透明的外卖蛋糕盒。25到30秒，盒盖啪地合上，红丝带自动扎成禁止符号。特写，小螃蟹隔着透明盒盖呆呆眨眼，厨师帽落下遮住眼睛。"
let body
if(submit){
 const url='data:image/png;base64,'+readFileSync(root('images/claude.clawd.png')).toString('base64')
 body=JSON.stringify({model:'happywan',input:{prompt,media:[{type:'reference_image',url}]},parameters:{resolution:'480P',duration:30,ratio:'9:16',audio:true}})
 writeFileSync(state,JSON.stringify({status:'submitting'}),{flag:'wx'})
 headers['X-DashScope-Async']='enable'
}
const res=await fetch(new URL(submit?'/api/v1/services/aigc/video-generation/video-synthesis':'/api/v1/tasks/'+encodeURIComponent(id),base),{method:submit?'POST':'GET',headers,body,redirect:'error',signal:AbortSignal.timeout(60000)})
const data=await res.json()
const task=data.output
console.log(res.status,task?.task_status,task?.message?.slice(0,180),data.error?.message?.slice(0,160),data.usage,data.code,data.message?.slice(0,180))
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
