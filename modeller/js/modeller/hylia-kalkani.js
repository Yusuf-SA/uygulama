import * as THREE from 'three';
import { ekleyici, cizimDoku, boru, purus, hale, acKapa } from '../parca.js';

// Kalkanın yarı genişliği ve üst kenarı
const YG = y => y > -.05 ? .8 - .05 * Math.max(0, y - .5) : .8 * Math.sqrt(Math.max(0, 1 - ((-.05 - y) / 1.17) ** 2.1)), UST = x => .98 + .1 * (1 - Math.min(1, Math.abs(x) / .3)) ** 1 - .06 * Math.cos(Math.min(1, Math.abs(x) / .8) * Math.PI) + (Math.abs(x) > .62 ? (Math.abs(x) - .62) * .35 : 0);
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = .06; nesne.add(ic);
  const bomb = (x, y) => .24 * (1 - (x / .82) ** 2) + .05 * (1 - (y / 1.2) ** 2);
  const yuzey = z => { const g = new THREE.PlaneGeometry(1, 1, 60, 70), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = u.getX(i) * 2 - 1, v = u.getY(i), y0 = -1.22 + v * 2.2, x = a * Math.max(.002, YG(y0)), y = -1.22 + v * (UST(x) + 1.22); p.setXYZ(i, x, y, bomb(x, y) + z); u.setXY(i, x / 1.8 + .5, (y + 1.3) / 2.5); } g.computeVertexNormals(); return g; };
  // Ön yüz: gümüş çerçeve, lacivert alan, kırmızı kuş, altın üçgenler
  const W = 1080, H = 1500, X = x => (x / 1.8 + .5) * W, Y = y => (1 - (y + 1.3) / 2.5) * H;
  const yol = (c, k) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const y = .93 - i / 60 * 2.15; c.lineTo(X(YG(y) * k), Y(y * k)); } for (let i = 60; i >= 0; i--) { const y = .93 - i / 60 * 2.15; c.lineTo(X(-YG(y) * k), Y(y * k)); } c.closePath(); };
  const uc = (c, x, y, r) => { c.beginPath(); c.moveTo(X(x), Y(y + r)); c.lineTo(X(x + r * .87), Y(y - r * .5)); c.lineTo(X(x - r * .87), Y(y - r * .5)); c.closePath(); };
  const kus = c => {
    const cok = n => { for (const s of [-1, 1]) { c.beginPath(); n.forEach(([x, y]) => c.lineTo(X(x * s), Y(y))); c.closePath(); c.fill(); c.stroke(); } };
    cok([[.03, -.1], [.12, .04], [.3, .3], [.55, .5], [.5, .3], [.42, .22], [.5, .16], [.4, .06], [.3, .02], [.36, -.06], [.24, -.12], [.16, -.14], [.05, -.24]]); // kanatlar
    cok([[0, -.5], [.05, -.42], [.16, -.78], [.07, -.6], [0, -.95]]); cok([[.06, -.3], [.17, -.36], [.24, -.5], [.17, -.46], [.16, -.56], [.11, -.45], [.05, -.42]]); // kuyruk, pençe
    c.beginPath(); [[0, .2], [.07, .1], [.06, -.02], [.09, -.2], [.05, -.42], [0, -.5], [-.05, -.42], [-.09, -.2], [-.06, -.02], [-.07, .1]].forEach(([x, y]) => c.lineTo(X(x), Y(y))); c.closePath(); c.fill(); c.stroke();
  };
  const boya = cizimDoku(W, H, c => {
    c.fillStyle = '#c3cad3'; c.fillRect(0, 0, W, H); yol(c, .86); c.fillStyle = '#1c3a94'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#5f6875'; c.stroke(); yol(c, .8); c.lineWidth = 7; c.strokeStyle = '#8fa4d8'; c.stroke();
    c.lineJoin = 'round'; c.lineWidth = 9; c.fillStyle = '#cf2531'; c.strokeStyle = '#6e0d18'; kus(c);
    c.fillStyle = '#f7c83a'; c.strokeStyle = '#8a5a10'; c.lineWidth = 6; for (const [x, y] of [[0, .53], [-.105, .345], [.105, .345]]) { uc(c, x, y, .118); c.fill(); c.stroke(); }
    c.strokeStyle = '#7b8592'; c.lineWidth = 9; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * .2), Y(.83)); c.quadraticCurveTo(X(s * .5), Y(.9), X(s * .56), Y(.72)); c.quadraticCurveTo(X(s * .5), Y(.68), X(s * .46), Y(.75)); c.stroke(); }
  });
  const kabart = cizimDoku(W / 2, H / 2, c => { c.scale(.5, .5); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); yol(c, .86); c.fillStyle = '#444'; c.fill(); c.shadowColor = '#fff'; c.shadowBlur = 5; c.fillStyle = c.strokeStyle = '#ccc'; c.lineWidth = 4; kus(c); for (const [x, y] of [[0, .53], [-.105, .345], [.105, .345]]) { uc(c, x, y, .118); c.fill(); } }, false);
  const isikD = cizimDoku(W / 2, H / 2, c => { c.scale(.5, .5); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.shadowColor = '#ffc53a'; c.shadowBlur = 40; c.fillStyle = '#ffd95e'; for (const [x, y] of [[0, .53], [-.105, .345], [.105, .345]]) { uc(c, x, y, .118); c.fill(); } });
  const on = new THREE.MeshPhysicalMaterial({ map: boya, bumpMap: kabart, bumpScale: 5, emissiveMap: isikD, emissive: '#fff', emissiveIntensity: 0, metalness: .62, roughness: .3, clearcoat: .6 }), gumus = new THREE.MeshStandardMaterial({ color: '#cfd6de', metalness: 1, roughness: .24 }), tahta = new THREE.MeshStandardMaterial({ color: '#6a4a30', roughness: .8, bumpMap: purus(256, 6, 4), bumpScale: 2, side: THREE.BackSide }), deri = new THREE.MeshStandardMaterial({ color: '#4a2c18', roughness: .75 });
  ekle(yuzey(0), on); ekle(yuzey(-.05), tahta);
  const kenar = []; for (let i = 0; i <= 50; i++) { const x = -.785 + i / 50 * 1.57; kenar.push([x, UST(x), bomb(x, 1) - .02]); } for (let i = 1; i <= 60; i++) { const y = .98 - i / 60 * 2.2; kenar.push([YG(y), y, bomb(YG(y), y) - .02]); } for (let i = 59; i > 0; i--) { const y = .98 - i / 60 * 2.2; kenar.push([-YG(y), y, bomb(YG(y), y) - .02]); }
  ekle(boru(kenar, .045, 420, true, 12), gumus);
  for (const [x, y] of [[-.66, .82], [.66, .82], [-.7, .1], [.7, .1], [-.5, -.72], [.5, -.72], [0, -1.08], [0, .98]]) ekle(new THREE.SphereGeometry(.038, 20, 14).scale(1, 1, .6), gumus, x, y, bomb(x, y) + .015);
  for (const x of [-.3, .3]) ekle(boru([[x, .4, .12], [x, .3, -.06], [x, 0, -.13], [x, -.3, -.06], [x, -.4, .12]], .04, 40).scale(1, 1, 1), deri);

  // Gelen ışık topu kalkandan seker; çarpınca halka yayılır
  const top = hale('#7fd0ff', .4, 1), carp = hale('#fff2b0', 1.1, .8); ic.add(top, carp); carp.position.set(0, .05, .36);
  const hm = new THREE.MeshBasicMaterial({ color: '#ffe08a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), dal = ekle(new THREE.TorusGeometry(1, .02, 8, 90), hm, 0, .05, .4), isik = new THREE.PointLight('#ffd98a', 0, 0, 1.2); dal.renderOrder = 4; isik.position.set(0, .2, 1.3); ic.add(isik);
  let faz = .3, yon = 0, sek = 9;
  const a = acKapa({
    azHareket, hiz: 3,
    uygula(p, z, sn, acik) {
      if (acik && sn) { const e = faz; faz += sn / 1.5; if (e < .5 && faz >= .5) { sek = 0; ses.cal('kalkan', { guc: .45, hiz: 1.3 }); } if (faz >= 1) { faz = 0; yon += 2.4; } } sek += sn;
      const k = Math.abs(faz - .5) * 2, A = faz < .5 ? yon : yon + 2; top.position.set(Math.sin(A) * k * 1.7, .05 + Math.cos(A * 1.3) * k * 1.2, .42 + k * 3.2); top.ayarla(p * Math.min(1, (1 - k) * 5) * (azHareket ? 0 : 1));
      const c = Math.exp(-sek * 4) * p; carp.ayarla(c); isik.intensity = 9 * c + p; dal.visible = c > .02; dal.scale.setScalar(.15 + sek * 2.4); hm.opacity = c;
      on.emissiveIntensity = p * (.75 + .2 * Math.sin(z * 3)) + c; ic.position.z = -.12 * c;
    },
  });
  return {
    nesne, yaricap: 1.3, durus: [0.06, -0.42, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#b08a5a 0%,#6a4d2f 48%,#271a10 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#4a6a9c 0%,#22365c 48%,#0a1224 100%)',
    eylem: { ac: 'Savun', kapat: 'İndir', not: 'Tam zamanında kaldırırsan ışını sahibine geri yollar.', degistir: a.degistir },
    sesVer(d) { if (d) { ses.onYukle('kalkan'); ses.cal('kilic-cek', { guc: .4, hiz: .7 }); faz = .1; } },
    guncelle: a.guncelle,
  };
}
