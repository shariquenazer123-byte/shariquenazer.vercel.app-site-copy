// Makes the loader's pictures of the 3D figure: img/loader.webp (the turn, crouch and leap),
// img/loader-bust.webp (close-up) and img/loader-face.webp (the eye roll, laid over the close-up).
// Only needed if the figure itself should change. In any folder outside the site: npm i three@0.170
// Then: node tools/loader/render.js /path/to/that/folder/node_modules   (needs Playwright with Chromium).
// It takes a few minutes. Add face, bust or loader.webp at the end to draw only that one
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path')
const root = path.resolve(__dirname, '../..'), modules = process.argv[2]
const types = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp' }
const server = http.createServer((q, r) => {
  const u = q.url.split('?')[0], f = u.startsWith('/three/') ? path.join(modules, u) : path.join(root, u)
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r)
}).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), url = `http://127.0.0.1:${server.address().port}/tools/loader/model.html`
  const save = async (name, shots, cols, crop, size, quality) => {
    if (process.argv[3] && !name.includes(process.argv[3])) return
    const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.goto(url); await p.waitForFunction('window.ready', null, { timeout: 90000 })
    const data = await p.evaluate(async ([shots, cols, crop, size, quality]) => {
      const c = document.createElement('canvas'), W = crop[2] * size, H = crop[3] * size; c.width = W * cols; c.height = H * Math.ceil(shots.length / cols)
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'
      for (const [k, [what, at]] of shots.entries()) { const i = new Image; i.src = shot(what === 'turn' ? turn(at) : what === 'roll' ? roll(at) : { pose: POSES[what], yaw: at }, size * 2, crop); await i.decode(); g.drawImage(i, k % cols * W, Math.floor(k / cols) * H, W, H) }
      return c.toDataURL('image/webp', quality)
    }, [shots, cols, crop, size, quality])
    const out = path.join(root, 'img', name); fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64')); console.log(name, fs.statSync(out).size)
  }
  const list = (what, n) => Array.from({ length: n }, (_, i) => [what, i / n])
  await Promise.all([
    save('loader.webp', [...list('turn', 46), ['crouch', 0], ['leap', -35]], 8, [0, 0, 220, 400], 1, .5),
    save('loader-bust.webp', [['roll', 0]], 1, [20, 10, 180, 200], 5, .72),
    save('loader-face.webp', list('roll', 32), 8, [86, 34, 48, 48], 5, .6)
  ])
  await b.close(); server.close(); server.closeAllConnections()
})
