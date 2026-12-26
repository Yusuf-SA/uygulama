import * as THREE from 'three';
import { ekleyici, purus, acKapa } from '../parca.js';

const TAU = Math.PI * 2;
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const puruz = purus(256, 10, 5); puruz.repeat.set(3, 2);
  const m = (color, roughness = .6, ek) => new THREE.MeshPhysicalMaterial({ color, roughness, ...ek });
  const ekmek = m('#d98a3a', .42, { clearcoat: .35, clearcoatRoughness: .35 }), icEkmek = m('#f3d9a4', .9, { bumpMap: puruz, bumpScale: 1.5 }), et = m('#5a2f1a', .75, { bumpMap: puruz, bumpScale: 7 }), peynir = m('#ffc02e', .35, { clearcoat: .3 }), marul = m('#67b23c', .5, { side: THREE.DoubleSide }), domates = m('#d8301f', .25, { clearcoat: .7 }), domIc = m('#ef6a4a', .3, { clearcoat: .6 }), tursu = m('#8fae35', .3, { clearcoat: .6 }), sogan = m('#efe3f1', .25, { transparent: true, opacity: .9, clearcoat: .6 }), susam = m('#f7e7bd', .5), ketcap = m('#c3191a', .15, { clearcoat: 1 });
  const lathe = (n, k = 80) => new THREE.LatheGeometry(new THREE.SplineCurve(n.map(p => new THREE.Vector2(...p))).getPoints(40), k);
  const kat = []; // [grup, kapalı y, açık y]
  const yeni = (y, Y) => { const g = new THREE.Group(); ic.add(g); kat.push([g, y, Y]); return g; };
  const altE = yeni(-.72, -1.12); ekle(lathe([[0, -.13], [.6, -.13], [.86, -.09], [.93, .02], [.9, .11]]), ekmek, 0, 0, 0, altE); ekle(new THREE.CircleGeometry(.9, 72).rotateX(-Math.PI / 2), icEkmek, 0, .11, 0, altE);
  const etG = yeni(-.47, -.72); const eg = lathe([[0, -.12], [.7, -.125], [.92, -.08], [.97, 0], [.92, .08], [.7, .125], [0, .12]], 90), ep = eg.attributes.position; for (let i = 0; i < ep.count; i++) { const a = Math.atan2(ep.getX(i), ep.getZ(i)), k = 1 + .022 * Math.sin(a * 7 + 1) + .014 * Math.sin(a * 17); ep.setX(i, ep.getX(i) * k); ep.setZ(i, ep.getZ(i) * k); } eg.computeVertexNormals(); ekle(eg, et, 0, 0, 0, etG);
  // Peynir: köşeleri sarkan kare
  const pe = yeni(-.33, -.4), pg = new THREE.BoxGeometry(1.42, .035, 1.42, 28, 1, 28), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const r = Math.hypot(pp.getX(i), pp.getZ(i)); pp.setY(i, pp.getY(i) - 1.5 * Math.max(0, r - .8) ** 1.7); } pg.computeVertexNormals(); ekle(pg, peynir, 0, 0, 0, pe).rotation.y = .5;
  // Marul: kıvırcık kenar
  const ma = yeni(-.25, -.12), mg = new THREE.RingGeometry(.02, 1.02, 200, 14).rotateX(-Math.PI / 2), mp = mg.attributes.position; for (let i = 0; i < mp.count; i++) { const x = mp.getX(i), z = mp.getZ(i), r = Math.hypot(x, z), a = Math.atan2(x, z), k = Math.max(0, r - .62) / .4; mp.setY(i, .1 * k * Math.sin(a * 17 + r * 5) + .05 * k * Math.sin(a * 29) - .1 * k * k); const s = 1 + .05 * k * Math.sin(a * 11); mp.setX(i, x * s); mp.setZ(i, z * s); } mg.computeVertexNormals(); ekle(mg, marul, 0, 0, 0, ma);
  const dilim = (g, x, z, r) => { ekle(new THREE.CylinderGeometry(r, r, .075, 44), domates, x, 0, z, g); for (const y of [-1, 1]) { ekle(new THREE.CircleGeometry(r * .88, 40).rotateX(-y * Math.PI / 2), domIc, x, y * .0385, z, g); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ekle(new THREE.CircleGeometry(r * .19, 18).scale(1, 1.5, 1).rotateZ(-a).rotateX(-y * Math.PI / 2), domates, x + Math.sin(a) * r * .5, y * .04, z + Math.cos(a) * r * .5, g); } } };
  const dom = yeni(-.16, .16); dilim(dom, -.4, .22, .42); dilim(dom, .42, .25, .42); dilim(dom, 0, -.46, .42);
  const so = yeni(-.09, .42); for (const [x, z, r] of [[-.32, .3, .4], [.36, .12, .42], [-.1, -.38, .4]]) for (const k of [1, .72, .45]) ekle(new THREE.TorusGeometry(r * k, .03, 8, 48).rotateX(Math.PI / 2).scale(1, .8, 1), sogan, x, 0, z, so);
  const tu = yeni(-.035, .66); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3, r = i ? .5 : .5; ekle(new THREE.CylinderGeometry(.21, .21, .045, 36), tursu, Math.sin(a) * r, 0, Math.cos(a) * r, tu); ekle(new THREE.TorusGeometry(.2, .022, 8, 36).rotateX(Math.PI / 2), marul, Math.sin(a) * r, .008, Math.cos(a) * r, tu); }
  ekle(lathe([[0, .04], [.3, .045], [.5, .03], [.55, 0], [.5, -.02], [0, -.02]], 50), ketcap, 0, .02, 0, tu);
  const ust = yeni(-.1, .95); ekle(lathe([[.88, -.02], [.95, .06], [.94, .2], [.82, .42], [.55, .6], [.25, .67], [0, .68]].reverse()), ekmek, 0, 0, 0, ust); ekle(new THREE.CircleGeometry(.89, 72).rotateX(Math.PI / 2), icEkmek, 0, -.018, 0, ust);
  const N = 90, sg = new THREE.SphereGeometry(.03, 12, 8).scale(.7, .5, 1.25), su = new THREE.InstancedMesh(sg, susam, N), M = new THREE.Object3D(), profil = r => .68 - .5 * r ** 2.6 - .05 * r; for (let i = 0; i < N; i++) { const r = Math.sqrt((i + .5) / N) * .84, a = i * 2.39996 + Math.random() * .3, y = profil(r); M.position.set(Math.sin(a) * r, y - .005, Math.cos(a) * r); M.lookAt(Math.sin(a) * r * 2.2, y + .9, Math.cos(a) * r * 2.2); M.rotateX(Math.PI / 2); M.rotateY(i * 1.7); M.updateMatrix(); su.setMatrixAt(i, M.matrix); } ust.add(su);

  const model = { nesne, yaricap: 1.12, durus: [0.2, -0.4, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#4aa6c0 0%,#216680 48%,#0b2c3d 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#d6a13c 0%,#875318 48%,#301b0a 100%)' };
  const a = acKapa({ azHareket, hiz: 4, uygula(p, z) { kat.forEach(([g, y, Y], i) => { g.position.y = y + .1 + (Y - y) * p + .02 * p * Math.sin(z * 2 + i * .7); g.rotation.y = p * .12 * Math.sin(z * .9 + i * .8); }); model.yaricap = 1.12 + .55 * p; } });
  model.eylem = { ac: 'Katlarını ayır', kapat: 'Birleştir', not: 'Gizli tarif hâlâ gizli. Plankton boşuna bakmasın.', degistir: a.degistir };
  model.sesVer = d => { ses.cal('ciyak', { guc: .5, hiz: d ? 1 : .8 }); if (d) ses.cal('yay', { guc: .3, gecikme: .1 }); else ses.cal('lokma', { guc: .7, gecikme: .35 }); };
  model.guncelle = a.guncelle;
  return model;
}
