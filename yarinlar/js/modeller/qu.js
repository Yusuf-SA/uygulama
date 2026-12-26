import * as THREE from 'three';
import { bedenKur, deri, bakisKur, damp } from '../beden.js';

// Kürek biçimli, buğulu kanat: kökte dar, ortada geniş, ucu yuvarlak; kalın ön kenar, silik damarlar
function kanat(boy, en) {
  const t = document.createElement('canvas'); t.width = 1024; t.height = 384;
  const c = t.getContext('2d'), W = 1024, H = 384, r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(17);
  const ust = u => H * (.3 - .24 * Math.sin(Math.PI * u) + .1 * u ** 3), alt = u => H * (.32 + .6 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, .85) * .99 + .02)), .75));
  c.beginPath(); c.moveTo(0, H * .3); for (let u = 0; u <= 1; u += .02) c.lineTo(u * W, ust(u)); for (let u = 1; u >= 0; u -= .02) c.lineTo(u * W, Math.max(ust(u) + 2, alt(u))); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(150,96,92,.95)'); g.addColorStop(.3, 'rgba(206,150,138,.78)'); g.addColorStop(1, 'rgba(238,200,184,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const a = i / 9; c.lineWidth = i ? 5 - i * .3 : 20; c.strokeStyle = i ? `rgba(128,70,70,${.3 - i * .015})` : 'rgba(124,72,70,.75)'; c.beginPath(); for (let u = 0; u <= 1.001; u += .02) c.lineTo(u * W, ust(u) + (alt(u) - ust(u)) * a ** 1.2 + Math.sin(u * 9 + i) * 3); c.stroke(); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,226,206,${r() * .09})`; c.beginPath(); c.ellipse(r() * W, r() * H, 30 + r() * 80, 12 + r() * 30, r() * .5, 0, 7); c.fill(); }
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4;
  const m = new THREE.PlaneGeometry(boy, en, 18, 6).translate(boy / 2, -en * .2, 0), p = m.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) / en * 3) * .03 - (p.getX(i) / boy) ** 2 * .12);
  m.computeVertexNormals();
  return new THREE.Mesh(m, new THREE.MeshPhysicalMaterial({ map: d, transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: .42, sheen: .5, sheenColor: '#ffd8c8', emissive: '#c88878', emissiveMap: d, emissiveIntensity: .16 }));
}

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .5, gozenek: 70, kabart: .7, parlak: .35, sizma: '#8a3a52', sizmaGuc: .4 }));
  const { k, nokta: n } = b, bak = bakisKur(b.gozler, kamera, { sinir: .3 });
  b.ag.position.set(0, .0, 0);
  const K = [];
  for (const [y, x] of [['L', 1], ['R', -1]]) for (const i of [1, 2]) {
    const m = kanat(i === 1 ? 1.12 : 1.16, i === 1 ? .38 : .36), e = new THREE.Group();
    m.scale.set(x, i === 1 ? 1 : 1, 1); e.add(m); n['kan' + i + y].add(e); K.push({ e, x, i });
  }
  let ac = 0, hedef = 0, faz = 0, viz = null;
  return {
    nesne: b.nesne, yaricap: 1.42, durus: [.04, -.3, 0],
    zemin: 'radial-gradient(44vmax 44vmax at 20% 30%,#c8d08a 0,#7f8f5a 26%,transparent 62%),linear-gradient(#2a3b3a,#4d5a44 50%,#3a2c46 80%,#17101f)',
    zemin2: 'radial-gradient(50vmax 60vmax at 50% 38%,#d78fb0 0,#7d4a86 32%,transparent 70%),linear-gradient(#231a3d,#4a2a5e 55%,#160e26)',
    isik: { renk: '#fbffe2', guc: 3, arka: '#e58fd0', arkaGuc: 3.2 },
    eylem: { ac: 'Kanat çırptır', kapat: 'Yavaşlat', not: 'Evreni kendi suretlerine göre düzeltmeyi kutsal görev saydılar.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { viz?.dur(.3); viz = null; if (a) { viz = ses.vizilti({ orta: 620, vurus: 31 }); viz.guc(.32, .5); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 2, sn); faz += sn * (1.6 + ac * 40);
      for (const { e, x, i } of K) { const s = Math.sin(faz + (i - 1) * 1.7); e.rotation.set(-.12, x * (.16 - ac * .1), x * ((i === 1 ? .34 : -1.02) + s * (.05 + ac * .34))); }
      b.ag.position.y = Math.sin(t * 1.1) * .035 + Math.sin(t * 2.3) * .012; b.ag.rotation.x = Math.sin(t * .7) * .03 + ac * .1;
      for (let i = 0; i < 8; i++) k['ku' + i].rotation.set(Math.sin(t * .9 - i * .5) * .045 * (1 + ac * .5) + ac * .06, 0, Math.sin(t * .7 - i * .55) * .05);
      k.boyun.rotation.x = Math.sin(t * .6) * .05; k.bas.rotation.set(Math.sin(t * .5) * .08, Math.sin(t * .43) * .2, Math.sin(t * .37) * .1);
      bak(sn);
      return true;
    },
  };
}
