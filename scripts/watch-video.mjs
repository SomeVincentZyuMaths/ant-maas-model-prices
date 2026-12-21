import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

// 从本机私有文件读取已提交的任务，不发起生成。
import { readFileSync } from 'node:fs'
const tasks = JSON.parse(readFileSync(new URL('../private/tasks.json', import.meta.url)))
const check = fileURLToPath(new URL('check-video.mjs', import.meta.url))
const status = new URL('../private/video-status.json', import.meta.url)
const interval = 10 * 60 * 1000
while (true) {
  const nextCheck = Date.now() + interval
  for (const task of tasks) {
    if (task.done) continue
    try {
      const args = [check, task.id]
      if (task.download) args.push('--download')
      task.result = execFileSync(process.execPath, args, {
        encoding: 'utf8', windowsHide: true, timeout: 115000, stdio: ['ignore','pipe','ignore']
      }).trim()
      task.done = /^(SUCCEEDED|FAILED|CANCELED|UNKNOWN)/.test(task.result)
    } catch {
      task.result = 'CHECK_OR_DOWNLOAD_ERROR'
    }
    task.checkedAt = new Date().toISOString()
    writeFileSync(status, JSON.stringify(tasks, null, 2))
  }
  if (tasks.every(task => task.done)) break
  await sleep(Math.max(1000, nextCheck - Date.now()))
}
