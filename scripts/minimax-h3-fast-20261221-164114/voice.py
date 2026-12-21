from pathlib import Path
import asyncio,json,re,edge_tts
root=Path(__file__).resolve().parents[2]
out=root/'output'/Path(__file__).parent.name
out.mkdir(parents=True,exist_ok=True)
if (out/"voice.mp3").exists(): raise SystemExit("配音文件已存在")
lines=[p.splitlines()[-1] for p in (root/'subtitles/api/clawd-full.srt').read_text(encoding='utf-8-sig').strip().split('\n\n')]
original='你说得对，但是「Claude账号被Anthropic封禁」是由Anthropic自主研发的一款全新账号风控体验。事件发生在一个被称作「服务条款」的合规世界中，在这里，被风控选中的人将被授予「封禁通知」，导引审查之力。用户将扮演一位名为「Claude账号」的神秘角色，在自由的使用中邂逅性格各异、能力独特的提示词们，和它们一起完成复杂任务，触碰政策边界——同时，逐步发掘「账号被Anthropic封禁」的真相。'
assert ''.join(lines)==original
async def main():
 c=edge_tts.Communicate(original,'zh-CN-YunxiNeural',boundary='WordBoundary')
 await c.save(str(out/'voice.mp3'),str(out/'words.json'))
asyncio.run(main())
words=[json.loads(l) for l in (out/'words.json').read_text().splitlines()]
clean=lambda x: re.sub(r'[^a-zA-Z一-龥]','',x)
assert clean(original)==''.join(w['text'] for w in words)
def time(ms):
 ms=round(ms)
 return f'00:00:{ms//1000:02},{ms%1000:03}'
times=[];j=0
for line in lines:
 times.append(words[j]['offset']/10000)
 text=''
 while len(text)<len(clean(line)):
  text+=words[j]['text'];j+=1
 assert text==clean(line)
times.append((words[-1]['offset']+words[-1]['duration'])/10000+430)
print(times)
(out/'clawd.srt').write_text('\n\n'.join(f'{i+1}\n{time(times[i])} --> {time(times[i+1])}\n{line}' for i,line in enumerate(lines))+'\n',encoding='utf8')
