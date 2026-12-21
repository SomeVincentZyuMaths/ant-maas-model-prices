import { readFileSync } from 'node:fs'
import { writeFileSync } from 'node:fs'

function config(name) {
  const value = readFileSync(new URL('../private/' + name + '.txt', import.meta.url), 'utf8').trim()
  if (!value) throw new Error(name + ' 为空')
  return value
}

try {
  const url = new URL(config('baseurl'))
  if (url.protocol !== 'https:') throw new Error('需要 HTTPS 地址')
  url.pathname = url.pathname.replace(/\/+$/, '') + '/models'
  const key = config('apikey')
  url.searchParams.set('limit', '100')
  url.searchParams.set('withPrice', 'true')
  const response = await fetch(url, {
    headers: { Authorization: 'Bearer ' + key },
    redirect: 'error',
    signal: AbortSignal.timeout(15000)
  })
  console.log('HTTP', response.status)
  if (!response.ok) throw new Error('模型列表请求失败')
  const { data, has_more } = await response.json()
  if (has_more) throw new Error('模型超过一页，请检查分页参数')
  if (!Array.isArray(data) || data.some(item => typeof item?.id !== 'string')) {
    throw new Error('响应缺少模型 ID 列表')
  }
  console.log('模型数量', data.length)
  if (process.argv.includes('--report')) {
    const lines = ['# 模型价格表', '', new Date().toISOString() + ' · 共 ' + data.length + ' 个模型。按接口标价列出，实际扣费以账单为准。', '',
      '| 模型 | 档位 | 计费项 | 单价 | 币种 | 单位 |', '|---|---|---|---:|---|---|']
    for (const model of data) {
      for (const tier of model.priceInfo.prices) {
        for (const item of tier.price) {
          const cells = [model.id, tier.stage || '—', item.priceNameZH, Number(item.priceValue), tier.priceCurrency, item.fixedNameZh || item.unitCode]
          lines.push('| ' + cells.map(x => String(x).replaceAll('|', '&#124;')).join(' | ') + ' |')
        }
      }
    }
    const file = new URL('../README.md', import.meta.url)
    const doc = readFileSync(file, 'utf8')
    const start = '<!-- prices:start -->'
    const end = '<!-- prices:end -->'
    const left = doc.indexOf(start)
    const right = doc.indexOf(end)
    if (left < 0 || right <= left || lines.length <= 5) throw new Error('价格区块或数据异常')
    const report = lines.slice(2).join('\n').replaceAll(key, '[hidden]')
    writeFileSync(new URL('../model-prices.md', import.meta.url), lines.slice(0, 2).join('\n') + '\n' + report + '\n')
    writeFileSync(file, doc.slice(0, left + start.length) + '\n' + report + '\n' + doc.slice(right))
  }
  for (const { id } of data) console.log(id.replaceAll(key, '[hidden]'))
} catch (error) {
  console.error(error.cause?.code ?? (error instanceof TypeError || error instanceof SyntaxError
    ? '请检查配置和响应格式' : error.message))
  process.exitCode = 1
}
