import * as THREE from 'three';
import { DEVIRLER, TURLER } from './turler.js';
import { studyoKur } from './isik.js';
import { Dondurucu } from './dondur.js';
import { ses } from './ses.js';
import { bedenYukle } from './beden.js';

const $ = id => document.getElementById(id);
const kok = document.documentElement, tuval = $('sahne');
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DUR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
const DON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a8 8 0 1 0 1 6M20 3v5h-5"/></svg>';
const SES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/></svg>';
const SESSIZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg>';

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch {
  $('durum').textContent = 'Bu tarayıcı 3D görüntüyü açamadı. Tarayıcını güncelleyip yeniden dene.';
}
if (renderer) basla();

function basla() {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0, 0);
  const sahne = new THREE.Scene();
  sahne.environment = studyoKur(renderer);
  sahne.environmentIntensity = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const gunes = new THREE.DirectionalLight('#fff', 3), arka = new THREE.DirectionalLight('#fff', 1.6);
  gunes.castShadow = true;
  gunes.shadow.mapSize.set(2048, 2048);
  gunes.shadow.normalBias = 0.02; gunes.shadow.bias = -0.0006; gunes.shadow.radius = 5;
  sahne.add(gunes, arka);
  // Işık, modelin boyuna göre uzaklaşır; yönü sabittir
  function isikKur({ yaricap: r, isik = {} }) {
    gunes.color.set(isik.renk || '#fff1dc'); gunes.intensity = isik.guc ?? 3;
    arka.color.set(isik.arka || '#9fc4ff'); arka.intensity = isik.arkaGuc ?? 2;
    gunes.position.set(-0.5, 0.65, 0.6).multiplyScalar(r * 3.2);
    arka.position.set(0.8, 0.45, -1);
    Object.assign(gunes.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: r, far: r * 5.5 });
    gunes.shadow.camera.updateProjectionMatrix();
  }
  const kamera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const pivot = new THREE.Group();
  sahne.add(pivot);
  const el = new Dondurucu(tuval, () => kok.classList.add('dokunuldu'));

  let model = null, acik = false, sira = 0, ciz = true;

  function kadraj() {
    const en = innerWidth, boy = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2.5));
    renderer.setSize(en, boy, false);
    kamera.aspect = en / boy;
    ciz = true;
    if (!model) return;
    // Başlık ile düğmeler arasında kalan alana sığdır
    const yatay = boy <= 520 && en > boy;
    const ust = yatay ? 0 : document.querySelector('header').getBoundingClientRect().bottom;
    const alt = yatay ? boy : document.querySelector('footer').getBoundingClientRect().top;
    const alanBoy = Math.max(alt - ust, boy * 0.35), alanEn = yatay ? en * 0.42 : en;
    const cap = Math.min(alanBoy * 0.98, alanEn * 0.94);
    const yari = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2));
    kamera.userData.kat = 1 / Math.sin(Math.atan(yari * cap / boy));
    kamera.setViewOffset(en, boy, yatay ? en * 0.06 : 0, boy / 2 - (ust + alt) / 2, en, boy);
  }

  function donDugmesi() {
    $('don').innerHTML = el.kendi ? DUR : DON;
    $('don').setAttribute('aria-label', el.kendi ? 'Dönmeyi durdur' : 'Kendi kendine döndür');
  }
  function eylemVer(durum, kullanici) {
    if (kullanici) ses.uyan();
    acik = durum;
    kok.classList.toggle('etkin', acik);
    const e = model.eylem;
    $('eylem').textContent = acik ? e.kapat : e.ac;
    $('not').setAttribute('aria-hidden', !acik);
    e.degistir(acik);
    if (kullanici) model.sesVer?.(acik);
    ciz = true;
  }

  async function goster(id) {
    const kayit = TURLER.find(m => m.id === id) || TURLER[0], benim = ++sira;
    $('ad').textContent = kayit.ad;
    $('kaynak').textContent = kayit.unvan;
    $('ipucu').textContent = kayit.bilgi;
    tuval.setAttribute('aria-label', kayit.ad + ', döndürülebilir üç boyutlu model');
    for (const b of $('liste').children) {
      b.toggleAttribute('aria-current', b.dataset.id === kayit.id);
      if (b.dataset.id === kayit.id) $('liste').scrollTo({ left: b.offsetLeft - ($('liste').clientWidth - b.offsetWidth) / 2, behavior: azHareket ? 'auto' : 'smooth' });
    }
    document.querySelectorAll('#devirler button').forEach(b => b.toggleAttribute('aria-current', b.dataset.id === kayit.id));
    $('durum').textContent = 'Canlı yükleniyor…';
    $('eylem').hidden = true;
    kaldir();
    try {
      const [{ kur }, veri] = await Promise.all([kayit.yukle(), kayit.veri ? bedenYukle(kayit.veri) : null]);
      if (benim !== sira) return;
      model = kur({ renderer, azHareket, ses, kamera, veri });
    } catch (hata) {
      console.error(hata);
      if (benim === sira) $('durum').textContent = 'Model yüklenemedi. Bağlantını kontrol edip sayfayı yenile.';
      return;
    }
    pivot.add(model.nesne);
    if (model.sahne) sahne.add(model.sahne);
    isikKur(model);
    kok.style.setProperty('--zemin', model.zemin);
    kok.style.setProperty('--zemin2', model.zemin2 || model.zemin);
    el.durusVer(model.durus);
    $('durum').textContent = '';
    if (model.eylem) { $('eylem').hidden = false; $('not').textContent = model.eylem.not; eylemVer(false); }
    kadraj();
    komsulariHazirla(kayit);
  }

  // Boş vakitte en yakındaki türlerden başlayıp hepsini arkadan indir; dokununca beklemesin
  let hazirlik = 0;
  async function komsulariHazirla(kayit) {
    const benim = ++hazirlik, s = TURLER.indexOf(kayit), n = TURLER.length;
    if (navigator.connection?.saveData) return;
    for (let i = 1; i <= n / 2; i++) for (const t of new Set([TURLER[(s + i) % n], TURLER[(s - i + n) % n]])) {
      await new Promise(o => setTimeout(o, 60));
      if (benim !== hazirlik) return;
      await Promise.all([t.yukle(), t.veri && bedenYukle(t.veri)]).catch(() => {});
    }
  }

  // Ekran kartı belleğini boşalt; telefonda modeller üst üste birikmesin
  function kaldir() {
    ses.sustur();
    if (!model) return;
    for (const kokNesne of [model.nesne, model.sahne]) {
      kokNesne?.removeFromParent();
      kokNesne?.traverse(o => {
        o.geometry?.dispose();
        for (const m of [o.material].flat()) {
          if (!m || m.userData.kalici) continue;
          const dokular = [...Object.values(m), ...Object.values(m.uniforms || {}).map(u => u?.value)];
          for (const d of dokular) if (d?.isTexture) d.dispose();
          m.dispose();
        }
      });
    }
    model = null;
    kok.classList.remove('etkin');
    $('not').textContent = '';
    ciz = true;
  }

  $('eylem').onclick = () => model?.eylem && eylemVer(!acik, true);
  $('don').onclick = () => { el.kendi = !el.kendi; el.bekle = 0; donDugmesi(); };
  $('basa').onclick = () => el.evEDon();
  function sesDugmesi() {
    $('ses').innerHTML = ses.acik ? SES : SESSIZ;
    $('ses').setAttribute('aria-label', ses.acik ? 'Sesi kapat' : 'Sesi aç');
  }
  $('ses').onclick = () => { ses.ayarla(!ses.acik); sesDugmesi(); };
  sesDugmesi();
  el.kendi = !azHareket;
  donDugmesi();

  if (TURLER.length > 1) {
    $('liste').hidden = false;
    $('liste').append(...TURLER.map(m => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.id = m.id;
      const r = new Image(); r.src = `kucuk/${m.id}.webp`; r.alt = ''; r.loading = 'lazy'; r.width = r.height = 56;
      b.append(r, m.kisa || m.ad);
      b.onclick = () => { location.hash = m.id; };
      b.onpointerdown = () => m.veri && bedenYukle(m.veri).catch(() => {});
      return b;
    }));
  }
  // Bütün türler, dönem dönem
  const katalog = $('katalog');
  $('devirler').append(...DEVIRLER.map(d => {
    const b = document.createElement('section'), h = document.createElement('h3'), l = document.createElement('div');
    h.textContent = d.ad;
    l.append(...d.turler.map(t => {
      const a = document.createElement('button'), r = new Image(), y = document.createElement('span'), u = document.createElement('small');
      a.type = 'button'; a.dataset.id = t.id; r.src = `kucuk/${t.id}.webp`; r.alt = ''; r.loading = 'lazy'; r.width = r.height = 168;
      y.textContent = t.ad; u.textContent = t.unvan; a.append(r, y, u);
      a.onclick = () => { katalog.close(); if (location.hash.slice(1) === t.id) return; location.hash = t.id; };
      a.onpointerdown = () => t.veri && bedenYukle(t.veri).catch(() => {}); // parmak değer değmez indirmeye başla
      return a;
    }));
    b.append(h, l); return b;
  }));
  $('hepsi').onclick = () => { katalog.showModal(); katalog.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }); };
  $('kapat').onclick = () => katalog.close();
  katalog.onclick = e => { if (e.target === katalog) katalog.close(); };
  addEventListener('hashchange', () => goster(location.hash.slice(1)));
  addEventListener('resize', kadraj);
  document.fonts?.ready.then(kadraj);
  goster(location.hash.slice(1));

  let once = performance.now(), gecen = 0, hareket = 0;
  const eskiDonus = new THREE.Quaternion();
  renderer.setAnimationLoop(simdi => {
    const sn = Math.min(Math.max((simdi - once) / 1000, 0), 0.05);
    once = simdi; gecen += sn;
    if (!model && !ciz) return;
    const dondu = el.guncelle(sn), aci = eskiDonus.angleTo(el.donus);
    eskiDonus.copy(el.donus);
    if (sn) hareket += (Math.max(0, aci / sn - 0.6) - hareket) * Math.min(1, sn * 12); // kendi yavaş dönüşü sayılmaz
    const oynadi = model?.guncelle?.(sn, gecen, hareket);
    if (!dondu && !oynadi && !ciz) return; // değişen yoksa çizme, pil harcama
    ciz = false;
    kok.classList.toggle('yakin', el.yakin > 1.2); // yazılar modelin önünden çekilsin
    pivot.quaternion.copy(el.donus);
    kamera.position.z = (model ? model.yaricap * kamera.userData.kat : 6) / el.yakin;
    renderer.render(sahne, kamera);
  });
}
