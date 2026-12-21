import {execFileSync as run} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {basename} from 'node:path'
import {fileURLToPath} from 'node:url'
const name=basename(fileURLToPath(new URL('.',import.meta.url)))
const cwd=fileURLToPath(new URL('../../output/'+name+'/',import.meta.url))
const fps=24, overlap=12
const times=[...readFileSync(cwd+'clawd.srt','utf8').matchAll(/00:00:(\d+),(\d+) -->/g)].map(m=>+m[1]+m[2]/1000)
const total=Math.ceil((+run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0','voice.mp3'],{cwd})+.35)*fps)
const cuts=[0,...[4,7,9,11,14,15,17].map(i=>Math.round(times[i]*fps)-overlap/2),total]
const args=['-y','-v','error','-filter_complex_threads','4'],f=[]
let prev='v0'
for(let i=0;i<8;i++){
 args.push('-i',(i+1)+'.png')
 const frames=cuts[i+1]-cuts[i]+(i===7?0:overlap)
 const p='(0.5-0.5*cos(PI*on/'+(frames-1)+'))'
 const z=i%2?'1.16-0.15*'+p:'1.01+0.15*'+p
 if(i===7)f.push("[7:v]crop=864:540:0:996,split[wide][back];[back]scale=2460:1536,crop=864:1536,gblur=sigma=36,eq=brightness=-0.22[bg];[wide]scale=1344:840,crop=864:840[front];[bg][front]overlay=0:310[end]")
 f.push(`[${i===7?"end":i+":v"}]scale=3456:6144,format=yuv420p,zoompan=z='${z}':x='(iw-iw/zoom)*0.5':y='(ih-ih/zoom)*0.43':d=${frames}:s=864x1536:fps=24,setsar=1,settb=AVTB[v${i}]`)
 if(i){
 const transition=['','fade','fade','fadeblack','fade','smoothup','fadewhite','fade'][i]
 f.push(`[${prev}][v${i}]xfade=transition=${transition}:duration=0.5:offset=${cuts[i]/fps}[m${i}]`)
 prev='m'+i
 }
}
f.push(`[${prev}]fade=in:d=0.25,fade=out:st=${total/fps-.45}:d=0.45,subtitles=clawd.srt:force_style='FontName=Microsoft YaHei,FontSize=12,Bold=1,Outline=1.2,Shadow=0.5,MarginV=43,MarginL=7,MarginR=7,PrimaryColour=&H00E7F8FF,OutlineColour=&H00251608',format=yuv420p[v]`)
f.push('[8:a]loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,apad[a]')
run('ffmpeg',[...args,'-i','voice.mp3','-filter_complex',f.join(';'),'-map','[v]','-map','[a]','-t',String(total/fps),'-c:v','libx264','-preset','fast','-crf','17','-c:a','aac','-b:a','160k','-movflags','+faststart','clawd-voiced.mp4'],{cwd,stdio:'inherit'})
