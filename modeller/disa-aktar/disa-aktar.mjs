// Vitrini dışa aktarır. Kullanım (modeller klasöründe): node disa-aktar/disa-aktar.mjs
//   cikti/model-vitrini.html  her şeyi içinde olan tek dosya; çift tıklayınca açılır
//   cikti/site/               bir sunucuya konacak klasör; telefona uygulama gibi kurulur, internetsiz de açılır
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ARAC = fileURLToPath(new URL('.', import.meta.url)), KOK = join(ARAC, '..'), CIKTI = join(KOK, 'cikti'), SITE = join(CIKTI, 'site');
const oku = (...y) => readFileSync(join(KOK, ...y), 'utf8');
const TUR = { webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2', png: 'image/png' };
const veri = yol => `data:${TUR[yol.split('.').pop()]};base64,${readFileSync(yol).toString('base64')}`;
// Beklenen metin kaynakta yoksa sessizce bozuk dosya üretme
const degis = (metin, ...ikililer) => ikililer.reduce((m, [eski, yeni]) => {
  if (!m.includes(eski)) throw new Error('Kaynakta bulunamadı: ' + eski);
  return m.replaceAll(eski, () => yeni);
}, metin);

const ARAMA = /<meta name="claude:search".*\n/, GOOGLE = /<link rel="preconnect".*\n<link rel="stylesheet" href="https:\/\/fonts\.googleapis.*\n/;
const html = oku('index.html');
for (const r of [ARAMA, GOOGLE]) if (!r.test(html)) throw new Error('index.html değişmiş: ' + r);
const sade = html.replace(ARAMA, '<meta name="robots" content="noindex">\n');
rmSync(CIKTI, { recursive: true, force: true });
mkdirSync(SITE, { recursive: true });

// 1. Tek dosya: resimler, sesler ve yazı tipleri metin olarak içine gömülür
const gecici = mkdtempSync(join(tmpdir(), 'vitrin-'));
try {
  cpSync(join(KOK, 'js'), join(gecici, 'js'), { recursive: true });
  const gom = (klasor, uzanti) => Object.fromEntries(readdirSync(join(KOK, klasor)).filter(d => d.endsWith(uzanti)).map(d => [d.slice(0, -uzanti.length), veri(join(KOK, klasor, d))]));
  writeFileSync(join(gecici, 'js/gomulu.js'), `export const RESIM = ${JSON.stringify(gom('resim', '.webp'))}, SES = ${JSON.stringify(gom('ses', '.mp3'))};`);
  writeFileSync(join(gecici, 'js/ev.js'), "import { RESIM } from './gomulu.js';\n" + degis(oku('js/ev.js'), ['`resim/${m.id}.webp`', 'RESIM[m.id]']));
  writeFileSync(join(gecici, 'js/ses.js'), "import { SES } from './gomulu.js';\n" + degis(oku('js/ses.js'), ['new URL(`../ses/${ad}.mp3`, import.meta.url)', 'SES[ad]']));
  execSync('npx --yes esbuild@0.25.0 js/ev.js --bundle --minify --format=esm --charset=utf8 --target=es2022 --alias:three=./js/vendor/three.module.min.js --outfile=hepsi.js', { cwd: gecici, stdio: ['ignore', 'ignore', 'inherit'] });
  const js = readFileSync(join(gecici, 'hepsi.js'), 'utf8').replaceAll('</script', '<\\/script');
  const yazi = readFileSync(join(ARAC, 'yazi/yazi.css'), 'utf8').replace(/url\((.*?)\)/g, (_, d) => `url(${veri(join(ARAC, 'yazi', d))})`);
  const tek = degis(sade.replace(GOOGLE, '').replace(/<link rel="manifest".*\n|<link rel="modulepreload".*\n|<script type="importmap".*\n/g, ''),
    ['href="simge-192.png"', `href="${veri(join(KOK, 'simge-192.png'))}"`],
    ['<link rel="stylesheet" href="css/uygulama.css">', `<style>\n${yazi}${oku('css/uygulama.css')}</style>`],
    ['<script type="module" src="js/ev.js"></script>', `<script type="module">${js}</script>`]);
  writeFileSync(join(CIKTI, 'model-vitrini.html'), tek);
} finally {
  rmSync(gecici, { recursive: true, force: true });
}

// 2. Site: dosyalar olduğu gibi, yanına yazı tipleri, simgeler ve çevrimdışı çalışma
for (const d of ['css', 'js', 'resim', 'ses', 'simge-192.png', 'simge-512.png']) cpSync(join(KOK, d), join(SITE, d), { recursive: true });
cpSync(join(ARAC, 'yazi'), join(SITE, 'yazi'), { recursive: true });
cpSync(join(ARAC, 'simge-maske-512.png'), join(SITE, 'simge-maske-512.png'));
const kunye = JSON.parse(oku('manifest.json'));
Object.assign(kunye, { id: './', start_url: './', scope: './' });
kunye.icons.push({ src: 'simge-maske-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' });
writeFileSync(join(SITE, 'manifest.json'), JSON.stringify(kunye, null, 2) + '\n');
writeFileSync(join(SITE, 'index.html'), degis(sade.replace(GOOGLE, '<link rel="stylesheet" href="yazi/yazi.css">\n'),
  ['<link rel="manifest"', '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Modeller">\n<link rel="manifest"'],
  ['</body>', "<script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));</script>\n</body>"]));
const dosyalar = readdirSync(SITE, { recursive: true, withFileTypes: true }).filter(d => d.isFile())
  .map(d => join(d.parentPath, d.name).slice(SITE.length + 1).replaceAll('\\', '/')).sort();
const ozet = createHash('sha256');
for (const d of dosyalar) ozet.update(d).update(readFileSync(join(SITE, d)));
const liste = ['./', ...dosyalar.filter(d => !/index\.html$|LICENSE/.test(d))];
writeFileSync(join(SITE, 'sw.js'), degis(readFileSync(join(ARAC, 'sw.js'), 'utf8'), ["'SURUM'", `'vitrin-${ozet.digest('hex').slice(0, 12)}'`], ['[/* DOSYALAR */]', JSON.stringify(liste)]));
console.log(`Hazır: cikti/model-vitrini.html (${(readFileSync(join(CIKTI, 'model-vitrini.html')).length / 1048576).toFixed(1)} MB), cikti/site (${dosyalar.length + 1} dosya)`);
