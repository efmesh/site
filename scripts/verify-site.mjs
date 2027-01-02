#!/usr/bin/env node
// Checks the assembled site (dist/) with the local server and headless Chromium. No hardware, no network:
// navigator.serial is a stub that always refuses, and any request off the local origin is a failure.
//   make site && make verify      (screenshots in screenshots/ef27-site/)
import { spawn } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = resolve(fileURLToPath(new URL('..', import.meta.url)))
const DIST = resolve(process.env.OUT || join(SITE, 'dist'))
const PORT = Number(process.env.PORT || 4329)
const ORIGIN = `http://localhost:${PORT}`
const SHOTS = join(SITE, 'screenshots/ef27-site')
const PW = process.env.PLAYWRIGHT_PATH || `${process.env.HOME}/code/beta-sonoran-all/node_modules/playwright/index.js`
const pw = await import(PW)
const { chromium } = pw.chromium ? pw : pw.default
mkdirSync(SHOTS, { recursive: true })

let failures = 0
const results = []
function check(name, ok, extra = '') {
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`)
  if (!ok) failures++
}

const walk = dir => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n)
  return statSync(p).isDirectory() ? walk(p) : [p]
})
const files = walk(DIST)

// ---- static checks -------------------------------------------------------------------------------
{
  const bad = files.filter(f => /organi[sz]er|(^|\/)flow\.(html|json)$|busy\.json$/i.test(relative(DIST, f)))
  check('no organiser pages or busy/flow data files in the build', bad.length === 0, bad.map(f => relative(DIST, f)).join(', '))
}
const TEXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.yaml', '.webmanifest', '.svg'])
const grepHits = { 'busy.json': [], flow: [], density: [], heat: [] }
const pats = { 'busy.json': /busy\.json/gi, 'flow': /flow/gi, 'density': /density/gi, 'heat': /heat/gi }
for (const f of files) {
  if (!TEXT.has(extname(f))) continue
  const s = readFileSync(f, 'utf8')
  for (const [k, re] of Object.entries(pats)) {
    for (const m of s.matchAll(re)) {
      const end = m.index + m[0].length
      const alone = !/\w/.test(s[m.index - 1] || '') && (!/\w/.test(s[end] || '') || (k === 'heat' && s.slice(end, end + 3) === 'map'))
      grepHits[k].push({ file: relative(DIST, f), alone, ctx: s.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') })
    }
  }
}
check('grep busy.json: none', grepHits['busy.json'].length === 0, grepHits['busy.json'].map(h => h.file).join(', '))
// "flow" and "heat" also occur inside ordinary words (overflow, flowbite, flowchart, flowcontrol, sheath):
// those are counted only. A standalone word must match a reviewed, non-crowd use below, or the check fails.
const REVIEWED = [
  [/flow toys/i, 'juggling props in a home-page message'],
  [/10-step flow/i, 'the setup steps'],
  [/propagation depends on density/i, 'troubleshooting: radio node density'],
  [/control flow between those subprograms/i, 'GPL licence text'],
  [/children flow in plain document order|out of flex flow/i, 'CSS layout comments'],
  [/talking at once" density|flood-tree density|Same density, just scaled/i, 'CSS comments on the home-page mesh animation'],
  [/flow control|flowControl|"flow"\s*:|\.flow\b|flow:\s*["']?(none|hardware)|flow-root|flex-flow/i, 'serial/CSS code'],
]
const unreviewed = []
for (const k of ['flow', 'density', 'heat']) {
  for (const h of grepHits[k]) {
    if (!h.alone) continue
    if (!REVIEWED.some(([re]) => re.test(h.ctx))) unreviewed.push(`${h.file}: "${h.ctx}"`)
  }
}
check('grep flow/density/heat: every standalone use is a reviewed non-crowd use', unreviewed.length === 0, unreviewed.slice(0, 8).join(' | '))
const summarize = hits => Object.entries(hits.reduce((a, h) => {
  const w = (h.ctx.match(/[\w-]*(flow|heat|density)[\w-]*/i) || [''])[0].toLowerCase()
  a[w] = (a[w] || 0) + 1
  return a
}, {})).map(([w, n]) => `${w}×${n}`).join(', ')

// ---- server --------------------------------------------------------------------------------------
const server = spawn(process.execPath, [join(SITE, 'scripts/serve.mjs'), DIST, String(PORT)], { stdio: ['ignore', 'pipe', 'inherit'] })
await new Promise(r => server.stdout.once('data', r))
process.on('exit', () => server.kill())
process.on('uncaughtException', (e) => { console.error(e); process.exit(2) })
process.on('unhandledRejection', (e) => { console.error(e); process.exit(2) })

for (const p of ['/organiser/flow.html', '/flow.html', '/organiser/data/busy.json', '/talk/data/busy.json', '/data/busy.json']) {
  const r = await fetch(`${ORIGIN}${p}`, { redirect: 'manual' })
  check(`organiser/busy path absent: ${p}`, r.status === 404, `HTTP ${r.status}`)
}
{
  const want = { '/setup/': "connect-src 'none'", '/talk/': "connect-src 'none'", '/check/': "connect-src 'none'", '/flash/': "connect-src 'self'" }
  for (const [p, needle] of Object.entries(want)) {
    const r = await fetch(`${ORIGIN}${p}`)
    const csp = r.headers.get('content-security-policy') || ''
    const html = await r.text()
    check(`${p} CSP header (${needle}, frame-ancestors 'none') + X-Frame-Options DENY`, csp.includes(needle) && csp.includes("frame-ancestors 'none'") && r.headers.get('x-frame-options') === 'DENY')
    check(`${p} meta CSP in the HTML (${needle})`, new RegExp(`http-equiv="Content-Security-Policy" content="[^"]*${needle}`).test(html))
  }
  // Camera only where the squad scanner needs it (/setup/); everywhere else stays off.
  const pp = async p => (await fetch(`${ORIGIN}${p}`)).headers.get('permissions-policy') || ''
  check('/setup/ Permissions-Policy: camera and serial for this origin only', /camera=\(self\)/.test(await pp('/setup/')) && /serial=\(self\)/.test(await pp('/setup/')))
  check('/flash/ and /talk/ Permissions-Policy: camera off', /camera=\(\)/.test(await pp('/flash/')) && /camera=\(\)/.test(await pp('/talk/')))
  const card = await fetch(`${ORIGIN}/setup/card.html`)
  const cardHtml = await card.text()
  {
    // EF gateway login: local builds carry the test placeholder; a release (VERIFY_RELEASE=1) must not.
    const js = readFileSync(join(DIST, 'setup/app.js'), 'utf8')
    const placeholder = js.includes('EF-TEST-NOT-REAL')
    if (process.env.VERIFY_RELEASE === '1') check('/setup/app.js release: no test placeholder login', !placeholder)
    else check('/setup/app.js local build: marked as a test build (placeholder login)', placeholder)
  }
  check('/setup/card.html served with the /setup/ CSP and no script', card.status === 200 && (card.headers.get('content-security-policy') || '').includes("connect-src 'none'") && !/<script/i.test(cardHtml))
}

// ---- pages ---------------------------------------------------------------------------------------
const pages = files
  .filter(f => f.endsWith('.html') && !/^flash\/(200|404)\.html$/.test(relative(DIST, f)))
  .map((f) => {
    const r = `/${relative(DIST, f)}`
    return r.endsWith('/index.html') ? r.slice(0, -'index.html'.length) : r
  })
  .sort()

const SERIAL_STUB = () => {
  window.__serialCalls = 0
  Object.defineProperty(navigator, 'serial', {
    configurable: true,
    value: {
      requestPort: async () => { window.__serialCalls++; throw new DOMException('No port selected by the user.', 'NotFoundError') },
      getPorts: async () => [],
      addEventListener() {}, removeEventListener() {},
    },
  })
}

const browser = await chromium.launch()
async function open(path, viewport, mobile) {
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 })
  await ctx.addInitScript(SERIAL_STUB)
  const page = await ctx.newPage()
  page.errors = []
  page.foreign = []
  page.badStatus = []
  page.on('console', (m) => { if (m.type() === 'error') page.errors.push(m.text()) })
  page.on('pageerror', e => page.errors.push(String(e)))
  page.on('request', (rq) => {
    const u = rq.url()
    if (!/^(data|blob|about):/.test(u) && new URL(u).origin !== ORIGIN) page.foreign.push(u)
  })
  page.on('response', (rs) => { if (rs.status() >= 400 && !rs.url().endsWith('/404.html')) page.badStatus.push(`${rs.status()} ${rs.url()}`) })
  await page.route(u => new URL(u).origin !== ORIGIN, route => route.abort()) // never actually leave the machine
  const resp = await page.goto(`${ORIGIN}${path}`, { waitUntil: 'networkidle' })
  page.status = resp?.status()
  return { ctx, page }
}

const SHOT = new Set(['/', '/check/', '/setup/', '/setup/card.html', '/docs/2027/start-here.html', '/talk/', '/flash/', '/docs/2027/squad.html', '/docs/2027/by-hand.html', '/docs/2027/privacy.html', '/docs/2027/help.html', '/docs/recommended-hardware.html', '/docs/2027/app.html'])
const shotName = p => (p === '/' ? 'home' : p.replace(/^\/|\/$|\.html$/g, '').replace(/\//g, '-'))
const links = new Map() // href -> first page seen on
const textHits = []

for (const path of pages) {
  for (const [label, viewport, mobile] of [['desktop', { width: 1280, height: 900 }, false], ['390', { width: 390, height: 844 }, true]]) {
    const { ctx, page } = await open(path, viewport, mobile)
    // Exercise each tool a little (stubs only, no device).
    if (path === '/talk/') await page.locator('details.viewall summary').click()
    if (path === '/setup/' && label === 'desktop') {
      // Start here: pick the USB door, press Connect. The stub refuses, as a person cancelling the picker would.
      await page.locator('#door-usb').click()
      await page.locator('#connect').click()
      await page.waitForFunction(() => document.getElementById('error').textContent.length > 0, null, { timeout: 5000 }).catch(() => {})
      check('/setup/ connect uses the serial stub only', await page.evaluate(() => window.__serialCalls) === 1)
      const err = await page.locator('#error').innerText()
      check('/setup/ a cancelled port picker gives a plain-English message, no stack trace', /No node was picked/.test(err) && !/Error\b|\bat \S+:\d|\.js\b/.test(err), err)
      const saved = await page.evaluate(() => localStorage.getItem('efmesh-start-v1') || '')
      check('/setup/ saved progress holds no channel link or key', !/meshtastic\.org|psk|key/i.test(saved), saved)
    }
    if (path === '/setup/' && label === '390') {
      // A phone has no Web Serial: the USB door must say so and offer the phone path.
      await page.evaluate(() => { delete navigator.serial; delete Navigator.prototype.serial })
      await page.locator('#door-usb').click()
      check('/setup/ [390] no Web Serial: says to use the phone path', /Phone path|Chrome|Edge/.test(await page.locator('#unsup-text').innerText()))
      await page.locator('#unsup-phone').click()
    }
    if (path === '/flash/' && label === 'desktop') {
      await page.locator('[data-testid=device-option]').first().click()
      await page.waitForSelector('[data-testid=step-firmware]')
      await page.waitForLoadState('networkidle')
      const err = await page.locator('[data-testid=manifest-error]').count()
      const radios = await page.locator('[data-testid=step-firmware] input, [data-testid=step-firmware] [role=radio], [data-testid=step-firmware] label').count()
      check('/flash/ loads ef27-manifest.json same-origin and passes its pinned hash', err === 0 && radios > 0, err ? await page.locator('[data-testid=manifest-error]').innerText() : '')
    }
    const w = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }))
    check(`${path} [${label}] loads`, page.status === 200, `HTTP ${page.status}`)
    check(`${path} [${label}] no console errors`, page.errors.length === 0, page.errors.slice(0, 3).join(' | '))
    check(`${path} [${label}] no off-origin requests`, page.foreign.length === 0, [...new Set(page.foreign)].slice(0, 3).join(' '))
    check(`${path} [${label}] no failed same-origin requests`, page.badStatus.length === 0, page.badStatus.slice(0, 3).join(' '))
    if (label === '390') check(`${path} [390] no horizontal scroll`, w.sw <= w.iw + 1, `scrollWidth ${w.sw} > ${w.iw}`)
    if (label === 'desktop') {
      for (const h of await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.href))) {
        const u = new URL(h)
        if (u.origin === ORIGIN && !links.has(u.pathname)) links.set(u.pathname, path)
      }
      const text = await page.evaluate(() => document.body.innerText)
      for (const m of text.matchAll(/[^\n.]{0,40}\b(flow|density|heat(map)?|crowd(ed)?)\b[^\n.]{0,40}/gi)) {
        const crowdWord = /crowd/i.test(m[1])
        const ok = crowdWord || REVIEWED.some(([re]) => re.test(m[0]))
        textHits.push(`${ok ? '' : 'UNREVIEWED '}${path}: ...${m[0].trim()}...`)
        if (!ok) check(`${path} page text: "${m[1]}" is a reviewed use`, false, m[0].trim())
      }
    }
    if (SHOT.has(path)) await page.screenshot({ path: join(SHOTS, `${shotName(path)}-${label}.png`), fullPage: true })
    await ctx.close()
  }
}
// Old addresses keep working: every page on the live site today is still there, and moved pages forward
// (keeping the #section) to their new address.
{
  const LIVE = ['/', '/404.html', '/docs/advanced.html', '/docs/camp-nodes.html', '/docs/how-to-connect.html',
    '/docs/recommended-hardware.html', '/docs/recommended-settings.html', '/docs/troubleshooting.html', '/docs/wish-machine-request.html']
  const bad = []
  for (const p of LIVE) { const r = await fetch(`${ORIGIN}${p}`); if (r.status !== 200) bad.push(`${p} ${r.status}`) }
  check(`every address on the live site still loads (${LIVE.length})`, bad.length === 0, bad.join(', '))
  const MOVED = [['/docs/2027/mqtt.html#how-to-opt-out', '/docs/2027/privacy.html#how-to-opt-out'],
    ['/docs/2027/settings.html#firmware', '/docs/2027/by-hand.html#firmware'],
    ['/docs/2027/cant-see-anyone.html#2-wrong-region', '/docs/2027/help.html#2-wrong-region'],
    ['/talk/check.html', '/check/']]
  const ctx = await browser.newContext()
  for (const [from, to] of MOVED) {
    const page = await ctx.newPage()
    await page.goto(`${ORIGIN}${from}`, { waitUntil: 'networkidle' })
    await page.waitForURL(u => u.pathname === to.split('#')[0], { timeout: 5000 }).catch(() => {})
    const u = new URL(page.url())
    check(`moved page forwards: ${from} -> ${to}`, u.pathname + u.hash === to || (u.pathname === to && !u.hash), page.url())
    await page.close()
  }
  await ctx.close()
}
await browser.close()

let broken = []
for (const [p, from] of links) {
  const r = await fetch(`${ORIGIN}${p}`)
  if (r.status !== 200) broken.push(`${p} (from ${from}, HTTP ${r.status})`)
}
check(`internal links resolve (${links.size} distinct paths)`, broken.length === 0, broken.join(', '))
for (const p of ['/setup/', '/setup/card.html', '/flash/', '/talk/', '/check/']) {
  const from = [...links].filter(([l]) => l === p).map(([, f]) => f)
  check(`${p} is linked from the site`, from.length > 0, from.join(', '))
}

console.log(results.join('\n'))
console.log(`\nPages checked (${pages.length}): ${pages.join(' ')}`)
console.log(`\ngrep "flow" in build files (${grepHits.flow.length}): ${summarize(grepHits.flow)}`)
console.log(`grep "heat" in build files (${grepHits.heat.length}): ${summarize(grepHits.heat)}`)
console.log(`grep "density" in build files (${grepHits.density.length}): ${summarize(grepHits.density)}`)
console.log(`\nRendered page text with flow/density/heat/crowd as a word (${textHits.length}; 'crowd' = radio context, listed for review):`)
for (const t of textHits) console.log(`  ${t}`)
console.log(`\n${failures ? `${failures} FAILED` : 'ALL PASS'}  (screenshots: ${relative(SITE, SHOTS)}/)`)
process.exit(failures ? 1 : 0)
