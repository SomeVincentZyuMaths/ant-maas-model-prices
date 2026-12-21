import {execFileSync as run} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {basename} from 'node:path'
const name=basename(fileURLToPath(new URL('.',import.meta.url)))
const cwd=fileURLToPath(new URL('../../output/'+name+'/',import.meta.url))
function probe(file){
 return JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_type,duration:format=duration','-of','json',file],{cwd}))
}
const original=probe('original.mp4')
const duration=Number(original.streams.find(s=>s.codec_type==='video').duration)
const frameRate=24

const total=Math.ceil((Number(probe('voice.mp3').format.duration)+0.38)*frameRate)
const seconds=total/frameRate
const filters=['[0:v]setpts=(PTS-STARTPTS)*'+seconds/duration+',fps=24,tpad=stop_mode=clone:stop_duration=1,trim=end_frame='+total+'[clip]']
filters.push("[clip]subtitles=clawd.srt:force_style='FontName=Microsoft YaHei,FontSize=12,Bold=1,Outline=1,Shadow=0,MarginV=43,MarginL=8,MarginR=8,OutlineColour=&H00140811'[v]")
filters.push('[1:a]loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,apad[voice]')
if(original.streams.some(s=>s.codec_type==='audio')){

 filters.push('[0:a]atempo='+duration/seconds+',volume=0.13,afade=out:st='+(seconds-.6)+':d=0.6[bed]','[voice][bed]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.94:latency=1[s]')
}else filters.push('[voice]anull[s]')
run('ffmpeg',['-n','-v','error','-i','original.mp4','-i','voice.mp3','-filter_complex',filters.join(';'),'-map','[v]','-map','[s]','-t',String(total/frameRate),'-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-b:a','160k','-movflags','+faststart','clawd-voiced.mp4'],{cwd,stdio:'inherit'})
console.log(probe('clawd-voiced.mp4'))
