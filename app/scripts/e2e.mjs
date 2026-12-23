import puppeteer from 'puppeteer-core'
import { spawn } from 'node:child_process'
import fs from 'node:fs'

const PORT = 4173
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT)], { cwd: new URL('..', import.meta.url).pathname, stdio: 'pipe' })
await new Promise(r => setTimeout(r, 2500))
const shots = new URL('../../screenshots/', import.meta.url).pathname
fs.mkdirSync(shots, { recursive: true })
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/home/hatch/.cache/puppeteer/chrome/linux-160.0.8195.19/chrome-linux64/chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage()
const errors = []
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message))
const base = `http://localhost:${PORT}/`
const results = {}
try {
  await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true })
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 }); await page.waitForFunction(() => window.__BVS, { timeout: 60000 }); await new Promise(r => setTimeout(r, 800))
  await page.screenshot({ path: shots + '01-home-mobile.png' })
  // Phase 1 / demo: character + ghar, chalte hue
  await page.goto(base + '?demo=1&t=3&cam=clip', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await new Promise(r => setTimeout(r, 2500))
  await page.screenshot({ path: shots + '02-demo-walking.png' })
  results.places = await page.evaluate(() => window.__BVS.places())
  results.totalDur = await page.evaluate(() => window.__BVS.totalDur())
  await page.evaluate(() => window.__BVS.seek(11))
  await new Promise(r => setTimeout(r, 600))
  await page.screenshot({ path: shots + '03-demo-dialogue.png' })
  await page.goto(base + '?demo=1&mode=world&t=1', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await new Promise(r => setTimeout(r, 2000))
  await page.screenshot({ path: shots + '04-world-editor.png' })
  await page.setViewport({ width: 915, height: 412, isMobile: true, hasTouch: true })
  await page.goto(base + '?demo=1&t=5&cam=clip', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await new Promise(r => setTimeout(r, 2000))
  await page.screenshot({ path: shots + '05-landscape.png' })
  await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true })
  await page.goto(base + '?demo=1&t=2', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await new Promise(r => setTimeout(r, 1500))
  // IndexedDB save/reload + ZIP mein key nahi
  results.saveReload = await page.evaluate(() => window.__BVS.saveReload())
  results.zipHasKey = await page.evaluate(async () => { window.__BVS.setKeyForTest('TEST-SECRET-KEY-123'); return window.__BVS.zipHasKey() })
  // chhota export 3 sec 360p
  results.export = await page.evaluate(async () => {
    const r = await Promise.race([window.__BVS.exportVideo({ dur: 3, res: 360, aspect: '9:16', fps: 15 }), new Promise((_, no) => setTimeout(() => no(new Error('export timeout 90s')), 90000))])
    const url = URL.createObjectURL(r.blob)
    const dur = await new Promise(ok => { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => ok(v.duration); v.onerror = () => ok(null); v.src = url; setTimeout(() => ok(null), 8000) })
    return { kind: r.kind, ext: r.ext, size: r.blob.size, note: r.note, driftSec: r.driftSec ?? null, fileDuration: dur, capability: window.__BVS.capability() }
  })
  await page.screenshot({ path: shots + '06-after-export.png' })
  // Sudhar: home do-mode + ready-made, editor menu, narration caption, BlockyStory API se bahar ka project
  await page.goto(base, { waitUntil: 'domcontentloaded' }); await page.waitForFunction(() => window.__BVS); await new Promise(r => setTimeout(r, 700))
  results.homeButtons = await page.evaluate(() => [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(t => /Khud Banao|AI se Banao|Poora Shehar|Hospital|Police/.test(t)))
  await page.screenshot({ path: shots + '08-home-sudhar.png' })
  results.apiLoad = await page.evaluate(async () => {
    const p = window.BlockyStory.getProject()
    p.name = 'Bahar se aaya project'
    p.clips.push({ id: 'narr1', type: 'narration', start: 1, dur: 4, text: 'Ek tha Chotu, raat ko ghar aaya.' })
    window.BlockyStory.loadProject(JSON.parse(JSON.stringify(p)))
    await new Promise(r => setTimeout(r, 1200))
    const cap = window.BlockyStory.seek(2)
    return { name: window.BlockyStory.getProject().name, caption: cap, places: window.BlockyStory.places().length, menu: [...document.querySelectorAll('.toolbar button')].map(b => b.textContent.trim()) }
  })
  await page.screenshot({ path: shots + '09-narration-menu.png' })
  await page.setViewport({ width: 915, height: 412, isMobile: true, hasTouch: true })
  await new Promise(r => setTimeout(r, 900))
  await page.screenshot({ path: shots + '10-editor-landscape.png' })
} finally {
  results.consoleErrors = errors
  console.log(JSON.stringify(results, null, 1))
  await browser.close(); server.kill('SIGKILL'); setTimeout(() => process.exit(process.exitCode || 0), 500)
}
if (errors.length) process.exitCode = 2
if (!results.export?.size) process.exitCode = 3
