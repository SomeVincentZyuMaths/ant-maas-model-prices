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
const prompt="30秒9:16竖屏动画喜剧，参考图1中的Clawd代表Claude账号，主角始终保持橘红色扁方身体、两个黑色小方眼、四条小方腿和短小方钳，造型一致。画面下方留字幕空间。不要文字、对白、旁白、字幕，只有动作音效和轻快配乐。你是本片导演。以下旁白仅供理解故事和创意，绝对不要朗读或写入画面：你说得对，但是「Claude账号被Anthropic封禁」是由Anthropic自主研发的一款全新账号风控体验。事件发生在一个被称作「服务条款」的合规世界中，在这里，被风控选中的人将被授予「封禁通知」，导引审查之力。用户将扮演一位名为「Claude账号」的神秘角色，在自由的使用中邂逅性格各异、能力独特的提示词们，和它们一起完成复杂任务，触碰政策边界——同时，逐步发掘「账号被Anthropic封禁」的真相。。请完全自由地设计场景、美术风格、剧情、视觉隐喻、镜头语言和结局。用一本正经的史诗游戏宣传片口吻呈现荒谬的账号封禁体验，动作丰富，主角可爱，前后有因果，最后有意外的喜剧反转。"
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
