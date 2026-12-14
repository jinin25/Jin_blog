import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'

const account = 'jinin25'
const cache = new URL('../src/data/github-contributions.json', import.meta.url)
const source = 'https://github.com/users/' + account + '/contributions'
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' })
const today = dateFormat.format(new Date())

function parseCalendar(html) {
  const counts = new Map()
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on\b/gi)) {
    counts.set(id, count === 'No' ? 0 : Number(count.replaceAll(',', '')))
  }
  const days = []
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/\bdata-date="([^"]+)"/)?.[1]
    const id = cell.match(/\bid="([^"]+)"/)?.[1]
    const level = Number(cell.match(/\bdata-level="([0-4])"/)?.[1])
    const count = counts.get(id)
    if (date && date <= today && Number.isInteger(level) && Number.isSafeInteger(count)) {
      days.push({ date, count, level })
    }
  }
  const sorted = days.sort((a, b) => a.date.localeCompare(b.date)).slice(-364)
  const dayMs = 86_400_000
  const end = Date.parse(sorted.at(-1)?.date)
  if (sorted.length !== 364 || end < Date.parse(today) - dayMs ||
      sorted.some((day, index) => Date.parse(day.date) !== end - (363 - index) * dayMs)) {
    throw new Error('GitHub did not return 52 complete, current weeks')
  }
  return sorted
}

try {
  if (process.env.GITHUB_CONTRIBUTIONS_OFFLINE === '1') throw new Error('offline mode')
  const res = await fetch(source, {
    headers: { 'Accept-Language': 'en-US', 'User-Agent': 'JinBlog/3.3' },
    signal: AbortSignal.timeout(8000)
  })
  if (!res.ok) throw new Error('HTTP ' + res.status)
  const days = parseCalendar(await res.text())
  await mkdir(new URL('.', cache), { recursive: true })
  const staging = new URL(cache.href + '.' + process.pid + '.tmp')
  await writeFile(staging, JSON.stringify({ account, source, fetchedAt: new Date().toISOString(), days }) + '\n')
  await rename(staging, cache)
  console.log('[contributions] GitHub: ' + days.length + ' days, ' + days.reduce((sum, d) => sum + d.count, 0) + ' contributions')
} catch (error) {
  const cached = await readFile(cache).then(() => true, () => false)
  console.log('[contributions] ' + error.message + ' · ' + (cached ? 'cached GitHub data' : 'article activity') + ' fallback')
}
