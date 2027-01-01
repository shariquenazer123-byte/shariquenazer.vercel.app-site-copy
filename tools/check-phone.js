// Phone check. From the project folder: node tools/check-phone.js
// Needs Playwright with Chromium. Screenshots go to ./phone-check/
const http = require('http'), fs = require('fs'), path = require('path')
const { chromium } = require('playwright')
const root = path.resolve(__dirname, '..'), out = path.join(root, 'phone-check')
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2', mp4: 'video/mp4' }
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, p === '/' ? 'index.html' : p)
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end() }
  const size = fs.statSync(f).size, h = { 'content-type': types[path.extname(f).slice(1)] || 'application/octet-stream', 'accept-ranges': 'bytes' }
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '')
  if (!m) { r.writeHead(200, { ...h, 'content-length': size }); return fs.createReadStream(f).pipe(r) }
  const a = +m[1], z = m[2] ? Math.min(+m[2], size - 1) : size - 1
  r.writeHead(206, { ...h, 'content-range': `bytes ${a}-${z}/${size}`, 'content-length': z - a + 1 })
  fs.createReadStream(f, { start: a, end: z }).pipe(r)
})
const sizes = { 'phone-390': [390, 844], 'small-320': [320, 640], 'still-390': [390, 844, 'reduce'] }
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  await new Promise(r => server.listen(0, r))
  const url = `http://localhost:${server.address().port}/`, b = await chromium.launch()
  let bad = 0
  await Promise.all(Object.entries(sizes).map(async ([n, [width, height, reducedMotion]]) => {
    const c = await b.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, reducedMotion: reducedMotion || 'no-preference' })
    const p = await c.newPage(), fail = m => { bad++; console.log(`FAIL ${n}: ${m}`) }
    p.on('pageerror', e => fail(e.message))
    p.on('response', r => r.status() >= 400 && fail(`${r.status()} ${r.url()}`))
    await p.goto(url); // Wait for the opening to finish
    await p.waitForFunction(() => !document.documentElement.classList.contains('opening'), null, { timeout: 20000 }).catch(() => fail('the opening never finished'))
    await p.waitForTimeout(500)
    let i = 0
    for (let y = 0; y < await p.evaluate(() => document.documentElement.scrollHeight); y += height * 0.8) {
      await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(600)
      await p.screenshot({ path: path.join(out, `${n}-${String(++i).padStart(2, '0')}.png`) })
    }
    const s = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.className])
    if (s[0] > width || s[1] > width) fail(`sideways scroll: page is ${Math.max(s[0], s[1])}px wide, screen is ${width}px`)
    if (!reducedMotion && s[2].includes('calm')) fail('fell back to the still version, so the script did not start')
    console.log(`${n}: ${i} screenshots`)
  }))
  await b.close(); server.close(); server.closeAllConnections()
  console.log(bad ? `${bad} problem(s)` : 'No errors. Now look at the screenshots.'); process.exit(bad ? 1 : 0)
})()
