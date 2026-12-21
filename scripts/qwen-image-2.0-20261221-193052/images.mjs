import fs from 'node:fs'
import {basename} from 'node:path'
import {fileURLToPath} from 'node:url'
const name=basename(fileURLToPath(new URL('.',import.meta.url)))
const root=s=>new URL('../../'+s,import.meta.url)
const out=root('output/'+name+'/')
fs.mkdirSync(out,{recursive:true})
const read=s=>fs.readFileSync(root('private/'+s+'.txt'),'utf8').trim()
const host=new URL(read('baseurl'))
if(host.origin!=='https://maas-api.antdigital.com')throw Error('host')
const image='data:image/png;base64,'+fs.readFileSync(root('images/claude.clawd.png')).toString('base64')
const style='仅参考输入图主角造型，重新绘制整幅9:16竖屏无边框动画电影分镜。主角Clawd是橘红色扁宽矩形像素小螃蟹，两颗黑方眼、两只短小方钳、四条短方腿，没嘴，极简呆萌，保持原图轮廓。统一美术为多层剪纸立体绘本，细腻纸纤维、镂空投影，深靛蓝星空、孔雀青海浪、金色星光，奇幻纸海航行，史诗喜剧。主角醒目放在中部，底部四分之一留深色海面供后期字幕。无文字、字母、商标、水印、对话框。'
const shots=[
'开场英雄低角度近景，小螃蟹昂首站在白纸船船头乘风破浪，背后金色巨大圆月，红围巾向左飘扬。',
'超广角俯拍，白纸船载着小螃蟹驶入无数折叠契约纸页构成的海峡，纸页像巨浪向内合拢，海峡尽头有一道金光。',
'神圣的授勋仪式，云层中一束金光落在船上的小螃蟹头顶，一个带红色禁止符号的金色奖章从天而降，螃蟹举起双钳迎接，正面中近景。',
'反转特写，金色奖章竟变成巨大的红色铁锚，铁链把可怜的小螃蟹和白纸船一起往深蓝海底拽，气泡四散，斜构图。',
'水下梦幻中景，小螃蟹在海底睁大黑方眼，周围游来一群发着金光的折纸小鱼，纸鱼各不相同，好奇地贴近它。',
'水下追逐侧视，许多金色折纸小鱼齐心拉着一根金绳，带着橘红色小螃蟹飞速向上冲，水面上横亘一条鲜红发光的警戒线，动势强烈。',
'戏剧性仰拍，小螃蟹跃出水面冲破红色警戒线，却一头撞进巨大透明玻璃瓶的瓶口，海浪和金色纸鱼飞溅，喜剧瞬间。',
'结尾远景，深蓝宁静海面中央漂着横放的透明漂流瓶，巨大的红色软木塞已封死瓶口，小螃蟹被关在瓶内双钳贴玻璃望向观众，瓶外金色纸鱼自由跃起，背后金色圆月，孤独又搞笑。']
async function generate(n){
 if(!shots[n-1])throw Error('shot')
 const file=new URL(n+'.png',out)
 if(fs.existsSync(file))return
 const res=await fetch(new URL('/api/v1/services/aigc/multimodal-generation/generation',host),{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+read('apikey'),'Content-Type':'application/json'},body:JSON.stringify({model:'qwen-image-2.0',input:{messages:[{role:'user',content:[{image},{text:style+shots[n-1]}]}]},parameters:{size:'864*1536',n:1,watermark:false,prompt_extend:false}}),signal:AbortSignal.timeout(300000)})
 const data=await res.json()
 if(res.status===429){await new Promise(resolve=>setTimeout(resolve,65000));return generate(n)}
 const link=data.output?.choices?.[0]?.message?.content?.find(x=>x.image)?.image
 console.log(n,res.status,data.code,data.message?.slice(0,180),data.error?.message?.slice(0,180),data.usage)
 if(!link?.startsWith('https://'))throw Error('no image '+Object.keys(data))
 const r=await fetch(link)
 if(!r.ok)throw Error('download')
 fs.writeFileSync(file,Buffer.from(await r.arrayBuffer()),{flag:'wx'})
}
const queue=process.argv.slice(2).map(Number)
while(queue.length)await generate(queue.shift())
