import { readdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Yontu } from './yontu.mjs';
// node araclar/yap.mjs          bütün türler, her biri ayrı işlemde
// node araclar/yap.mjs titan    yalnız biri
const [tur, ...baska] = process.argv.slice(2);
if (!tur || baska.length) {
  const sira = readdirSync(new URL('./turler/', import.meta.url)).map(d => d.replace('.mjs', '')).filter(d => !tur || d === tur || baska.includes(d));
  const al = () => { const d = sira.shift(); if (d) spawn(process.execPath, [fileURLToPath(import.meta.url), d], { stdio: 'inherit' }).on('exit', al); };
  for (let i = 0; i < availableParallelism(); i++) al();
} else {
  const t = performance.now(), s = new Yontu();
  (await import(`./turler/${tur}.mjs`)).default(s);
  const r = s.uret();
  writeFileSync(new URL(`../veri/${tur}.json`, import.meta.url), JSON.stringify({ ...r.bas, ag: r.veri.toString('base64') }));
  console.log(tur.padEnd(14), r.n, 'nokta', r.ucgen, 'üçgen', (r.veri.length / 1024 | 0) + ' KB', ((performance.now() - t) / 1000).toFixed(1) + ' sn');
}
