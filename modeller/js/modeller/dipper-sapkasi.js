import * as THREE from 'three';
import { cizimDoku, purus } from '../parca.js';

const TAU = Math.PI * 2;
// Kubbe: aci öne göre (0 = ön), y 0..1. Ön panel dik ve yüksek, arka yumuşak iner.
const KESIT = new THREE.CatmullRomCurve3([[1, 0], [1.0, .2], [.965, .45], [.84, .72], [.58, .92], [.28, 1.0], [0, 1.02]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
const _k = new THREE.Vector3();
function kubbe(aci, t, buyut = 0, hedef = new THREE.Vector3()) {
  KESIT.getPoint(t, _k);
  const on = Math.max(0, Math.cos(aci)), r = _k.x + buyut * (1 - t * .6), dik = 1 + .1 * on ** 2 * Math.sin(Math.PI * Math.min(1, _k.y * .95));
  return hedef.set(Math.sin(aci) * r * .86 * dik, _k.y * .92 + buyut * t + .07 * on * _k.y, Math.cos(aci) * r * dik);
}
function panel(a0, a1, n, buyut = 0) {
  const g = new THREE.PlaneGeometry(1, 1, n, 28), p = g.attributes.position, u = g.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { kubbe(a0 + (a1 - a0) * u.getX(i), u.getY(i), buyut, v); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  return g;
}

export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), sapka = new THREE.Group();
  nesne.add(ic); ic.add(sapka);
  sapka.position.set(0, -.42, -.24);
  const ekle = (g, m) => { const o = new THREE.Mesh(g, m); sapka.add(o); return o; };
  const dokuma = purus(128, 32, 3); dokuma.repeat.set(5, 5);
  const kumas = (color, ek) => new THREE.MeshStandardMaterial({ color, roughness: 0.86, bumpMap: dokuma, bumpScale: 0.7, side: THREE.DoubleSide, ...ek });
  const MAVI = '#2b73b8', mavi = kumas(MAVI);

  // Ön panel: beyaz kumaş, üstünde mavi çam
  const YON = 1.12;
  const cam = cizimDoku(1024, 1024, (c, w, h) => {
    c.fillStyle = '#f3f2ec'; c.fillRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = MAVI; c.lineJoin = 'round'; c.lineWidth = 14;
    const x = w / 2, p = [[0, 300], [92, 440], [52, 440], [134, 565], [78, 565], [172, 705], [34, 705], [34, 790]];
    c.beginPath(); c.moveTo(x, 300);
    for (const [a, b] of p) c.lineTo(x + a, b);
    for (const [a, b] of p.slice().reverse()) c.lineTo(x - a, b);
    c.closePath(); c.fill(); c.stroke();
  });
  ekle(panel(-YON, YON, 48), kumas('#fff', { map: cam }));
  // Arka: mavi; ayar kayışının üstünde kemer biçimli boşluk
  const delik = cizimDoku(1024, 512, (c, w, h) => {
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#000'; c.beginPath(); c.ellipse(w / 2, h * .9, w * .105, h * .3, 0, 0, TAU); c.fill();
    c.fillStyle = '#fff'; c.fillRect(0, h * .9, w, h);
  }, false);
  ekle(panel(YON, TAU - YON, 90), kumas(MAVI, { alphaMap: delik, alphaTest: 0.5 }));
  // Dikişler, tepe düğmesi, iç bant
  const dikis = kumas('#1d5890');
  for (const a of [YON, TAU - YON, 2.1, TAU - 2.1]) ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => kubbe(a, i / 23, .006))), 50, .012, 6), dikis);
  const dugme = ekle(new THREE.SphereGeometry(.075, 24, 12).scale(1, .5, 1), mavi); dugme.position.copy(kubbe(0, 1)).setY(kubbe(0, 1).y + .012);
  ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => kubbe(i / 60 * TAU, 0, .004)), true), 120, .018, 8, true), dikis);
  const bant = panel(0, TAU, 80, -.025), bp = bant.attributes.position; for (let i = 0; i < bp.count; i++) if (bp.getY(i) > .16) bp.setY(i, .16);
  const govdeIc = new THREE.CylinderGeometry(.98, .98, .17, 80, 1, true).scale(.86, 1, 1).translate(0, .085, 0); bant.dispose();
  ekle(govdeIc, kumas('#e9e6da'));

  // Siperlik: kutu ağı (u: yan, v: dışa) eğri yüzeye taşınır
  const sg = new THREE.BoxGeometry(1, 1, 1, 56, 1, 18), sp = sg.attributes.position, v = new THREE.Vector3(), AC = 1.2;
  const siper = (u, d, y, h) => {
    const a = u * AC, r = 1 - Math.abs(u) ** 3.2, uz = .84 * Math.max(0, r) ** .62 * d;
    kubbe(a, 0, 0, h);
    h.x += Math.sin(a * .45) * uz * .5; h.z += uz;
    h.y = .02 - .19 * u * u - .16 * d * r * (1 - .1 * u * u) + .1 * (1 - d) * u * u + y * .034;
    return h;
  };
  for (let i = 0; i < sp.count; i++) { siper(sp.getX(i) * 2, sp.getZ(i) + .5, sp.getY(i), v); sp.setXYZ(i, v.x, v.y, v.z); }
  sg.computeVertexNormals();
  ekle(sg, mavi);
  for (const d of [.4, .58, .76, .93]) ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => siper((i / 39 * 2 - 1) * .93, d, .56, new THREE.Vector3()))), 80, .0055, 5), dikis);

  let t = -1, ezik = 0;
  const SURE = 1.25;
  return {
    nesne, yaricap: 1.2, durus: [0.2, -0.5, 0.03],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#b98149 0%,#754a2b 48%,#331f14 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 40%,#d2954f 0%,#8b5630 48%,#46291a 100%)',
    eylem: azHareket ? undefined : {
      ac: 'Havaya at', kapat: 'Düşüyor…', not: 'Dipper onu Gizem Kulübesi’nin hediyelik dükkânından seçti.',
      degistir(d) { if (d && t < 0) t = 0; },
    },
    sesVer(d) { if (d) { ses.onYukle('pat'); ses.cal('savrulma', { guc: 0.6, hiz: 1.2 }); } },
    guncelle(sn, gecen) {
      ezik *= Math.exp(-5 * sn);
      if (t < 0 && ezik < .003) { ic.scale.setScalar(1); return false; }
      if (t >= 0) {
        t += sn / SURE;
        if (t >= 1) { t = -1; ezik = 1; ses.cal('pat', { guc: 0.7, hiz: 0.7 }); eylemKapat(); ic.position.y = 0; ic.rotation.set(0, 0, 0); }
        else { ic.position.y = 4 * .7 * t * (1 - t); ic.rotation.set(TAU * -t * 2, 0, .35 * Math.sin(Math.PI * t)); }
      }
      const e = ezik * .2 * Math.cos(ezik * 11);
      ic.scale.set(1 + e * .5, 1 - e, 1 + e * .5);
      return true;
    },
  };
}
