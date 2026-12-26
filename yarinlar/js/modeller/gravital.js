import * as THREE from 'three';
import { damp } from '../beden.js';

// Yıpranmış bronz: lekeler, ince çatlaklar, silik derzler. Aynı tuval hem rengi hem kabartmayı verir.
function yuzey() {
  const W = 1024, H = 512, r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(23), yap = () => { const t = document.createElement('canvas'); t.width = W; t.height = H; return t; };
  const t = yap(), k = yap(), c = t.getContext('2d'), d = k.getContext('2d');
  c.fillStyle = '#8b8064'; c.fillRect(0, 0, W, H); d.fillStyle = '#909090'; d.fillRect(0, 0, W, H);
  const leke = (x, q, R, renk, g) => { for (const o of [-W, 0, W]) { if (q[0] + o + R < 0 || q[0] + o - R > W) continue; const a = x.createRadialGradient(q[0] + o, q[1], 0, q[0] + o, q[1], R); a.addColorStop(0, `rgba(${renk},${g})`); a.addColorStop(1, `rgba(${renk},0)`); x.fillStyle = a; x.fillRect(q[0] + o - R, q[1] - R, 2 * R, 2 * R); } };
  for (let i = 0; i < 170; i++) leke(c, [r() * W, r() * H], 16 + r() * 90, ['58,48,32', '176,162,120', '92,96,74', '120,84,48'][i % 4], .1 + r() * .24);
  for (let i = 0; i < 900; i++) { const q = [r() * W, r() * H], R = 1 + r() ** 3 * 7; for (const [e, f] of [[c, 'rgba(34,26,16,.3)'], [d, 'rgba(20,20,20,.3)']]) { e.fillStyle = f; for (const w of [.8, .5]) { e.beginPath(); e.arc(q[0], q[1], R * w, 0, 7); e.fill(); } } }
  const cat = (x, y, a, n, w) => { for (const [e, renk] of [[c, 'rgba(36,26,16,.75)'], [d, 'rgba(0,0,0,.9)']]) { e.strokeStyle = renk; e.lineWidth = w; } let p = [x, y]; for (let i = 0; i < n; i++) { a += (r() - .5) * .7; const q = [p[0] + Math.cos(a) * 13, p[1] + Math.sin(a) * 9]; for (const e of [c, d]) for (const o of [-W, 0, W]) { e.beginPath(); e.moveTo(p[0] + o, p[1]); e.lineTo(q[0] + o, q[1]); e.stroke(); } p = q; if (r() < .1 && n > 8) cat(p[0], p[1], a + (r() > .5 ? .8 : -.8), n >> 1, w * .7); } };
  for (let i = 0; i < 9; i++) cat(r() * W, 60 + r() * 380, r() * 6.28, 16 + r() * 18, 2.2);
  for (const e of [c, d]) { e.strokeStyle = e === c ? 'rgba(48,38,24,.6)' : 'rgba(0,0,0,.8)'; e.lineWidth = 2.4; for (const x of [.1, .37, .62, .88]) { e.beginPath(); e.moveTo(x * W, 0); e.bezierCurveTo(x * W + 30, H * .3, x * W - 30, H * .7, x * W, H); e.stroke(); } e.beginPath(); e.moveTo(0, H * .27); e.bezierCurveTo(W * .3, H * .22, W * .7, H * .32, W, H * .27); e.stroke(); }
  const renk = new THREE.CanvasTexture(t), kab = new THREE.CanvasTexture(k); renk.colorSpace = THREE.SRGBColorSpace; for (const q of [renk, kab]) { q.wrapS = THREE.RepeatWrapping; q.anisotropy = 4; } return { renk, kab };
}

export function kur({ ses }) {
  const nesne = new THREE.Group(), kure = new THREE.Group(); nesne.add(kure);
  const { renk, kab } = yuzey(), v = new THREE.Vector3();
  // yüzdeki çukurlar: [enlem, boylam, yarıçap] — ortada göz, altında üç kör delik
  const yon = (e, b) => new THREE.Vector3(Math.sin(b) * Math.cos(e), Math.sin(e), Math.cos(b) * Math.cos(e)), CUKUR = [[.2, 0, .115], [-.02, -.15, .062], [-.06, .13, .08], [-.2, -.13, .05]].map(([e, b, r]) => ({ y: yon(e, b), r }));
  const g = new THREE.SphereGeometry(1, 192, 120), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); let h = 1 + .004 * Math.sin(v.x * 9 + v.y * 5) * Math.sin(v.z * 7 + 2) + .003 * Math.sin(v.y * 19 + v.x * 13); for (const { y, r } of CUKUR) { const u = v.distanceTo(y) / r; h += .022 * Math.exp(-(((u - 1.08) / .16) ** 2)) - .1 * r / .1 * (1 - THREE.MathUtils.smoothstep(u, .72, 1.0)); } v.multiplyScalar(h); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  const govde = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: renk, bumpMap: kab, bumpScale: 2.4, roughnessMap: null, metalness: .72, roughness: .44, clearcoat: .25, clearcoatRoughness: .5 })); govde.castShadow = govde.receiveShadow = true; kure.add(govde);
  const kara = new THREE.MeshStandardMaterial({ color: '#0a0806', roughness: .8 }), Z = new THREE.Vector3(0, 0, 1);
  CUKUR.forEach(({ y, r }, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r * .92, 40), kara); m.position.copy(y).multiplyScalar(.945); m.quaternion.setFromUnitVectors(Z, y); if (i) kure.add(m); });
  // göz: iç içe halkalar, ortada kor gibi yanan mercek
  const goz = new THREE.Group(), bronz = new THREE.MeshStandardMaterial({ color: '#5a4a30', metalness: .9, roughness: .4 }); goz.position.copy(CUKUR[0].y).multiplyScalar(.965); goz.quaternion.setFromUnitVectors(Z, CUKUR[0].y); kure.add(goz);
  const mercekM = new THREE.MeshPhysicalMaterial({ color: '#7a3208', emissive: '#ff6a18', emissiveIntensity: .5, roughness: .12, clearcoat: 1 }), mercek = new THREE.Mesh(new THREE.SphereGeometry(.056, 32, 20), mercekM); mercek.scale.z = .6; goz.add(mercek);
  for (const [R, q, m] of [[.092, .013, bronz], [.066, .009, kara]]) goz.add(new THREE.Mesh(new THREE.TorusGeometry(R, q, 14, 56), m));
  const bebek = new THREE.Mesh(new THREE.SphereGeometry(.02, 20, 12), kara); bebek.position.z = .026; goz.add(bebek);
  const ct = document.createElement('canvas'); ct.width = ct.height = 128; { const c = ct.getContext('2d'), q = c.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,240,200,1)'); q.addColorStop(.12, 'rgba(255,150,50,.85)'); q.addColorStop(.4, 'rgba(255,50,10,.28)'); q.addColorStop(1, 'rgba(255,20,0,0)'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); }
  const hare = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(ct), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); hare.position.z = .12; goz.add(hare);
  const lamba = new THREE.PointLight('#ff4a1c', 0, 4, 1.4); lamba.position.z = .3; goz.add(lamba);
  // çekime kapılan kaya parçaları
  const tasG = [0, 1, 2].map(s => { const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = Math.sin(v.x * 3 + s * 5) * Math.sin(v.y * 4 + s) * Math.sin(v.z * 3.4 + s * 2); v.multiplyScalar(1 + f * .4 + Math.sin(v.x * 9 + v.y * 7) * .05); p.setXYZ(i, v.x * 1.2, v.y * .8, v.z); } g.computeVertexNormals(); return g; });
  const tasM = new THREE.MeshStandardMaterial({ color: '#75594c', roughness: .95, flatShading: true });
  const taslar = Array.from({ length: 34 }, (_, i) => { const m = new THREE.Mesh(tasG[i % 3], tasM), r = Math.random; m.castShadow = m.receiveShadow = true; nesne.add(m);
    return { m, u: 1.3 + r() * .5, a: r() * 6.28, h: .25 + r() * .35, y: (r() - .5) * .5, o: .022 + r() ** 3 * .085, d: new THREE.Vector3().randomDirection(), g: r() * .5 }; });
  const egik = new THREE.Quaternion().setFromEuler(new THREE.Euler(.35, 0, -.3));
  let ac = 0, hedef = 0, ug = null;
  return {
    nesne, yaricap: 1.5, durus: [.06, -.3, 0],
    zemin: 'radial-gradient(38vmax 38vmax at 82% 20%,#d9c3a8 0,#9a8478 24%,transparent 58%),linear-gradient(#5b5560,#7d6d68 50%,#40363c 80%,#1c171c)',
    zemin2: 'radial-gradient(60vmax 60vmax at 50% 44%,#a02c16 0,#4e1410 44%,transparent 78%),#1a0809',
    isik: { renk: '#fff0de', guc: 3.4, arka: '#ff9a6a', arkaGuc: 2 },
    eylem: { ac: 'Çekimi aç', kapat: 'Çekimi kes', not: 'Etten akrabalarını öldürürken kötülük ettiklerini düşünmediler. Onları canlı saymıyorlardı.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ug?.dur(.4); ug = null; ses.cal('metal', { guc: .7, hiz: .5 }); if (a) { ug = ses.ugultu({ teller: [['sawtooth', 41, .4], ['sawtooth', 41.7, .4], ['sine', 82, .4]], suz: 260, titre: [2.2, .25] }); ug.guc(.45, .8); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 2.4, sn); const n = .85 + .15 * Math.sin(t * 2.3);
      lamba.intensity = ac * 5 * n; hare.material.opacity = ac * n; hare.scale.setScalar(.35 + ac * .95 * n); mercekM.emissiveIntensity = .45 + .15 * Math.sin(t * 1.3) + ac * 3;
      kure.position.y = Math.sin(t * .8) * .025; kure.rotation.set(Math.sin(t * .37) * .06, Math.sin(t * .29) * .28, Math.sin(t * .23) * .05); goz.scale.setScalar(1 + .02 * Math.sin(t * 2));
      for (const s of taslar) { const k = THREE.MathUtils.smoothstep(ac, s.g, s.g + .45); s.a += sn * s.h * (1 + ac); s.m.visible = k > .01;
        s.m.position.set(Math.cos(s.a) * s.u, s.y * .4, Math.sin(s.a) * s.u).multiplyScalar(1 + (1 - k) * .5).applyQuaternion(egik); s.m.scale.setScalar(s.o * k); s.m.rotateOnAxis(s.d, sn * .8); }
      return true;
    },
  };
}
