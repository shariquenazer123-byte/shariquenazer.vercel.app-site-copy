// Makes img/loader.webp, the sheet of pictures of the 3D figure used by the loader.
// Only needed if the figure itself should change. In any folder outside the site: npm i three@0.170
// Then: node tools/loader/render.js /path/to/that/folder/node_modules   (needs Playwright with Chromium)
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path')
const root = path.resolve(__dirname, '../..'), modules = process.argv[2], W = 220, H = 400, COLS = 8, GAG = 54
const types = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp' }
const server = http.createServer((q, r) => {
  const u = q.url.split('?')[0], f = u.startsWith('/three/') ? path.join(modules, u) : path.join(root, u)
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r)
}).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage()
  p.on('pageerror', (e) => console.log('ERR', e.message))
  await p.goto(`http://127.0.0.1:${server.address().port}/tools/loader/model.html`); await p.waitForFunction('window.ready')
  // 54 frames of the turn, watch and eye roll, then crouch and leap
  const shots = [...Array.from({ length: GAG }, (_, i) => [i / GAG, 0]), ['crouch', 0], ['leap', -35]]
  const url = await p.evaluate(async ([shots, W, H, COLS]) => {
    const c = document.createElement('canvas'), rows = Math.ceil(shots.length / COLS); c.width = W * COLS; c.height = H * rows
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'
    for (const [k, [pose, yaw]] of shots.entries()) { const i = new Image; i.src = shot(pose, yaw, W * 2, H * 2); await i.decode(); g.drawImage(i, k % COLS * W, Math.floor(k / COLS) * H, W, H) }
    return c.toDataURL('image/webp', .42)
  }, [shots, W, H, COLS])
  const out = path.join(root, 'img/loader.webp'); fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); console.log(out, fs.statSync(out).size)
  await b.close(); server.close(); server.closeAllConnections()
})
