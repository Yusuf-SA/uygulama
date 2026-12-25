import { MODELLER } from './modeller/liste.js';

// Ana ekran ve yönlendirme. Adres #model-adı ise görüntüleyici, değilse ana ekran açılır.
// 3D motoru ancak ilk model seçilince yüklenir; ana ekran anında gelir.
const $ = id => document.getElementById(id), kok = document.documentElement;
const kart = m => {
  const a = document.createElement('a'), r = document.createElement('img'), y = document.createElement('span'), b = document.createElement('b'), k = document.createElement('small');
  a.href = '#' + m.id;
  a.className = m.oyun ? 'oyun' : '';
  Object.assign(r, { src: `resim/${m.id}.webp`, alt: '', decoding: 'async', width: 360, height: m.oyun ? 200 : 400 });
  b.textContent = m.ad; k.textContent = m.kaynak;
  if (m.oyun) k.id = 'rekor';
  y.append(b, k);
  a.append(r, y);
  return a;
};
$('kartlar').append(...MODELLER.map(kart));

function rekor() {
  let r = 0;
  try { r = +localStorage.getItem('snitch-en-iyi'); } catch {}
  $('rekor').textContent = r ? `En iyi süren ${r.toFixed(1).replace('.', ',')} saniye` : '5 kez yakala, en hızlı sen ol';
}

let gorsel = null, sonKart = null;
const yukle = () => gorsel ??= import('./uygulama.js').catch(h => { gorsel = null; throw h; });
async function yonlen() {
  const m = MODELLER.find(x => x.id === location.hash.slice(1));
  kok.classList.toggle('modelde', !!m);
  $('ev').inert = !!m;
  $('goruntu').inert = !m;
  document.title = m ? m.ad : 'Model vitrini';
  if (!m) {
    rekor();
    (await gorsel)?.gizle();
    if (sonKart) document.querySelector(`#kartlar [href="#${sonKart}"]`)?.focus({ preventScroll: true });
    return;
  }
  sonKart = m.id;
  $('ad').textContent = m.ad;
  $('kaynak').textContent = m.kaynak;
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
