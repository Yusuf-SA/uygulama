import * as THREE from 'three';
import { purus } from '../parca.js';

const TAU = Math.PI * 2, SU = .38; // su yüzeyinin yüksekliği
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  nesne.add(ic);
  const ekle = (g, m, x = 0, y = 0, z = 0, ust = ic) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); ust.add(o); return o; };
  // Cam fanus: küre, altı düz, ağzı dışa kıvrık
  const p = [];
  p.push([0, -.86], [.5, -.86]);
  for (let i = 0; i <= 30; i++) { const a = -1.02 + i / 30 * 1.93; p.push([Math.cos(a), Math.sin(a)]); }
  p.push([.6, .84], [.63, .88], [.69, .91]);
  const camMal = (side, opacity) => new THREE.MeshPhysicalMaterial({ color: '#dff4fa', roughness: .03, metalness: 0, transparent: true, opacity, side, depthWrite: false, clearcoat: 1, clearcoatRoughness: .02 });
  const fanus = new THREE.LatheGeometry(p.map(a => new THREE.Vector2(...a)), 96);
  ekle(fanus, camMal(THREE.BackSide, .09)).renderOrder = 1; ekle(fanus, camMal(THREE.FrontSide, .06)).renderOrder = 6;
  const agiz = ekle(new THREE.TorusGeometry(.69, .022, 12, 90).rotateX(Math.PI / 2), camMal(THREE.FrontSide, .5), 0, .91, 0); agiz.renderOrder = 7;
  // Su
  const sp = [[0, -.83], [.52, -.83]];
  for (let i = 0; i <= 24; i++) { const a = -.98 + i / 24 * (.98 + Math.asin(SU / .97)); sp.push([Math.cos(a) * .97, Math.sin(a) * .97]); }
  const su = ekle(new THREE.LatheGeometry(sp.map(a => new THREE.Vector2(...a)), 80), new THREE.MeshStandardMaterial({ color: '#2aa5da', transparent: true, opacity: .1, depthWrite: false, roughness: .2 })); su.renderOrder = 4;
  const dalga = purus(128, 5, 3), yuzey = ekle(new THREE.CircleGeometry(Math.sqrt(.97 ** 2 - SU ** 2), 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#a8e4f6', transparent: true, opacity: .42, roughness: .06, metalness: .1, bumpMap: dalga, bumpScale: 5, side: THREE.DoubleSide, depthWrite: false }), 0, SU, 0); yuzey.renderOrder = 5;

  // Çakıllar: rengarenk
  const M = new THREE.Object3D(), N = 420, cakil = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.052, 1), new THREE.MeshStandardMaterial({ roughness: .55 }), N), renk = new THREE.Color();
  const R = ['#f2c14e', '#ef8a5b', '#5fb7c9', '#f4ecd8', '#8e7cc3', '#7fc08a'];
  for (let i = 0; i < N; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + .5) / N) * .66, kat = Math.random();
    M.position.set(Math.cos(a) * r, -.82 + kat * .1 + r * r * .07, Math.sin(a) * r); M.rotation.set(i, i * 2, i * 3); M.scale.set(.8 + Math.random() * .6, .6 + Math.random() * .4, .8 + Math.random() * .6); M.updateMatrix();
    cakil.setMatrixAt(i, M.matrix); cakil.setColorAt(i, renk.set(R[Math.floor(Math.random() * R.length)]));
  }
  ic.add(cakil);
  const TABAN = -.7;
  // Yosun: salınan şeritler
  const yosunlar = [], yesil = new THREE.MeshStandardMaterial({ color: '#3f9e52', roughness: .55, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const b = .55 + (i * .37 % .4), g = new THREE.PlaneGeometry(.07, b, 1, 12).translate(0, b / 2, 0), q = g.attributes.position;
    for (let j = 0; j < q.count; j++) q.setX(j, q.getX(j) * (1 - (q.getY(j) / b) ** 2 * .95));
    const o = ekle(g, yesil, -.36 + Math.cos(i * 2.2) * .13, TABAN - .02, -.34 + Math.sin(i * 2.2) * .1); o.rotation.y = i; o.userData.ilk = q.array.slice(); yosunlar.push(o);
  }

  // Darwin: kendi +z yönüne bakar
  const balik = new THREE.Group(), govde = new THREE.Group(); balik.add(govde); ic.add(balik);
  const turuncu = new THREE.MeshPhysicalMaterial({ color: '#ff7310', emissive: '#7a2600', emissiveIntensity: .35, roughness: .42, clearcoat: .4, side: THREE.DoubleSide }), beyaz = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: .15, clearcoat: 1 }), siyah = new THREE.MeshPhysicalMaterial({ color: '#131313', roughness: .1, clearcoat: 1 });
  const top = (r, m, x, y, z, sx, sy, sz, ust = govde) => ekle(new THREE.SphereGeometry(r, 36, 24).scale(sx, sy, sz), m, x, y, z, ust);
  top(.24, turuncu, 0, 0, 0, .86, .98, 1.1);
  const yuzgec = (n, kalin = .02) => new THREE.ExtrudeGeometry(new THREE.Shape(new THREE.SplineCurve([...n, n[0]].map(a => new THREE.Vector2(...a))).getPoints(50)), { depth: kalin, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 }).translate(0, 0, -kalin / 2);
  const kuyruk = new THREE.Group(); kuyruk.position.z = -.22; govde.add(kuyruk);
  ekle(yuzgec([[0, .03], [.1, .1], [.25, .2], [.27, .08], [.21, 0], [.27, -.08], [.25, -.2], [.1, -.1], [0, -.03]]).rotateY(Math.PI / 2), turuncu, 0, 0, 0, kuyruk);
  ekle(yuzgec([[-.1, 0], [-.05, .1], [.05, .13], [.13, .07], [.12, 0]]).rotateY(Math.PI / 2), turuncu, 0, .2, -.02, govde);
  const kanat = [-1, 1].map(x => { const k = new THREE.Group(); k.position.set(x * .19, -.03, .02); ekle(yuzgec([[0, .04], [.1, .08], [.2, .03], [.17, -.05], [.06, -.06]], .014).scale(x, 1, 1), turuncu, 0, 0, 0, k); govde.add(k); k.userData = { x }; return k; });
  for (const x of [-1, 1]) { top(.088, beyaz, x * .083, .07, .2, 1, 1.12, .7); top(.036, siyah, x * .072, .07, .255, 1, 1.15, .5); }
  ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.08, -.045, .253], [-.04, -.082, .258], [0, -.093, .26], [.04, -.082, .258], [.08, -.045, .253]].map(a => new THREE.Vector3(...a))), 20, .008, 6), siyah, 0, 0, 0, govde);
  // Bacaklar ve yeşil spor ayakkabılar
  const ayakkabi = new THREE.MeshPhysicalMaterial({ color: '#4caf3f', roughness: .4, clearcoat: .3 }), bacak = [-1, 1].map(x => {
    const k = new THREE.Group(); k.position.set(x * .1, -.17, 0); balik.add(k);
    ekle(new THREE.CapsuleGeometry(.026, .19, 6, 14), turuncu, 0, -.11, 0, k);
    ekle(new THREE.TorusGeometry(.03, .014, 8, 20).rotateX(Math.PI / 2), beyaz, 0, -.2, 0, k);
    ekle(new THREE.SphereGeometry(.068, 26, 16).scale(1.05, .8, 1.7), ayakkabi, 0, -.242, .035, k);
    ekle(new THREE.SphereGeometry(.068, 26, 16).scale(1.1, .25, 1.78), beyaz, 0, -.284, .035, k);
    ekle(new THREE.SphereGeometry(.034, 16, 12).scale(1.4, .85, .8), beyaz, 0, -.25, .13, k);
    return k;
  });
  // Kabarcıklar
  const B = 16, kabar = Array.from({ length: B }, (_, i) => { const o = ekle(new THREE.SphereGeometry(.014 + (i * .37 % 1) * .02, 14, 10), camMal(THREE.FrontSide, .5)); o.renderOrder = 3; return o; });

  let acik = false, yuru = 0, faz = 0, adim = 0, kb = 0, yon = 0;
  const yer = new THREE.Vector3(), v = new THREE.Vector3();
  function uygula(z, sn) {
    // Yüzerken geniş bir halka çizer; ayaklanınca dipte yürür
    faz += sn * (.75 - .1 * yuru);
    const r = .4, x = Math.cos(faz) * r, zz = Math.sin(faz) * r * .85, dip = TABAN + .5;
    v.set(x, THREE.MathUtils.lerp(-.12 + .16 * Math.sin(faz * 1.7), dip, yuru), zz);
    yer.copy(v);
    adim += sn * 9 * yuru;
    balik.position.copy(yer); balik.position.y += Math.abs(Math.sin(adim)) * .03 * yuru;
    yon = Math.atan2(-Math.sin(faz) * r, Math.cos(faz) * r * .85); balik.rotation.y = yon;
    const s = Math.sin(z * 8);
    govde.rotation.set(-.13 * Math.cos(faz * 1.7) * (1 - yuru), .1 * s * (1 - yuru), .08 * Math.sin(adim) * yuru);
    kuyruk.rotation.y = .5 * s * (1 - .5 * yuru);
    for (const k of kanat) k.rotation.set(0, k.userData.x * (.5 + .25 * Math.sin(z * 7)), -k.userData.x * (.25 + .5 * yuru * Math.sin(adim)));
    bacak.forEach((k, i) => { k.scale.setScalar(Math.max(.001, yuru)); k.visible = yuru > .02; k.rotation.x = .6 * Math.sin(adim + i * Math.PI) * yuru; });
    yosunlar.forEach((o, i) => { const q = o.geometry.attributes.position, l = o.userData.ilk; for (let j = 0; j < q.count; j++) { const h = l[j * 3 + 1]; q.setX(j, l[j * 3] + h * h * .28 * Math.sin(z * 1.3 + i + h * 3)); q.setZ(j, h * h * .16 * Math.cos(z * 1.1 + i * 2)); } q.needsUpdate = true; });
    dalga.offset.set(z * .02, z * .015);
    kabar.forEach((o, i) => { const t = (z * (.22 + (i % 5) * .025) + i * .618) % 1, y = TABAN + t * (SU - TABAN), g = Math.sqrt(Math.max(0, .9 - y * y)); o.position.set(Math.min(g, .5) * Math.cos(i * 2.4) * .8 + .02 * Math.sin(z * 5 + i), y, Math.min(g, .5) * Math.sin(i * 2.4) * .8); o.visible = i < 6 || kb > .05; });
  }
  uygula(1.2, 1.2);
  return {
    nesne, yaricap: 1.1, durus: [0.16, 0.2, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#d9a35c 0%,#925a34 48%,#45281b 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#93bd68 0%,#437f45 48%,#25512f 100%)',
    eylem: {
      ac: 'Ayaklansın', kapat: 'Yüzsün', not: 'Darwin bir süs balığıydı. Sonra bacakları çıktı ve ailenin üyesi oldu.',
      degistir(d) { acik = d; kb = 1; if (azHareket) { yuru = +d; uygula(1.2, 0); } },
    },
    sesVer(d) { ses.cal('kabarcik', { guc: .8, hiz: d ? 1 : .8 }); ses.cal('pat', { guc: .6, hiz: d ? 1.2 : .8, gecikme: .25 }); if (d) ses.cal('pat', { guc: .6, hiz: 1.5, gecikme: .4 }); },
    guncelle(sn, z) {
      if (azHareket) return false;
      yuru = THREE.MathUtils.damp(yuru, +acik, 3.5, sn); kb *= Math.exp(-.7 * sn);
      uygula(z, sn);
      return true;
    },
  };
}
