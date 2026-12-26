// Parlak yüzeylerin yansıttığı stüdyoyu (araclar/studyo-oda.js) önceden hesaplar: veri/studyo.json
// Telefonda her açılışta yarım saniye süren iş buradaki dosyayı okumaya iner. Playwright ister:
//   node araclar/studyo.mjs <uc.mjs için açtığın klasör>
import { readFileSync, writeFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
const kok = resolve(process.argv[2] || '.'), { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), pg = await br.newPage();
await pg.route('http://s/**', r => { const y = new URL(r.request().url()).pathname;
  if (y === '/') return r.fulfill({ contentType: 'text/html', body: '<script type="importmap">{"imports":{"three":"/build/three.module.js"}}</script>' });
  r.fulfill({ contentType: 'text/javascript', body: readFileSync(y === '/oda.js' ? new URL('./studyo-oda.js', import.meta.url) : join(kok, 'node_modules/three', y)) }); });
await pg.goto('http://s/');
const { en, boy, d } = await pg.evaluate(async () => {
  const T = await import('three'), { studyoKur } = await import('/oda.js'), r = new T.WebGLRenderer(), h = studyoKur(r), { width: en, height: boy } = h, a = new Uint16Array(en * boy * 4);
  r.readRenderTargetPixels(h, 0, 0, en, boy, a); const d = []; for (let i = 0; i < a.length; i++) if (i % 4 < 3) d.push(T.DataUtils.fromHalfFloat(a[i])); return { en, boy, d };
});
await br.close();
const tepe = Math.max(...Array.from({ length: Math.ceil(d.length / 5e4) }, (_, i) => Math.max(...d.slice(i * 5e4, i * 5e4 + 5e4)))), o = Buffer.alloc(d.length), n = en * boy;
for (let e = 0; e < 3; e++) { const K = i => i < 0 ? 0 : Math.round(255 * Math.cbrt(Math.max(0, d[i * 3 + e]) / tepe));
  for (let i = 0; i < n; i++) o[e * n + i] = K(i) - K(i - 1) - K(i - en) + K(i - en - 1); } // sol + üst - sol üst tahmini
const s = JSON.stringify({ en, boy, tepe, d: deflateRawSync(o, { level: 9 }).toString('base64') });
writeFileSync(new URL('../veri/studyo.json', import.meta.url), s); console.log(en, boy, tepe.toFixed(2), Math.round(s.length / 1024), 'KB');
