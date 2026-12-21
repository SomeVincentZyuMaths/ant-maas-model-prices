import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const run = basename(fileURLToPath(new URL('.', import.meta.url)))
const cwd = fileURLToPath(new URL('../../', import.meta.url))
const dir = 'output/' + run
const graph = [
  '[0:v]split=2[intro][replay]',
  '[intro]setpts=1.15*(PTS-STARTPTS),fps=24,trim=end_frame=417,setpts=PTS-STARTPTS[a]',
  '[replay]crop=440:792:20:36,scale=480:864,hflip,setpts=1.07*(PTS-STARTPTS),fps=24,setpts=PTS-STARTPTS[b]',
  "[a][b]concat=n=2:v=1:a=0,subtitles=subtitles/api/clawd-full.srt:force_style='FontName=Microsoft YaHei,FontSize=12,Bold=1,Outline=1,Shadow=0,MarginV=42,MarginL=6,MarginR=6,OutlineColour=&H001B0D19'[v]",
  '[0:a]asplit=2[x][y]',
  '[x]atempo=0.869565,apad,atrim=duration=17.375,asetpts=PTS-STARTPTS[m]',
  '[y]atempo=0.93458,asetpts=PTS-STARTPTS[n]',
  '[m][n]concat=n=2:v=0:a=1,volume=0.16,afade=t=out:st=32.5:d=0.9[bg]',
  '[1:a]loudnorm=I=-16:TP=-2:LRA=8,apad[voice]',
  '[voice][bg]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.94:latency=1[s]'
].join(';')
const voice = existsSync(cwd + dir + '/voice.mp3') ? dir + '/voice.mp3' : 'output/local-20261221-162048/clawd-voice.mp3'
execFileSync('ffmpeg',['-n','-v','error','-i',dir+'/clawd.mp4','-i',voice,
  '-filter_complex',graph,'-map','[v]','-map','[s]','-t','33.45','-c:v','libx264','-crf','16','-pix_fmt','yuv420p',
  '-c:a','aac','-ar','48000','-b:a','160k','-movflags','+faststart',dir+'/clawd-voiced.mp4'],{cwd,stdio:'inherit'})
