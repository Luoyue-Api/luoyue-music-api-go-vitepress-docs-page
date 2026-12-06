#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const docsDir = path.join(repoRoot, 'src', 'go', '音乐模块')

let baseUrl = 'https://luoyue-api-cf.vincentzyu233.cn'
for (let i = 2; i < process.argv.length; i++) {
  if ((process.argv[i] === '--baseurl' || process.argv[i] === '-b') && process.argv[i + 1]) {
    baseUrl = process.argv[i + 1].replace(/\/+$/, '')
    i++
  }
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out.sort()
}

const cases = [{ source: 'HealthCheck', url: `${baseUrl}/` }]
const re = /<ApiTester\s+url="([^"]+)"/g
for (const file of walk(docsDir)) {
  const rel = path.relative(docsDir, file).replace(/\\/g, '/')
  const content = fs.readFileSync(file, 'utf-8')
  for (const m of content.matchAll(re)) {
    const raw = m[1]
    const replaced = raw.replace(/^https?:\/\/[^/]+/, baseUrl)
    cases.push({ source: rel, url: replaced })
  }
}

console.log(`Testing ${cases.length} endpoints against ${baseUrl}\n`)
let okCount = 0
let failCount = 0

for (let i = 0; i < cases.length; i++) {
  const { source, url } = cases[i]
  const t0 = performance.now()
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) })
    const ms = Math.round(performance.now() - t0)
    const body = (await res.text()).replace(/\s+/g, ' ').slice(0, 120)
    const tag = res.ok ? 'OK  ' : 'FAIL'
    if (res.ok) okCount++
    else failCount++
    console.log(`[${String(i + 1).padStart(2, '0')}] ${tag} ${res.status} (${ms}ms) | ${source} | ${url}\n     ${body}`)
  } catch (err) {
    const ms = Math.round(performance.now() - t0)
    failCount++
    console.log(`[${String(i + 1).padStart(2, '0')}] ERR  (${ms}ms) | ${source} | ${url}\n     ${err.message}`)
  }
}

console.log(`\nSummary: ${okCount} passed, ${failCount} failed (total ${cases.length})`)
if (failCount > 0) process.exit(1)
