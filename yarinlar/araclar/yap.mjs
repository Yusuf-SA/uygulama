import { readdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Yontu } from './yontu.mjs';
// node araclar/yap.mjs          bütün türler, her biri ayrı işlemde
// node araclar/yap.mjs titan    yalnız biri
const tur = process.argv[2];
if (!tur) {
  for (const d of readdirSync(new URL('./turler/', import.meta.url))) spawn(process.execPath, [fileURLToPath(import.meta.url), d.replace('.mjs', '')], { stdio: 'inherit' });
} else {
  const t = performance.now(), s = new Yontu();
  (await import(`./turler/${tur}.mjs`)).default(s);
  const r = s.uret();
  writeFileSync(new URL(`../veri/${tur}.json`, import.meta.url), JSON.stringify({ ag: r.veri.toString('base64') }));
  console.log(tur.padEnd(14), r.n, 'nokta', r.ucgen, 'üçgen', (r.veri.length / 1024 | 0) + ' KB', ((performance.now() - t) / 1000).toFixed(1) + ' sn');
}
