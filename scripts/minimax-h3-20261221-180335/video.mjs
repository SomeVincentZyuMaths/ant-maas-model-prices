import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {basename} from 'node:path'
const run=basename(fileURLToPath(new URL('.',import.meta.url)))
const root=s=>new URL('../../'+s,import.meta.url)
const read=s=>fs.readFileSync(root('private/'+s+'.txt'),'utf8').trim()
const host=new URL(read('baseurl'))
if(host.origin!=='https://maas-api.antdigital.com')throw Error('host')
const headers={Authorization:'Bearer '+read('apikey'),'Content-Type':'application/json'}
const art='15秒，9:16竖屏复古街机厅玩具广告，微缩模型实拍质感。图1只参考角色轮廓与配色：将它制作成一只橘红色短绒毛玩偶，方块宽身体、两颗黑色小方形刺绣眼睛、四只短脚、白色缝线包边。不要嘴巴，不要大眼睛。主角占画面宽度一半。薄荷绿金属抓娃娃机，樱桃红摇杆，奶油黄暖光，玻璃上有柔和反光。微距镜头，精致可见的绒毛纤维，真实重力和弹性。全片无真人、无对白、无字幕、无可读文字。只要投币声、马达声、绒毛摩擦和街机奖励提示音。'
const a='开场微距，一枚金色代币沿薄荷绿色机身滚入投币槽，咔哒一声。焦点穿过玻璃落在玩偶堆里唯一的橘红小螃蟹身上，它悄悄从许多淡紫色毛绒小信封里冒出头。镜头低角度仰拍，一只银色三爪机械夹从正上方缓缓降下。近景，爪子合拢，柔软的橘红色玩偶被夹得鼓起来，四只小短脚开心地蹬动。镜头随它上升，背后的灯泡依次亮起，仿佛中大奖。最后机械爪停在半空，灯光突然变红，一只红色挂锁图标亮起，喜剧停顿。'
const b='开场特写，银色三爪夹着橘红小螃蟹毛绒玩偶悬在娃娃机内，四只小脚努力蹬动。镜头跟随爪子横移到奖品洞口上方，夹子松开，玩偶落入透明螺旋滑道。镜头沿滑道向下跟拍，一路滚过淡紫色毛绒信封。切到机身底部的金属退币口特写，玩偶卡在小小的退币口，艰难挤出，突然噗地弹出，变成一枚扁平的圆形金色代币。最后微距拍摄代币在托盘上摇晃停下，币面清晰浮雕着图1的小螃蟹轮廓，啪嗒一个小红挂锁落在币上，定格一秒。'
const url='data:image/png;base64,'+fs.readFileSync(root('images/claude.clawd.png')).toString('base64')
const out='output/'+run+'/'
fs.mkdirSync(root(out),{recursive:true})
for(const n of [1,2]){
 const state=root('private/'+run+'-'+n+'.json')
 const file=root(out+'part'+n+'.mp4')
 if(fs.existsSync(file))continue
 const submit=!fs.existsSync(state)
 if(submit&&!process.argv.includes('--submit'))continue
 const id=submit?'':JSON.parse(fs.readFileSync(state)).id
 if(!submit&&!id)throw Error('check state')
 const prompt=art+(n===1?a:b)
 const body={model:'minimax-h3',duration:15,resolution:'768P',ratio:'9:16',generate_audio:true,content:[{type:'text',text:prompt},{type:'image_url',role:'reference_image',image_url:{url}}]}
 const route=submit?'/v2/video_generation':'/v2/query/video_generation/'+encodeURIComponent(id)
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
