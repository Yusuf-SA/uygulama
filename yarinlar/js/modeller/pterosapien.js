import * as THREE from 'three';
import { bedenKur, deri, bakisKur, zar, damp } from '../beden.js';

function zarDoku() {
  const t = document.createElement('canvas'); t.width = 1024; t.height = 512;
  const c = t.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#7a3a2c'); g.addColorStop(.5, '#c2623c'); g.addColorStop(1, '#5a2434');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 512);
  const r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(5);
  const dal = (x, y, a, u, w) => { if (w < .5) return; c.lineWidth = w; c.strokeStyle = `rgba(70,16,24,${.25 + w * .08})`; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 6; i++) { a += (r() - .5) * .35; x += Math.cos(a) * u; y += Math.sin(a) * u; c.lineTo(x, y); } c.stroke(); dal(x, y, a + .35 + r() * .3, u * .85, w * .66); dal(x, y, a - .35 - r() * .3, u * .85, w * .66); };
  for (let i = 0; i < 16; i++) dal(i * 66 + r() * 30, 0, 1.4 + (r() - .5) * .5, 15, 4.5);
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,190,110,${r() * .12})`; c.beginPath(); c.ellipse(r() * 1024, 200 + r() * 300, 10 + r() * 36, 8 + r() * 20, r() * 3, 0, 7); c.fill(); }
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; return d;
}

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .6, gozenek: 80, kabart: .6, parlak: .1, sizmaGuc: .5 }));
  const { k, nokta: n } = b, bak = bakisKur(b.gozler, kamera, { sinir: .45 });
  b.ag.position.y = .2;
  const M = new THREE.MeshPhysicalMaterial({ map: zarDoku(), side: THREE.DoubleSide, roughness: .55, transparent: true, opacity: .95, envMapIntensity: .7 });
  M.map.repeat.set(1 / 5, 1); M.map.wrapS = THREE.RepeatWrapping;
  M.emissive.set('#ff7a3a'); M.emissiveMap = M.map; M.emissiveIntensity = .18; // güneş zarın içinden geçer
  const v = {}, al = ad => { const o = v[ad] ||= new THREE.Vector3(); return b.nesne.worldToLocal(n[ad].getWorldPosition(o)); };
  const kanatlar = ['L', 'R'].map(y => {
    const K = Array.from({ length: 6 }, () => Array.from({ length: 11 }, () => new THREE.Vector3())), a = new THREE.Vector3(), z = new THREE.Vector3(), i = new THREE.Vector3(0, 0, -1);
    const f = () => {
      const P = ['omuz', 'dirsekN', 'bilek', 'p1', 'p2', 'uc'].map(q => al(q + y)), ayak = al('bilekN' + y), bel = al('bel' + y);
      // her kaburga ön kenardan arka kenara iner; arka kenar uç ile ayak bileği arasında içeri çekilir
      P.forEach((p, q) => { const t = q / 5; a.lerpVectors(q ? ayak : bel, P[5], q ? (t - .2) / .8 * .999 : 0); if (q) a.lerp(p, .34 * Math.sin((t - .2) / .8 * Math.PI));
        K[q].forEach((h, j) => { const u = j / 10; h.lerpVectors(p, a, u); h.addScaledVector(i, Math.sin(u * Math.PI) * .13 * Math.min(1, p.distanceTo(a)) * (1 + vurus * .9)); }); });
      return K;
    };
    return { f, y };
  });
  let uc = 0, hedef = 0, faz = 0, vurus = 0, ses1 = null, son = 0;
  b.nesne.updateMatrixWorld(true);
  const zarlar = kanatlar.map(q => { const m = zar(q.f, M, 6); b.nesne.add(m); return m; });
  return {
    nesne: b.nesne, yaricap: 2.14, durus: [.08, -.42, .05],
    zemin: 'radial-gradient(60vmax 14vmax at 12% 56%,#fff1dcb0 0,transparent 70%),radial-gradient(50vmax 10vmax at 92% 48%,#ffe7cf90 0,transparent 70%),linear-gradient(#2c6b9c 0,#79b3c9 38%,#dcae92 58%,#7c4c5a 70%,#3a2740 88%,#281b30)',
    zemin2: 'radial-gradient(60vmax 12vmax at 78% 57%,#ffffffa8 0,transparent 70%),radial-gradient(50vmax 9vmax at 6% 50%,#ffffff88 0,transparent 70%),linear-gradient(#1d5a94 0,#5fa6cf 42%,#a9cbd3 58%,#3d6a88 70%,#1f3f5e 88%,#152c45)',
    isik: { renk: '#fff3dd', guc: 3.4, arka: '#ffd9a6', arkaGuc: 2.6 },
    eylem: { ac: 'Uçur', kapat: 'Süzül', not: 'Ömürlerinin kısa olduğunu biliyorlardı, o yüzden her günü ciddiye aldılar.', degistir: a => { hedef = a ? 1 : 0; } },
    guncelle(sn, t) {
      uc = damp(uc, hedef, 2, sn);
      faz += sn * (1.1 + uc * 5.2);
      const g = .1 + uc * .5, s = Math.sin(faz), g2 = Math.sin(faz - .7), g3 = Math.sin(faz - 1.3);
      vurus = Math.cos(faz) * uc;
      if (uc > .4 && Math.floor((faz + 1.2) / 6.2832) !== son) { son = Math.floor((faz + 1.2) / 6.2832); ses.cal('savrulma', { guc: .5, hiz: .55 }); }
      for (const [y, x] of [['L', 1], ['R', -1]]) {
        k['kol' + y].rotation.set(0, x * Math.cos(faz) * .12 * uc, x * (s * g + .04));
        k['onkol' + y].rotation.set(0, 0, x * (g2 * g * .5 - uc * .08));
        k['el' + y].rotation.set(0, x * .1 * uc * g3, x * (g3 * g * .55 - .12 * uc));
        k['par' + y].rotation.z = x * g3 * g * .3; k['par2' + y].rotation.z = x * Math.sin(faz - 1.8) * g * .35;
        k['uyluk' + y].rotation.set(.1 + Math.sin(t * .9 + x) * .08 + uc * .3, 0, x * .1); k['baldir' + y].rotation.x = .25 + Math.sin(t * .9 + x + 1) * .1; k['ayak' + y].rotation.x = .5;
      }
      b.ag.position.y = .2 - s * .09 * uc + Math.sin(t * .8) * .02;
      k.govde.rotation.x = .04 + uc * .16 + Math.cos(faz) * .04 * uc;
      k.kalca.rotation.x = .1 + g2 * .08 * uc;
      k.boyun.rotation.x = -.06 - uc * .1; k.bas.rotation.set(-.06 - uc * .08 - s * .04 * uc, Math.sin(t * .4) * .18, Math.sin(t * .3) * .05);
      // Zar noktaları gövdenin yerel uzayında hesaplanır; güncel kemik konumu gerekir
      b.nesne.updateMatrixWorld(true);
      zarlar.forEach(z => z.guncelle());
      bak(sn);
      return true;
    },
  };
}
