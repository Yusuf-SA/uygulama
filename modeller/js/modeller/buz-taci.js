import * as THREE from 'three';
import { ekleyici, purus, kivilcimlar, yumus, acKapa } from '../parca.js';

const TAU = Math.PI * 2, UC = 7;
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.4; nesne.add(ic);
  const dov = purus(256, 9, 4); dov.repeat.set(4, 1);
  const altin = new THREE.MeshStandardMaterial({ color: '#edb93a', metalness: 1, roughness: .27, bumpMap: dov, bumpScale: 1.2, side: THREE.DoubleSide });
  // Sivri uçlu çember: kenar yüksekliği açıyla değişir, öndeki uç en uzun
  const ust = a => { let f = ((a / TAU * UC + .5) % 1 + 1) % 1; const i = Math.round(a / TAU * UC), k = 1 - Math.abs(f - .5) * 2; return .3 + k ** 1.25 * (i % UC === 0 ? .98 : [0, .72, .6, .66, .66, .6, .72][((i % UC) + UC) % UC]); };
  const n = 420, kab = s => { const g = new THREE.PlaneGeometry(1, 1, n, 14), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = (u.getX(i) - .5) * TAU, y = u.getY(i) * ust(a), r = .74 + s + .16 * y; p.setXYZ(i, Math.sin(a) * r, y, Math.cos(a) * r * .94); } g.computeVertexNormals(); return g; };
  ekle(kab(.022), altin); ekle(kab(-.022), altin);
  const yol = (y, r) => new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => { const a = i / 80 * TAU, R = .74 + .16 * y + r; return new THREE.Vector3(Math.sin(a) * R, y, Math.cos(a) * R * .94); }), true);
  ekle(new THREE.TubeGeometry(yol(.0, 0), 200, .045, 12, true), altin); ekle(new THREE.TubeGeometry(yol(.29, .012), 200, .024, 10, true), altin);
  const kenar = []; for (let i = 0; i < 840; i++) { const a = i / 840 * TAU, y = ust(a), r = .74 + .16 * y; kenar.push(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r * .94)); } ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kenar, true, 'catmullrom', 0), 1260, .024, 8, true), altin);
  // Kırmızı taşlar: ortadaki büyük
  const tas = new THREE.MeshPhysicalMaterial({ color: '#c8102a', roughness: .04, clearcoat: 1, flatShading: true, emissive: '#ff1030', emissiveIntensity: .12 });
  for (let i = 0; i < UC; i++) { const a = i / UC * TAU, b = i === 0 ? .135 : .078, y = i === 0 ? .3 : .16, r = .765 + .16 * y, t = new THREE.Group(); t.position.set(Math.sin(a) * r, y, Math.cos(a) * r * .94); t.rotation.y = a; ic.add(t); ekle(new THREE.IcosahedronGeometry(b, 1).scale(1, 1.18, .55), tas, 0, 0, .012, t); ekle(new THREE.TorusGeometry(b * 1.0, .02, 10, 36).scale(1, 1.18, 1), altin, 0, 0, .01, t); }

  // Buz: tabandan fışkıran altıgen kristaller
  const buz = new THREE.MeshPhysicalMaterial({ color: '#a9dcff', roughness: .08, metalness: .1, clearcoat: 1, flatShading: true, transparent: true, opacity: .82, emissive: '#2a8cff', emissiveIntensity: .18 }), N = 110;
  const kg = new THREE.CylinderGeometry(.55, 1, .8, 6).translate(0, .4, 0), kb = new THREE.ConeGeometry(.55, .25, 6).translate(0, .925, 0), bg = new THREE.BufferGeometry(), A = kg.toNonIndexed(), B = kb.toNonIndexed();
  bg.setAttribute('position', new THREE.Float32BufferAttribute([...A.attributes.position.array, ...B.attributes.position.array], 3)); bg.computeVertexNormals();
  const kris = new THREE.InstancedMesh(bg, buz, N), M = new THREE.Object3D(), kd = Array.from({ length: N }, (_, i) => { const a = i * 2.39996, k = Math.random(), dis = i % 3; return { a, r: dis ? .86 + k * .26 : .5 + k * .2, h: (dis ? .22 + .5 * k ** 2 : .3 + .35 * k), e: dis ? .12 + k * .5 : -.12, g: .035 + .05 * Math.random(), s: Math.random() * .55 }; }); kris.frustumCulled = false; ic.add(kris);
  const kar = kivilcimlar({ sayi: 150, renk: '#dff2ff', genis: 3.4, boy: 3.6, tane: 1.5 }), isik = new THREE.PointLight('#6fc4ff', 0, 0, 1.2), sahne = new THREE.Group(); isik.position.set(0, -.6, 1.5); sahne.add(kar, isik);
  const SARI = new THREE.Color('#edb93a'), DON = new THREE.Color('#d7dcc8'); let ruzgar = null;
  const a = acKapa({
    azHareket, hiz: 1.6,
    uygula(p, z) {
      kris.visible = p > .005;
      kd.forEach((k, i) => { const b = yumus(k.s, k.s + .4, p); M.position.set(Math.sin(k.a) * k.r, -.12, Math.cos(k.a) * k.r); M.rotation.set(0, k.a, 0); M.rotateX(k.e); M.scale.set(k.g * b + 1e-4, k.h * b + 1e-4, k.g * b + 1e-4); M.updateMatrix(); kris.setMatrixAt(i, M.matrix); }); kris.instanceMatrix.needsUpdate = true;
      kar.ayarla(-z * 3.2, p); isik.intensity = 7 * p; tas.emissiveIntensity = .12 + p * (.9 + .4 * Math.sin(z * 3)); altin.color.lerpColors(SARI, DON, p * .45); buz.emissiveIntensity = .18 + .1 * Math.sin(z * 2);
    },
  });
  return {
    nesne, sahne, yaricap: 1.3, durus: [0.26, -0.3, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#8a5fa8 0%,#4a2f68 48%,#1c1130 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#5f9fcc 0%,#2a5a8c 48%,#0d2444 100%)',
    eylem: { ac: 'Dondur', kapat: 'Erit', not: 'Takana buz gücü verir ama aklını da alıp götürür.', degistir: a.degistir },
    sesVer(d) { ruzgar?.dur(.6); ruzgar = null; if (d) { ses.cal('buz', { guc: .9 }); ses.cal('parilti', { guc: .35, hiz: 1.4, gecikme: .3 }); ruzgar = ses.vizilti({ orta: 520, vurus: .35 }); ruzgar.guc(.3, 1.4); } else ses.cal('buz', { guc: .5, hiz: 1.4 }); },
    guncelle: a.guncelle,
  };
}
