import * as THREE from 'three';
import { studyoKur } from './isik.js';
import { Dondurucu } from './dondur.js';
import { ses } from './ses.js';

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
const g = renderer && basla();
export const goster = m => g?.goster(m), gizle = () => g?.gizle(), isit = () => g?.isit();

function basla() {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0, 0);
  // Hata denetimi her programda ekran kartını bekletir; yalnızca geliştirirken açık
  renderer.debug.checkShaderErrors = location.hostname === 'localhost';
  const sahne = new THREE.Scene();
  sahne.environment = studyoKur(renderer);
  const kamera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const pivot = new THREE.Group();
  sahne.add(pivot);
  const el = new Dondurucu(tuval, () => kok.classList.add('dokunuldu'));

  let model = null, acik = false, sira = 0, ciz = true;

  // Gölgelendiricileri ekranı dondurmadan derle. Programlar model kapanınca silinmez, sonraki modeller de kullanır.
  const tutulan = new WeakSet();
  async function derle(...nesneler) {
    const gecici = new THREE.Group();
    gecici.add(...nesneler.filter(Boolean));
    await Promise.race([renderer.compileAsync(gecici, kamera, sahne), new Promise(r => setTimeout(r, 5000))]);
    for (const p of renderer.info.programs) if (p.type !== 'ShaderMaterial' && !tutulan.has(p)) { tutulan.add(p); p.usedTimes++; }
    gecici.clear();
  }
  // Programlar ışık sayısına göre değişir: ışıksız modele sönük bir ışık ver ki hepsi aynı programları paylaşsın
  const dolgu = new THREE.PointLight('#fff', 0);
  function isikliMi(...nesneler) {
    let isikVar = false;
    for (const n of nesneler) n?.traverse(o => { if (o.isLight) isikVar = true; });
    return isikVar;
  }
  // Modellerin çoğunda geçen malzemeleri önceden derle
  let isinma = null;
  const isit = () => isinma ??= (async () => {
    const d = new THREE.DataTexture(new Uint8Array(4), 1, 1), geo = new THREE.PlaneGeometry(), S = THREE.MeshStandardMaterial, P = THREE.MeshPhysicalMaterial;
    const m = [new S(), new P({ clearcoat: 1 }), new S({ map: d }), new S({ bumpMap: d }), new S({ map: d, emissiveMap: d }), new P({ clearcoat: 1, transparent: true }), new THREE.MeshBasicMaterial()];
    await derle(new THREE.PointLight('#fff', 0), ...m.map(x => new THREE.Mesh(geo, x)));
    m.forEach(x => x.dispose()); geo.dispose(); d.dispose();
  })();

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

  function renkleriKur() {
    const r = model.renkler;
    $('renkler').hidden = !r;
    if (!r) return;
    $('renkler').setAttribute('aria-label', r.ad);
    $('renkler').replaceChildren(...r.liste.map(({ ad, renk }, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.title = ad;
      b.setAttribute('aria-label', ad);
      b.setAttribute('aria-pressed', i === r.secili);
      b.style.setProperty('--r', renk);
      b.append(document.createElement('i'));
      b.onclick = () => {
        r.sec(i);
        [...$('renkler').children].forEach((d, j) => d.setAttribute('aria-pressed', j === i));
        kok.style.setProperty('--zemin2', model.zemin2);
        if (!acik && model.eylem && !r.acmasin) eylemVer(true, true); // rengi görmek için kılıç açılır
        ciz = true;
      };
      return b;
    }));
  }

  async function goster(kayit) {
    const benim = ++sira;
    tuval.setAttribute('aria-label', kayit.ad + ', döndürülebilir üç boyutlu model');
    $('eylem').hidden = $('renkler').hidden = true;
    kaldir();
    renderer.setAnimationLoop(kare);
    let yeni;
    try {
      const { kur } = await kayit.yukle();
      if (benim !== sira) return;
      yeni = kur({
        renderer, azHareket, ses,
        eylemKapat: () => benim === sira && acik && eylemVer(false),
      });
      await derle(yeni.nesne, yeni.sahne, isikliMi(yeni.nesne, yeni.sahne) ? null : dolgu);
      if (benim !== sira) return birak(yeni);
    } catch (hata) {
      console.error(hata);
      if (benim === sira) $('durum').textContent = 'Model yüklenemedi. Bağlantını kontrol edip sayfayı yenile.';
      return;
    }
    model = yeni;
    pivot.add(model.nesne);
    if (model.sahne) sahne.add(model.sahne);
    if (!isikliMi(model.nesne, model.sahne)) sahne.add(dolgu);
    kok.style.setProperty('--zemin', model.zemin);
    kok.style.setProperty('--zemin2', model.zemin2 || model.zemin);
    el.durusVer(model.durus);
    kok.classList.remove('dokunuldu');
    $('durum').textContent = '';
    kok.classList.remove('bekliyor');
    if (model.eylem) { $('eylem').hidden = false; $('not').textContent = model.eylem.not; eylemVer(false); }
    renkleriKur();
    kadraj();
  }

  // Ekran kartı belleğini boşalt; telefonda modeller üst üste birikmesin
  function birak(m) {
    for (const kokNesne of [m.nesne, m.sahne]) {
      kokNesne?.removeFromParent();
      kokNesne?.traverse(o => {
        o.geometry?.dispose();
        if (o.isInstancedMesh) o.dispose();
        for (const m of [o.material].flat()) {
          if (!m) continue;
          const dokular = [...Object.values(m), ...Object.values(m.uniforms || {}).map(u => u?.value)];
          for (const d of dokular) if (d?.isTexture) d.dispose();
          m.dispose();
        }
      });
    }
  }
  function kaldir() {
    ses.sustur();
    if (!model) return;
    birak(model);
    dolgu.removeFromParent();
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

  addEventListener('resize', kadraj);
  document.fonts?.ready.then(kadraj);

  let once = performance.now(), gecen = 0, hareket = 0;
  const eskiDonus = new THREE.Quaternion();
  function kare(simdi) {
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
  }
  function gizle() {
    sira++;
    kaldir();
    renderer.setAnimationLoop(null);
  }
  return { goster, gizle, isit };
}
