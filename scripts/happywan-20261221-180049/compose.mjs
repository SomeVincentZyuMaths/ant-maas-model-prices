import {execFileSync as exec} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {basename} from 'node:path'
const run=basename(fileURLToPath(new URL('.',import.meta.url)))
const cwd=fileURLToPath(new URL('../../output/'+run+'/',import.meta.url))
function probe(f){
 return JSON.parse(exec('ffprobe',['-v','error','-show_entries','format=duration:stream=codec_type,width,height','-of','json',f],{cwd}))
}
const files=['opening.mp4','continuation.mp4']
const target=Number(probe('voice.mp3').format.duration)+0.48
const parts=files.map(probe)
const graph=[]
const first=parts[0].streams.find(s=>s.codec_type==='video')
const w=first.width,h=first.height
const lengths=[5.5,target-5.5]
for(const [i,p] of parts.entries()){
 const dur=Number(p.format.duration)
 const len=lengths[i]
 graph.push('['+i+':v]setpts=(PTS-STARTPTS)*'+len/dur+',fps=24,scale='+w+':'+h+':force_original_aspect_ratio=increase,crop='+w+':'+h+',setsar=1,tpad=stop_mode=clone:stop_duration=1,trim=duration='+len+',setpts=PTS-STARTPTS[v'+i+']')
 const bg=i===0?'aevalsrc=0.22*sin(2*PI*(140*t-90*t*t))*exp(-10*t):s=48000:d=0.6,adelay=2950,apad':p.streams.some(s=>s.codec_type==='audio')?'['+i+':a]atempo='+dur/len+',aresample=48000,apad':'anullsrc=r=48000:cl=stereo'
 graph.push(bg+',atrim=duration='+len+',aformat=channel_layouts=stereo,afade=in:d=0.16,afade=out:st='+(len-0.35)+':d=0.35,asetpts=PTS-STARTPTS[a'+i+']')
}
graph.push(files.map((_,i)=>'[v'+i+'][a'+i+']').join('')+'concat=n='+files.length+':v=1:a=1[visual][music]',
 "[visual]subtitles=clawd.srt:force_style='FontName=Microsoft YaHei,FontSize=12,Bold=1,Outline=1,Shadow=0,MarginV=43,MarginL=8,MarginR=8,OutlineColour=&H00140811'[out]",
 '[music]volume=0.18[bed]','['+files.length+':a]loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,apad[narration]',
 '[narration][bed]amix=inputs=2:normalize=0,alimiter=limit=0.94:latency=1[sound]')
exec('ffmpeg',['-n','-loglevel','error',...files.flatMap(f=>['-i',f]),'-i','voice.mp3','-filter_complex',graph.join(';'),'-map','[out]','-map','[sound]','-t',String(target),'-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','clawd-voiced.mp4'],{cwd,stdio:'inherit'})
console.log(probe('clawd-voiced.mp4'))
