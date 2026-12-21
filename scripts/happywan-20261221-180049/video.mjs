import {execFileSync} from 'node:child_process'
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
const prompt='直接从画面中被拍扁的橘红色方块小螃蟹开始。始终保留两颗小黑方眼、白色描边，不要大眼睛。竖屏轻喜剧，镜头连贯，主角在画面中间。0到5秒，一阵风把地上扁平的小螃蟹像一张邮票卷起，镜头跟随它贴在一个乳白色信封上。背景神殿折叠成纸，展开为立体手工纸雕风格的薄荷绿复古邮局，暖黄色灯光，彩纸纤维、定格动画质感。5到10秒，贴着橘红小螃蟹邮票的信封落上分拣传送带，穿过黄铜齿轮，扫描光扫过它，亮起红叉。10到16秒，小螃蟹邮票从信封上挣脱，弹回正常的橘红色方块身体四只短腿，跳上一架蓝色纸飞机，冲出邮局窗口。16到21秒，侧面跟拍小螃蟹乘纸飞机穿越层叠彩纸屋顶，绕一大圈又飞进同一座邮局的红色邮箱。21到25秒，邮箱后盖弹开，小螃蟹和刚才的信封一起滑出来，信封上是鲜红的回转箭头。主角呆住不动，一片小纸屑慢慢落在头顶，停顿收尾。无文字，无对白，无旁白，轻快拨弦乐，纸张沙沙声和弹簧音效。'
let body
if(submit){
 execFileSync('ffmpeg',['-v','error','-y','-sseof','-1','-i',path('opening.mp4'),'-update','1','-fps_mode','passthrough',path('last-frame.png')])
 const url='data:image/png;base64,'+readFileSync(path('last-frame.png')).toString('base64')
 body=JSON.stringify({model:'happywan',input:{prompt,media:[{type:'first_frame',url}]},parameters:{resolution:'480P',duration:25,ratio:'9:16',audio:true}})
 headers['X-DashScope-Async']='enable'
}
const res=await fetch(new URL(submit?'/api/v1/services/aigc/video-generation/video-synthesis':'/api/v1/tasks/'+encodeURIComponent(id),base),{method:submit?'POST':'GET',headers,body,redirect:'error',signal:AbortSignal.timeout(60000)})
const data=await res.json()
const task=data.output
console.log(res.status,task?.task_status,task?.message?.slice(0,180),data.error?.message?.slice(0,160),data.usage)
if(!res.ok||!task)process.exit(1)
writeFileSync(state,JSON.stringify({id:task.task_id||id,status:task.task_status,checked:new Date(),usage:data.usage}))
if(task.task_status==='SUCCEEDED'&&!existsSync(path('continuation.mp4'))){
 const link=new URL(task.video_url)
 if(link.protocol!=='https:')throw Error('地址错误')
 const r=await fetch(link,{signal:AbortSignal.timeout(120000)})
 const bytes=Buffer.from(await r.arrayBuffer())
 if(!r.ok||bytes.toString('ascii',4,8)!=='ftyp')throw Error('下载失败')
 writeFileSync(path('continuation.mp4'),bytes,{flag:'wx'})
}
