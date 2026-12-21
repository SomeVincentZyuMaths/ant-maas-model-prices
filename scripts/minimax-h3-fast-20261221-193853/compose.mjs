import {readFileSync} from 'node:fs'
import {execFileSync as run} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {basename} from 'node:path'
const name=basename(fileURLToPath(new URL('.',import.meta.url)))
const cwd=fileURLToPath(new URL('../../output/'+name+'/',import.meta.url))
function probe(file){
 return JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_type,duration:format=duration','-of','json',file],{cwd}))
}
const original=probe('clawd.mp4')
const duration=Number(original.streams.find(s=>s.codec_type==='video').duration)
const frameRate=24
const [,s,ms]=readFileSync(cwd+'clawd.srt','utf8').match(/11\r?\n00:00:(\d+),(\d+)/)
const split=Math.round((Number(s)+ms/1000)*frameRate)
const total=Math.round((Number(probe('voice.mp3').format.duration)+0.5)*frameRate)
const frames=[split,total-split]
const filters=['[0:v]split=2[a][b]']
for(const i of [0,1]){
 const rev=i?'reverse,':''
 filters.push('['+('ab'[i])+']'+rev+'setpts=(PTS-STARTPTS)*'+frames[i]/frameRate/duration+',fps=24,tpad=stop_mode=clone:stop_duration=1,trim=end_frame='+frames[i]+',setpts=PTS-STARTPTS[v'+i+']')
}
filters.push("[v0][v1]concat=n=2:v=1:a=0,subtitles=clawd.srt:force_style='FontName=Microsoft YaHei,FontSize=12,Bold=1,Outline=1,Shadow=0,MarginV=43,MarginL=8,MarginR=8,OutlineColour=&H00140811'[v]")
filters.push('[1:a]loudnorm=I=-16:TP=-2:LRA=8,aresample=48000,apad[voice]')
if(original.streams.some(s=>s.codec_type==='audio')){
 filters.push('[0:a]asplit=2[x][y]')
 for(const i of [0,1]){
  const len=frames[i]/frameRate
  filters.push('['+'xy'[i]+']'+(i?'areverse,':'')+'atempo='+duration/len+',apad,atrim=duration='+len+',asetpts=PTS-STARTPTS,afade=in:d=0.2,afade=out:st='+(len-0.45)+':d=0.45[m'+i+']')
 }
 filters.push('[m0][m1]concat=n=2:v=0:a=1,volume=0.14[bed]','[voice][bed]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.94:latency=1[s]')
}else filters.push('[voice]anull[s]')
run('ffmpeg',['-n','-v','error','-i','clawd.mp4','-i','voice.mp3','-filter_complex',filters.join(';'),'-map','[v]','-map','[s]','-t',String(total/frameRate),'-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-b:a','160k','-movflags','+faststart','clawd-voiced.mp4'],{cwd,stdio:'inherit'})
console.log(probe('clawd-voiced.mp4'))
