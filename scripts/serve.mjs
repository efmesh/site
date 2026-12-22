#!/usr/bin/env node
// Local static server for the assembled site (127.0.0.1 only). Behaves like the hosts we care about:
//   - GitHub Pages: /dir -> 301 /dir/, /dir/ -> index.html, unknown path -> 404.html with status 404;
//   - Cloudflare Pages: applies <root>/_headers (every matching rule, values comma-joined).
//   node scripts/serve.mjs [root=dist] [port=4329]
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(process.argv[2] || 'dist')
const port = Number(process.argv[3] || process.env.PORT || 4329)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.yaml': 'text/yaml',
  '.woff2': 'font/woff2', '.gz': 'application/gzip',
}

function loadHeaders() {
  const f = join(root, '_headers')
  if (!existsSync(f)) return []
  const rules = []
  let cur = null
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    if (!/^\s/.test(line)) { cur = { re: new RegExp(`^${line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`), h: [] }; rules.push(cur); continue }
    const i = line.indexOf(':')
    cur.h.push([line.slice(0, i).trim().toLowerCase(), line.slice(i + 1).trim()])
  }
  return rules
}
const rules = loadHeaders()

function headersFor(path) {
  const h = {}
  for (const r of rules) if (r.re.test(path)) for (const [k, v] of r.h) h[k] = h[k] ? `${h[k]}, ${v}` : v
  return h
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const rel = normalize(path).replace(/^([/\\])+/, '')
  let file = join(root, rel)
  if (!file.startsWith(root)) { res.writeHead(400).end(); return }
  const extra = headersFor(path)
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) { res.writeHead(301, { ...extra, location: `${path}/` }).end(); return }
    file = join(file, 'index.html')
  }
  let status = 200
  if (!existsSync(file) || !statSync(file).isFile()) { status = 404; file = join(root, '404.html') }
  res.writeHead(status, { ...extra, 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
  if (req.method === 'HEAD') { res.end(); return }
  createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`efmesh site on http://localhost:${port}/ (root ${root})`))
