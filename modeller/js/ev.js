import { DUNYALAR } from './modeller/liste.js';

// Ana ekran ve yönlendirme. Adres #model-adı ise görüntüleyici, değilse ana ekran açılır.
// 3D motoru ancak ilk model seçilince yüklenir; ana ekran anında gelir.
const $ = id => document.getElementById(id), kok = document.documentElement;
const yap = (ad, ...ic) => { const e = document.createElement(ad); e.append(...ic); return e; };
const kart = (m, genis) => {
  const r = yap('img'), a = yap('a', r, yap('span', m.ad));
  a.href = '#' + m.id;
  if (genis) a.className = 'genis';
  Object.assign(r, { src: `resim/${m.id}.webp`, alt: '', loading: 'lazy', decoding: 'async' });
  return a;
};
// Her dünya kendi başlığı altında; tek eşyası olan dünyada kart geniş durur
$('dunyalar').append(...DUNYALAR.map(d => {
  const kartlar = yap('div', ...d.modeller.map(m => kart(m, d.modeller.length === 1)));
  kartlar.className = 'kartlar';
  return yap('section', yap('h2', d.ad), kartlar);
}));
const MODELLER = DUNYALAR.flatMap(d => d.modeller.map(m => ({ ...m, kaynak: d.ad })));

let gorsel = null, sonKart = null;
const yukle = () => gorsel ??= import('./uygulama.js').catch(h => { gorsel = null; throw h; });
async function yonlen() {
  const m = MODELLER.find(x => x.id === location.hash.slice(1));
  kok.classList.toggle('modelde', !!m);
  $('ev').inert = !!m;
  $('goruntu').inert = !m;
  document.title = m ? m.ad : 'Model vitrini';
  if (!m) {
    (await gorsel)?.gizle();
    if (sonKart) document.querySelector(`#dunyalar [href="#${sonKart}"]`)?.focus({ preventScroll: true });
    return;
  }
  sonKart = m.id;
  $('ad').textContent = m.ad;
  $('kaynak').textContent = m.kaynak;
  for (const r of $('onizleme').children) r.src = `resim/${m.id}.webp`;
  kok.classList.add('bekliyor');
  $('durum').textContent = 'Model yükleniyor…';
  try {
    const g = await yukle();
    if (location.hash.slice(1) === m.id) g.goster(m);
  } catch (h) {
    console.error(h);
    $('durum').textContent = 'Model yüklenemedi. Bağlantını kontrol edip sayfayı yenile.';
  }
}
$('geri').onclick = () => { location.hash = ''; };
addEventListener('hashchange', yonlen);
yonlen();

// Ana ekrana bakılırken 3D motoru ve model dosyaları boş anlarda sırayla hazırlanır; dokununca beklenmez.
const bosta = () => new Promise(r => window.requestIdleCallback ? requestIdleCallback(r, { timeout: 2000 }) : setTimeout(r, 150));
async function onHazirlik() {
  if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
  await bosta();
  if (navigator.connection?.saveData) return;
  document.fonts?.load('40px "Caveat Brush"', 'ABCĞİŞğışöü').catch(() => {});
  await (await yukle()).isit();
  for (const m of MODELLER) { await bosta(); await m.yukle(); }
}
onHazirlik().catch(() => {}); // bağlantı koparsa bırak; model seçilince yeniden denenir
