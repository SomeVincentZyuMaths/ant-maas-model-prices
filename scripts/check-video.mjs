import { existsSync, readFileSync, writeFileSync } from 'node:fs'

// 只查询已有任务，不创建新任务。
const id = process.argv[2]
if (!/^[a-f0-9-]{36}$/i.test(id)) throw new Error('需要视频任务 UUID')
const config = name => readFileSync(new URL('../private/' + name + '.txt', import.meta.url), 'utf8').trim()
const url = new URL('/api/v1/tasks/' + id, config('baseurl'))
if (url.origin !== 'https://maas-api.antdigital.com') throw new Error('请检查服务地址')
const res = await fetch(url, {
  headers: { Authorization: 'Bearer ' + config('apikey') },
  redirect: 'error', signal: AbortSignal.timeout(20000)
})
if (!res.ok) throw new Error('HTTP ' + res.status)
const {output, usage} = await res.json()
console.log(output?.task_status ?? 'CHECK_ERROR', output?.code ?? '', usage ?? '')
if (output?.task_status === 'SUCCEEDED' && process.argv.includes('--download')) {
  const target = new URL('../happywan-' + id.slice(0,8) + '.mp4', import.meta.url)
  if (existsSync(target) && readFileSync(target).toString('ascii', 4, 8) === 'ftyp') process.exit(0)
  const source = new URL(output.video_url)
  if (source.protocol !== 'https:') throw new Error('需要 HTTPS 下载地址')
  const video = await fetch(source, { signal: AbortSignal.timeout(90000) })
  if (!video.ok) throw new Error('下载失败 HTTP ' + video.status)
  const bytes = Buffer.from(await video.arrayBuffer())
  if (bytes.toString('ascii',4,8) !== 'ftyp') throw new Error('返回格式异常')
  writeFileSync(target, bytes, {flag:'wx'})
}
