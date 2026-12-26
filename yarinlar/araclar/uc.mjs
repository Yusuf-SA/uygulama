// three.js'ten yalnız kullanılan parçaları tek dosyaya indirir: js/vendor/three.min.js
// Yeni bir THREE.* adı kullanınca çalıştır (boş bir klasörde `npm i three@0.184.0 esbuild` yaptıktan sonra):
//   node araclar/uc.mjs <o klasör>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
const kok = resolve(process.argv[2] || '.'), js = new URL('../js/', import.meta.url).pathname, adlar = new Set();
const { build } = createRequire(join(kok, 'x.js'))('esbuild');
for (const d of [js, js + 'modeller/']) for (const f of readdirSync(d)) if (f.endsWith('.js')) for (const m of readFileSync(d + f, 'utf8').matchAll(/THREE\.([A-Z]\w+)/g)) adlar.add(m[1]);
const r = await build({ stdin: { contents: `export { ${[...adlar].sort().join(', ')} } from 'three';`, resolveDir: kok }, bundle: true, format: 'esm', minify: true, target: 'safari16.4', write: false, legalComments: 'none' });
writeFileSync(js + 'vendor/three.min.js', '/* three.js 0.184.0, MIT, https://threejs.org — bkz. three-LICENSE.txt */\n' + r.outputFiles[0].text);
console.log(adlar.size, 'ad,', Math.round(r.outputFiles[0].text.length / 1024), 'KB');
