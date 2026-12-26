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
// Dünya menüsü: dokununca o dünyaya kayar, kaydırdıkça bulunulan dünyayı gösterir
const bolumler = [...$('dunyalar').children], azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
let secili = -1, kilit = false; // kilit: menüden seçilince, kullanıcı yeniden kaydırana dek seçim değişmez
function sec(i) {
  if (i === secili) return;
  dugmeler[secili]?.removeAttribute('aria-current');
  dugmeler[secili = i].setAttribute('aria-current', 'true');
  const b = dugmeler[i], m = $('menu');
  const sol = b.offsetLeft - (m.clientWidth - b.offsetWidth) / 2;
  m.scrollTo({ left: sol, behavior: azHareket || Math.abs(sol - m.scrollLeft) > m.clientWidth ? 'auto' : 'smooth' });
}
const dugmeler = DUNYALAR.map((d, i) => {
  const b = yap('button', d.ad);
  b.type = 'button';
  b.onclick = () => {
    kilit = true;
    sec(i);
    const h = bolumler[i].firstChild;
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    // Yakındaysa kay, uzaktaysa beklemeden git
    const uzak = Math.abs(bolumler[i].getBoundingClientRect().top) > innerHeight * 1.5;
    bolumler[i].scrollIntoView({ block: 'start', behavior: azHareket || uzak ? 'auto' : 'smooth' });
  };
  return b;
});
$('menu').append(...dugmeler);
function neredeyim() {
  if (kilit) return;
  const e = $('ev'), sinir = $('menu').getBoundingClientRect().bottom + 60;
  const sonda = e.scrollTop > 0 && e.scrollTop + e.clientHeight >= e.scrollHeight - 4;
  sec(sonda ? bolumler.length - 1 : Math.max(0, bolumler.filter(b => b.getBoundingClientRect().top <= sinir).length - 1));
}
for (const olay of ['pointerdown', 'wheel', 'keydown']) $('ev').addEventListener(olay, () => { kilit = false; }, { passive: true });
$('ev').addEventListener('scroll', neredeyim, { passive: true });
neredeyim();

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
