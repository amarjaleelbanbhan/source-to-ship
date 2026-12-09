import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, relative, resolve, isAbsolute } from 'node:path'
import vercel from '../vercel.json' with { type: 'json' }

const root = resolve('out')
const index = resolve(root, 'index.html')
const securityHeaders = Object.fromEntries(vercel.headers[0].headers.map(item => [item.key, item.value]))
await stat(index)
const types = new Map([
  ['.html', 'text/html; charset=utf-8'], ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'], ['.txt', 'text/plain; charset=utf-8'],
  ['.woff2', 'font/woff2'], ['.woff', 'font/woff'], ['.svg', 'image/svg+xml'],
  ['.xml', 'application/xml; charset=utf-8'], ['.png', 'image/png'],
])
createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  try {
    const url = new URL(request.url ?? '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    if (pathname.includes('\\') || pathname.includes('\0')) { response.writeHead(400).end(); return }
    let target = resolve(root, '.' + pathname)
    const path = relative(root, target)
    if (path.startsWith('..') || isAbsolute(path)) { response.writeHead(400).end(); return }
    let result = 200
    try {
      if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html')
      if (!(await stat(target)).isFile()) throw new Error('Not a file')
    } catch {
      target = resolve(root, '404.html')
      result = 404
    }
    const data = await readFile(target)
    response.writeHead(result, { 'Content-Type': types.get(extname(target)) ?? 'application/octet-stream',
      ...securityHeaders }).end(request.method === 'HEAD' ? undefined : data)
  } catch {
    response.writeHead(400).end()
  }
}).listen(4175, '127.0.0.1', () => console.log('Static field manual: http://127.0.0.1:4175'))
