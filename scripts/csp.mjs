#!/usr/bin/env node
// Security headers for the assembled site (scripts/build-all.sh step 5).
//
// 1. For each tool page (/setup/, /talk/, /flash/) it hashes every inline <script> and <style> and writes a
//    strict Content-Security-Policy <meta> into the HTML (replacing one that is already there). That meta is
//    what protects these pages on GitHub Pages, which cannot send headers.
// 2. It writes <out>/_headers (Cloudflare Pages format) with the same policies plus the header-only parts
//    (frame-ancestors, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP).
//
// Policies, strictest that works:
//   /setup/  Web Serial needs no network: connect-src 'none'; QR codes are data: images or inline SVG.
//   /talk/   fetches nothing: connect-src 'none'.
//   /flash/  manifest + firmware come only from this origin (/flash/ef27/): connect-src 'self'.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const out = process.argv[2]
if (!out) { console.error('usage: csp.mjs <out-dir>'); process.exit(2) }

const sha = s => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? htmlFiles(p) : n.endsWith('.html') ? [p] : []
  })
}

// Inline executable scripts and inline styles. JSON data blocks (Nuxt's __NUXT_DATA__) don't execute.
function inlineHashes(html) {
  const scripts = new Set()
  const styles = new Set()
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1]
    if (/\bsrc\s*=/.test(attrs)) continue
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1]
    if (type && !/^(module|importmap|text\/javascript|application\/javascript)$/i.test(type)) continue
    scripts.add(sha(m[2]))
  }
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) styles.add(sha(m[1]))
  const styleAttrs = /\sstyle\s*=\s*["']/i.test(html.replace(/<script\b[\s\S]*?<\/script>/gi, ''))
  return { scripts, styles, styleAttrs }
}

const COMMON = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Opener-Policy': 'same-origin',
}
const PERMS_TOOLS = 'serial=(self), usb=(), camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()'
// /setup/ also needs the camera, for "Join a friend's squad: scan their QR" (the picture never leaves the page).
const PERMS_SETUP = 'serial=(self), camera=(self), usb=(), microphone=(), geolocation=(), payment=(), interest-cohort=()'
const PERMS_TALK = 'serial=(), usb=(), camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()'

const tools = [
  {
    path: '/setup/',
    perms: PERMS_SETUP,
    policy: ({ scripts, styles }) => ({
      'default-src': ["'none'"],
      'script-src': ["'self'", ...scripts],
      'style-src': [...styles].length ? [...styles] : ["'none'"],
      'img-src': ["'self'", 'data:'],
      'connect-src': ["'none'"],
      'manifest-src': ["'none'"],
      'base-uri': ["'none'"],
      'form-action': ["'none'"],
      'object-src': ["'none'"],
    }),
  },
  {
    path: '/talk/',
    perms: PERMS_TALK,
    policy: ({ scripts, styles }) => ({
      'default-src': ["'none'"],
      'script-src': ["'self'", ...scripts],
      'style-src': ["'self'", ...styles],
      'img-src': ["'self'", 'data:'],
      'connect-src': ["'none'"],
      'base-uri': ["'none'"],
      'form-action': ["'none'"],
      'object-src': ["'none'"],
    }),
  },
  {
    // "Is my radio working?" (efmesh-pages check.html). A demo today: fetches nothing. When real data is
    // connected, connect-src gets exactly that one endpoint (after the security review).
    path: '/check/',
    perms: PERMS_TALK,
    policy: ({ scripts, styles }) => ({
      'default-src': ["'none'"],
      'script-src': ["'self'", ...scripts],
      'style-src': ["'self'", ...styles],
      'img-src': ["'self'", 'data:'],
      'connect-src': ["'none'"],
      'base-uri': ["'none'"],
      'form-action': ["'none'"],
      'object-src': ["'none'"],
    }),
  },
  {
    path: '/flash/',
    perms: PERMS_TOOLS,
    policy: ({ scripts, styles, styleAttrs }) => ({
      'default-src': ["'self'"],
      'script-src': ["'self'", ...scripts],
      // Vue sets element styles through the CSSOM (allowed); only markup style="" attributes need this.
      'style-src': styleAttrs ? ["'self'", "'unsafe-inline'"] : ["'self'", ...styles],
      'img-src': ["'self'", 'data:', 'blob:'],
      'font-src': ["'self'"],
      'connect-src': ["'self'"],
      'manifest-src': ["'self'"],
      'base-uri': ["'self'"],
      'form-action': ["'none'"],
      'object-src': ["'none'"],
    }),
  },
]

const fmt = p => Object.entries(p).map(([k, v]) => `${k} ${v.join(' ')}`).join('; ')
const headerBlocks = []

for (const t of tools) {
  const dir = join(out, t.path)
  const files = htmlFiles(dir)
  if (!files.length) throw new Error(`${t.path}: no HTML in ${dir}`)
  // One policy per tool, covering the inline code of every HTML file under it (index, 200, 404).
  const all = { scripts: new Set(), styles: new Set(), styleAttrs: false }
  for (const f of files) {
    const h = inlineHashes(readFileSync(f, 'utf8'))
    h.scripts.forEach(s => all.scripts.add(s))
    h.styles.forEach(s => all.styles.add(s))
    all.styleAttrs ||= h.styleAttrs
  }
  const policy = t.policy(all)
  const meta = fmt(policy)
  for (const f of files) {
    let html = readFileSync(f, 'utf8')
    const tag = `<meta http-equiv="Content-Security-Policy" content="${meta}">`
    if (/<meta[^>]+http-equiv=["']?Content-Security-Policy["']?[^>]*>/i.test(html)) {
      html = html.replace(/<meta[^>]+http-equiv=["']?Content-Security-Policy["']?[^>]*>/i, tag)
    }
    else {
      // Must come before any inline <style>/<script> it governs: right after <meta charset>, else after <head>.
      html = /<meta charset[^>]*>/i.test(html)
        ? html.replace(/(<meta charset[^>]*>)/i, `$1${tag}`)
        : html.replace(/(<head[^>]*>)/i, `$1${tag}`)
    }
    if (!/<meta[^>]+name=["']?referrer/i.test(html)) html = html.replace(tag, `${tag}<meta name="referrer" content="no-referrer">`)
    writeFileSync(f, html)
    console.log(`meta CSP -> ${relative(out, f)}`)
  }
  const header = fmt({ ...policy, 'frame-ancestors': ["'none'"] })
  const base = t.path.replace(/\/$/, '')
  headerBlocks.push([`${base}`, `${base}/*`].map(p => [
    p,
    // Cloudflare Pages merges every matching rule (comma-joined), so the /* headers below are not repeated
    // here; the two CSP values then act as two policies, both enforced.
    `  Content-Security-Policy: ${header}`,
    `  Permissions-Policy: ${t.perms}`,
  ].join('\n')).join('\n\n'))
  console.log(`${t.path} CSP: ${header}`)
}

// Whole site: no framing, no sniffing, no referrer. (MkDocs pages keep the theme's inline scripts, so
// they get no CSP here; the tool paths above are the ones that handle devices and keys.)
const siteBlock = ['/*', ...Object.entries(COMMON).map(([k, v]) => `  ${k}: ${v}`), "  Content-Security-Policy: frame-ancestors 'none'"].join('\n')

writeFileSync(join(out, '_headers'), `# Generated by scripts/csp.mjs. Cloudflare Pages _headers format.
# GitHub Pages (the current host) ignores this file: see README "Hosting and headers".
${siteBlock}

${headerBlocks.join('\n\n')}
`)
console.log('wrote _headers')
