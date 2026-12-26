import * as THREE from 'three';
import { bedenKur, deri, bakisKur, zar, damp } from '../beden.js';

function zarDoku() { // yeşil zar, üstünde dövme gibi sarmallar
  const t = document.createElement('canvas'); t.width = 1024; t.height = 512;
  const c = t.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 512), r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(5);
  g.addColorStop(0, '#6f7a3e'); g.addColorStop(.35, '#b9bd74'); g.addColorStop(1, '#8f9650'); c.fillStyle = g; c.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${r() > .5 ? '240,236,170' : '70,80,34'},${r() * .1})`; c.beginPath(); c.ellipse(r() * 1024, r() * 512, 14 + r() * 60, 8 + r() * 26, r() * 3, 0, 7); c.fill(); }
  c.lineCap = 'round'; const sar = (x, y, R, yon, a0) => { c.lineWidth = 7; c.strokeStyle = 'rgba(48,56,26,.85)'; c.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, a = a0 + yon * u * 11, q = R * (1 - u * .92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.stroke(); const a = a0; c.beginPath(); c.moveTo(x + Math.cos(a) * R, y + Math.sin(a) * R); c.quadraticCurveTo(x + Math.cos(a) * R * 1.4 + yon * R * .9, y + Math.sin(a) * R * 1.6, x + Math.cos(a) * R + yon * R * 1.9, y + Math.sin(a) * R * 1.1); c.stroke(); };
  for (let i = 0; i < 9; i++) sar(70 + (i % 5) * 118 + (i > 4 ? 50 : 0), i > 4 ? 330 : 190, 36 + r() * 16, i % 2 ? 1 : -1, r() * 6);
  c.strokeStyle = 'rgba(60,68,32,.5)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 90, 0); c.quadraticCurveTo(i * 90 + 30, 250, i * 90 - 10, 512); c.stroke(); }
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; return d;
}

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .6, gozenek: 80, kabart: .6, parlak: .1, sizmaGuc: .5 }));
  const { k, nokta: n } = b, bak = bakisKur(b.gozler, kamera, { sinir: .45 });
    const M = new THREE.MeshPhysicalMaterial({ map: zarDoku(), side: THREE.DoubleSide, roughness: .55, transparent: true, opacity: .97, envMapIntensity: .7 });
  M.map.repeat.set(1 / 5, 1); M.map.wrapS = THREE.RepeatWrapping;
  M.emissive.set('#c8d070'); M.emissiveMap = M.map; M.emissiveIntensity = .18; // güneş zarın içinden geçer
  const v = {}, al = ad => { const o = v[ad] ||= new THREE.Vector3(); return b.nesne.worldToLocal(n[ad].getWorldPosition(o)); };
  const kanatlar = ['L', 'R'].map(y => {
    const K = Array.from({ length: 6 }, () => Array.from({ length: 11 }, () => new THREE.Vector3())), a = new THREE.Vector3(), z = new THREE.Vector3(), i = new THREE.Vector3(0, 0, -1);
    const f = () => {
      const P = ['omuz', 'dirsekN', 'bilek', 'p1', 'p2', 'uc'].map(q => al(q + y)), diz = al('bilekN' + y), bel = al('bel' + y);
      // arka kenar belden dize, oradan kanat ucuna uzanır; parmak aralarında içeri çekilir
      P.forEach((p, q) => { const u = q / 5; if (!q) a.copy(bel); else { a.lerpVectors(diz, P[5], (u - .2) / .8 * .999); a.lerp(p, .3 * Math.sin((u - .2) / .8 * Math.PI) + (q % 2 ? 0 : .05)); }
        K[q].forEach((h, j) => { const w = j / 10; h.lerpVectors(p, a, w); h.addScaledVector(i, Math.sin(w * Math.PI) * .1 * Math.min(1, p.distanceTo(a)) * (1 + vurus * .9)); }); });
      return K;
    };
    return { f, y };
  });
  let uc = 0, hedef = 0, faz = 0, vurus = 0, ses1 = null, son = 0;
  b.nesne.updateMatrixWorld(true);
  const zarlar = kanatlar.map(q => { const m = zar(q.f, M, 6); b.nesne.add(m); return m; });
  return {
    nesne: b.nesne, yaricap: 1.5, durus: [.03, -.32, 0],
    zemin: 'radial-gradient(60vmax 14vmax at 12% 56%,#fff1dcb0 0,transparent 70%),radial-gradient(50vmax 10vmax at 92% 48%,#ffe7cf90 0,transparent 70%),linear-gradient(#2c6b9c 0,#79b3c9 38%,#dcae92 58%,#7c4c5a 70%,#3a2740 88%,#281b30)',
    zemin2: 'radial-gradient(60vmax 12vmax at 78% 57%,#ffffffa8 0,transparent 70%),radial-gradient(50vmax 9vmax at 6% 50%,#ffffff88 0,transparent 70%),linear-gradient(#1d5a94 0,#5fa6cf 42%,#a9cbd3 58%,#3d6a88 70%,#1f3f5e 88%,#152c45)',
    isik: { renk: '#fff3dd', guc: 3.4, arka: '#ffd9a6', arkaGuc: 2.6 },
    eylem: { ac: 'Uçur', kapat: 'Kondur', not: 'Ömürlerinin kısa olduğunu biliyorlardı, o yüzden her günü ciddiye aldılar.', degistir: a => { hedef = a ? 1 : 0; } },
    guncelle(sn, t) {
      uc = damp(uc, hedef, 2, sn);
      faz += sn * (1.1 + uc * 5.2);
      const g = .035 + uc * .5, s = Math.sin(faz), g2 = Math.sin(faz - .7), g3 = Math.sin(faz - 1.3);
      vurus = Math.cos(faz) * uc;
      if (uc > .4 && Math.floor((faz + 1.2) / 6.2832) !== son) { son = Math.floor((faz + 1.2) / 6.2832); ses.cal('savrulma', { guc: .5, hiz: .55 }); }
      for (const [y, x] of [['L', 1], ['R', -1]]) {
        k['kol' + y].rotation.set(0, x * Math.cos(faz) * .12 * uc, x * (s * g + .3 * uc));
        k['onkol' + y].rotation.set(0, 0, x * (g2 * g * .5 - uc * .15));
        k['el' + y].rotation.set(0, x * .1 * uc * g3, x * (g3 * g * .55 + .35 * uc));
        k['par' + y].rotation.z = x * (g3 * g * .3 + .3 * uc); k['par2' + y].rotation.z = x * (Math.sin(faz - 1.8) * g * .35 + .2 * uc);
        k['uyluk' + y].rotation.set(uc * (.55 + Math.sin(t * .9 + x) * .08), 0, x * .06 * uc); k['baldir' + y].rotation.x = uc * (.3 + Math.sin(t * .9 + x + 1) * .1); k['ayak' + y].rotation.x = .7 * uc;
      }
      b.ag.rotation.x = uc * .75; b.ag.position.y = uc * .1 - s * .09 * uc; b.ag.position.z = -uc * .55;
      k.govde.rotation.set(Math.sin(t * .8) * .015 + Math.cos(faz) * .04 * uc, Math.sin(t * .4) * .03, 0); k.govde.scale.set(1, 1, 1 + Math.sin(t * 1.3) * .012);
      k.kalca.rotation.x = g2 * .08 * uc;
      k.boyun.rotation.x = Math.sin(t * .7) * .02 - uc * .3; k.bas.rotation.set(-uc * .35 - s * .04 * uc, Math.sin(t * .4) * .2, Math.sin(t * .3) * .05);
      // Zar noktaları gövdenin yerel uzayında hesaplanır; güncel kemik konumu gerekir
      b.nesne.updateMatrixWorld(true);
      zarlar.forEach(z => z.guncelle());
      bak(sn);
      return true;
    },
  };
}
