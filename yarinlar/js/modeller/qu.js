import * as THREE from 'three';
import { bedenKur, deri, bakisKur, damp } from '../beden.js';

// Yusufçuk kanadı: hücreli damar ağı, açıya göre renk değiştiren zar
function kanat(boy, en) {
  const t = document.createElement('canvas'); t.width = 1024; t.height = 320;
  const c = t.getContext('2d'), W = 1024, H = 320, r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(17);
  const ust = u => H * (.5 - .42 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .94 + .06)), .55)), alt = u => H * (.5 + .45 * Math.pow(Math.sin(Math.PI * Math.pow(u, .8) * .96 + .04), .7));
  const yol = () => { c.beginPath(); c.moveTo(0, H * .5); for (let u = 0; u <= 1; u += .02) c.lineTo(u * W, ust(u)); for (let u = 1; u >= 0; u -= .02) c.lineTo(u * W, alt(u)); c.closePath(); };
  yol(); c.save(); c.clip();
  c.fillStyle = 'rgba(190,225,215,.2)'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(48,30,52,.9)';
  const L = 9, y = (i, u) => { const a = i / L; return ust(u) + (alt(u) - ust(u)) * Math.pow(a, 1.25); };
  for (let i = 0; i <= L; i++) { c.lineWidth = i < 2 ? 7 : 3.4 - i * .15; c.beginPath(); for (let u = 0; u <= 1.001; u += .02) c.lineTo(u * W, y(i, u)); c.stroke(); }
  c.lineWidth = 1.7; for (let i = 0; i < L; i++) for (let u = .04 + r() * .03; u < 1; u += .018 + r() * .02) { c.beginPath(); c.moveTo(u * W, y(i, u)); c.lineTo((u + (r() - .5) * .012) * W, y(i + 1, u)); c.stroke(); }
  c.fillStyle = 'rgba(110,40,60,.9)'; c.beginPath(); c.ellipse(W * .86, y(.6, .86), 34, 9, .1, 0, 7); c.fill();
  c.restore(); yol(); c.lineWidth = 5; c.stroke();
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4;
  const g = new THREE.PlaneGeometry(boy, en, 14, 4).translate(boy / 2, 0, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) / en * 9) * .008 + (p.getX(i) / boy) ** 2 * .05);
  g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: d, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: .18, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 520], envMapIntensity: 1.5 }));
}

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .42, gozenek: 70, kabart: .6, parlak: .7, sizma: '#8a3a52', sizmaGuc: .4 }));
  const { k, nokta: n } = b, bak = bakisKur(b.gozler, kamera, { sinir: .3 });
  b.ag.position.set(0, .12, -.05);
  const K = [];
  for (const [y, x] of [['L', 1], ['R', -1]]) for (const i of [1, 2]) {
    const m = kanat(i === 1 ? 1.32 : 1.12, i === 1 ? .34 : .38), e = new THREE.Group();
    m.scale.x = x; e.add(m); n['kan' + i + y].add(e); K.push({ e, x, i });
  }
  let ac = 0, hedef = 0, faz = 0, viz = null;
  return {
    nesne: b.nesne, yaricap: 1.45, durus: [.08, -.55, 0],
    zemin: 'radial-gradient(44vmax 44vmax at 20% 30%,#c8d08a 0,#7f8f5a 26%,transparent 62%),linear-gradient(#2a3b3a,#4d5a44 50%,#3a2c46 80%,#17101f)',
    zemin2: 'radial-gradient(50vmax 60vmax at 50% 38%,#d78fb0 0,#7d4a86 32%,transparent 70%),linear-gradient(#231a3d,#4a2a5e 55%,#160e26)',
    isik: { renk: '#fbffe2', guc: 3, arka: '#e58fd0', arkaGuc: 3.2 },
    eylem: { ac: 'Kanat çırptır', kapat: 'Yavaşlat', not: 'Evreni kendi suretlerine göre düzeltmeyi kutsal görev saydılar.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { viz?.dur(.3); viz = null; if (a) { viz = ses.vizilti({ orta: 620, vurus: 31 }); viz.guc(.32, .5); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 2, sn); faz += sn * (3 + ac * 44);
      for (const { e, x, i } of K) { const s = Math.sin(faz + (i - 1) * 1.7); e.rotation.set(-.35 + (i - 1) * .1, x * (.32 + (i - 1) * .14 - ac * .2), x * ((i === 1 ? .42 : -.12) + s * (.09 + ac * .42))); }
      b.ag.position.y = .12 + Math.sin(t * 1.1) * .035 + Math.sin(t * 2.3) * .012; b.ag.rotation.x = Math.sin(t * .7) * .03 + ac * .1;
      for (let i = 0; i < 8; i++) k['ku' + i].rotation.set(Math.sin(t * .9 - i * .5) * .055 * (1 + ac * .5) + ac * .1, 0, Math.sin(t * .7 - i * .55) * .05);
      for (const [y, x] of [['L', 1], ['R', -1]]) for (const [h, f] of [['a', 0], ['b', 1.6]]) {
        const s = Math.sin(t * .8 + f + x * .6);
        k[h + '1' + y].rotation.set(s * .1 - ac * .25, x * ac * .1, x * (s * .06 + ac * .2)); k[h + '2' + y].rotation.set(Math.sin(t * .8 + f + 1) * .16 - ac * .3, 0, 0); k[h + '3' + y].rotation.set(Math.sin(t * 1.3 + f) * .25, 0, x * Math.sin(t * 1.1 + f) * .15);
      }
      k.boyun.rotation.x = Math.sin(t * .6) * .05; k.bas.rotation.set(Math.sin(t * .5) * .08, Math.sin(t * .43) * .28, Math.sin(t * .37) * .16);
      bak(sn);
      return true;
    },
  };
}
