#!/usr/bin/env node
// Turn a site build made with BASE_PATH=/test/ into a preview tree served at /test/.
//   BASE_PATH=/test/ OUT=dist-preview-build scripts/build-all.sh
//   node scripts/make-preview.mjs dist-preview-build preview /test/
// Result: preview/test/... . Every page gets a "Preview" banner and <meta name="robots" content="noindex">.
// Root-absolute links ("/setup/", "/assets/...") are moved under the prefix. The flasher (/flash/) was
// already built for the prefix by build-all.sh, so its own files are left alone except for the banner.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import { createHash } from 'node:crypto'

const [src, outRoot, prefixArg] = process.argv.slice(2)
if (!src || !outRoot || !prefixArg) { console.error('usage: make-preview.mjs <build dir> <out root> </prefix/>'); process.exit(2) }
const prefix = prefixArg
if (!/^\/[a-z0-9-]+\/$/.test(prefix)) { console.error('prefix must look like /test/'); process.exit(2) }
const SRC = resolve(src)
const OUT = join(resolve(outRoot), prefix.slice(1, -1))
rmSync(resolve(outRoot), { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
cpSync(SRC, OUT, { recursive: true })

const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p] })
const files = walk(OUT)
const p = prefix.slice(0, -1) // "/test"
const already = new RegExp(`^${p}/`)

// "/x" -> "/test/x" unless it is protocol-relative ("//") or already prefixed.
const fix = u => (u.startsWith('/') && !u.startsWith('//') && !already.test(u)) ? p + u : u

// The banner is styled by a class, never a style attribute: the tool pages' Content-Security-Policy blocks
// inline styles. Where the CSP allows 'self' styles (flasher, talk) the page links preview-banner.css; where it
// only allows hashed inline <style> blocks (setup) the rules go into that block and its hash in the CSP is
// swapped for the new one. The policy stays exactly as strict. Pages without a CSP (MkDocs) get a <style>.
const BANNER_CSS = '#ef-preview-banner{position:sticky;top:0;z-index:99999;margin:0;padding:8px 12px;'
  + 'background:#ffd54f;color:#000;font:600 14px/1.35 system-ui,sans-serif;text-align:center}'
  + '#ef-preview-banner a{color:#000;text-decoration:underline}'
const BANNER = `<div id="ef-preview-banner" role="note">`
  + `Preview of the 2027 EF Mesh site. Not final: things may change or not work yet. `
  + `Flashing firmware is not available in this preview. <a href="/">Current site</a></div>`
const sha = t => `'sha256-${createHash('sha256').update(t, 'utf8').digest('base64')}'`
function styleBanner(s) {
  const m = s.match(/(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")/i)
  if (!m) return s.replace(/<\/head>/i, `<style>${BANNER_CSS}</style></head>`)
  const styleSrc = (m[2].match(/style-src([^;]*)/) || ['', ''])[1]
  if (/'self'/.test(styleSrc)) return s.replace(/<\/head>/i, `<link rel="stylesheet" href="${p}/preview-banner.css"></head>`)
  const block = [...s.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].find(b => styleSrc.includes(sha(b[1])))
  if (!block) throw new Error('page CSP allows neither self styles nor a hashed <style> block: cannot style the banner')
  const body = block[1] + BANNER_CSS
  const csp = m[2].replace(sha(block[1]), sha(body))
  return s.replace(block[0], block[0].replace(block[1], body)).replace(m[0], m[1] + csp + m[3])
}
writeFileSync(join(OUT, 'preview-banner.css'), BANNER_CSS + '\n')

let html = 0, rewrites = 0
for (const f of files) {
  const rel = relative(OUT, f)
  const ext = extname(f)
  const inFlasher = rel.startsWith('flash/')
  if (ext === '.html') {
    let s = readFileSync(f, 'utf8')
    if (!inFlasher) {
      s = s.replace(/\b(href|src|action|poster|data-src)=("|')(\/[^"']*)\2/g, (m, a, q, u) => { const v = fix(u); if (v !== u) rewrites++; return `${a}=${q}${v}${q}` })
      s = s.replace(/\bsrcset=("|')([^"']*)\1/g, (m, q, v) => `srcset=${q}${v.split(',').map(x => { const t = x.trim().split(/\s+/); t[0] = fix(t[0]); return t.join(' ') }).join(', ')}${q}`)
      s = s.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (m, q, u) => `url(${q}${fix(u)}${q})`)
    }
    s = s.replace(/<meta name="robots"[^>]*>/gi, '')
    s = s.replace(/<head([^>]*)>/i, `<head$1><meta name="robots" content="noindex, nofollow">`)
    s = styleBanner(s)
    s = s.replace(/<body([^>]*)>/i, `<body$1>${BANNER}`)
    writeFileSync(f, s); html++
  } else if (!inFlasher && (ext === '.css')) {
    let s = readFileSync(f, 'utf8')
    s = s.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (m, q, u) => `url(${q}${fix(u)}${q})`)
    writeFileSync(f, s)
  } else if (!inFlasher && (ext === '.js' || ext === '.mjs')) {
    // Tool pages (setup, talk) carry a few root paths as string literals, e.g. FLASH_URL = "/flash/".
    let s = readFileSync(f, 'utf8')
    s = s.replace(/(["'`])\/(setup|flash|talk|check|docs|assets|search)(\/[^"'`]*)?\1/g, (m, q, a, b = '') => { rewrites++; return `${q}${p}/${a}${b}${q}` })
    writeFileSync(f, s)
  }
}
// No firmware in a preview: a public firmware release is a separate decision. Drop every image under flash/.
const FW = /\.(bin|uf2|hex|zip|elf|dfu)$/i
let dropped = 0
for (const f of walk(join(OUT, 'flash'))) if (FW.test(f)) { rmSync(f); dropped++ }
console.log(`firmware images removed from the preview: ${dropped}`)
// Search engines: the noindex meta covers every page; sitemap.xml would point at the live URLs, so drop it.
for (const n of ['sitemap.xml', 'sitemap.xml.gz', 'robots.txt', 'CNAME']) rmSync(join(OUT, n), { force: true })
console.log(`preview at ${relative(process.cwd(), OUT)}: ${html} pages bannered + noindex, ${rewrites} links moved under ${prefix}`)
