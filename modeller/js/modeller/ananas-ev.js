import * as THREE from 'three';
import { ekleyici, cizimDoku, torna, boru, pahliKutu, levha, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.42; nesne.add(ic);
  // Kabuk: baklava desenli; her baklavanın ortasında bir diken gözü
  const U = 12, V = 7, ciz = renk => (c, w, h) => {
    c.fillStyle = renk ? '#e8892a' : '#999'; c.fillRect(0, 0, w, h); const dx = w / U, dy = h / V;
    for (let j = -1; j <= V * 2; j++) for (let i = -1; i <= U; i++) { const x = (i + (j % 2 ? .5 : 0) + .5) * dx, y = j * dy / 2, g = c.createRadialGradient(x, y, 0, x, y, dx * .55); if (renk) { g.addColorStop(0, '#ffc552'); g.addColorStop(.7, '#f2982f'); g.addColorStop(1, '#d9761f'); } else { g.addColorStop(0, '#fff'); g.addColorStop(1, '#8a8a8a'); } c.fillStyle = g; c.beginPath(); c.moveTo(x, y - dy / 2); c.lineTo(x + dx / 2, y); c.lineTo(x, y + dy / 2); c.lineTo(x - dx / 2, y); c.fill(); }
    c.strokeStyle = renk ? '#9a4d14' : '#000'; c.lineWidth = w / 170; for (let i = -U; i <= U * 2; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(i * dx, 0); c.lineTo(i * dx + s * V * dx, h); c.stroke(); }
  };
  const kabuk = new THREE.MeshPhysicalMaterial({ map: cizimDoku(1536, 1024, ciz(true)), bumpMap: cizimDoku(1536, 1024, ciz(false), false), bumpScale: 5, roughness: .55, clearcoat: .25 });
  const R = y => .86 * Math.sqrt(Math.max(0, 1 - Math.abs((y - .08) / 1.14) ** 2.5)), prof = Array.from({ length: 50 }, (_, i) => { const y = -.86 + i / 49 * 2.0; return new THREE.Vector2(R(y), y); });
  ekle(new THREE.LatheGeometry(prof, 120), kabuk).rotation.y = Math.PI;
  // Yapraklar
  const yes = ['#3f9a3a', '#57b545', '#2f7d36'].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .45, clearcoat: .3, side: THREE.DoubleSide }));
  for (let k = 0; k < 4; k++) for (let i = 0; i < 9 - k * 2; i++) {
    const n = 9 - k * 2, a = i / n * 6.283 + k * .5, boy = .62 + k * .13, egim = .95 - k * .28, g = new THREE.PlaneGeometry(1, 1, 4, 16), p = g.attributes.position;
    for (let j = 0; j < p.count; j++) { const t = p.getY(j) + .5, x = p.getX(j) * 2, w = .15 * Math.sin(Math.PI * Math.min(1, t * .85 + .15)) ** .8 * (1 - t ** 4), e = egim * (.35 + t * .9), s = t * boy; p.setXYZ(j, x * w, Math.cos(e) * s + .01, Math.sin(e) * s + Math.abs(x) * w * .35 + .06); }
    g.computeVertexNormals(); const o = ekle(g, yes[(i + k) % 3], 0, 1.1 + k * .02, 0); o.rotation.y = a;
  }
  const mavi = new THREE.MeshPhysicalMaterial({ color: '#5a7fa3', metalness: .5, roughness: .4, clearcoat: .3 }), acikM = new THREE.MeshPhysicalMaterial({ color: '#7fa6c9', metalness: .5, roughness: .35, clearcoat: .4 }), civ = new THREE.MeshStandardMaterial({ color: '#3f5a77', metalness: .7, roughness: .4 }), cam = new THREE.MeshPhysicalMaterial({ color: '#8fd9f0', emissive: '#ffd977', emissiveIntensity: .1, roughness: .08, clearcoat: 1 }), icI = new THREE.MeshBasicMaterial({ color: '#ffd98a' });
  // Yüzeye oturan parça grubu: açı ve yükseklik
  const otur = (a, y, dis = 0) => { const g = new THREE.Group(), r = R(y) + dis; g.position.set(Math.sin(a) * r, y, Math.cos(a) * r); g.rotation.order = 'YXZ'; const e = Math.atan2(R(y - .05) - R(y + .05), .1); g.rotation.set(-e, a, 0); ic.add(g); return g; };
  const pencere = (a, y, r) => { const g = otur(a, y, -.03); ekle(torna([[r, 0], [r * 1.28, 0], [r * 1.3, .06], [r * 1.22, .1], [r * 1.05, .1], [r, .07]], 56).rotateX(Math.PI / 2), acikM, 0, 0, 0, g); ekle(new THREE.SphereGeometry(r * 1.02, 32, 16).scale(1, 1, .28), cam, 0, 0, .02, g); for (let i = 0; i < 8; i++) { const b = i / 8 * 6.283 + .39; ekle(new THREE.SphereGeometry(r * .085, 12, 8), civ, Math.cos(b) * r * 1.16, Math.sin(b) * r * 1.16, .1, g); } };
  pencere(-.72, .52, .17); pencere(.66, -.1, .19); pencere(2.9, .25, .17);
  // Kapı: yuvarlak tepeli, ortasında dümen; menteşeyle açılır
  const kemer = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h - w); s.absarc(0, h - w, w, 0, Math.PI); s.closePath(); return s; };
  const kapiY = new THREE.Group(); kapiY.position.set(0, -.86, .0); ic.add(kapiY); const KZ = .8;
  ekle(levha(kemer(.31, .78), .5, .02), acikM, 0, 0, KZ - .2, kapiY); const bosluk = ekle(new THREE.ShapeGeometry(kemer(.24, .69), 20), icI, 0, .012, KZ + .053, kapiY);
  const men = new THREE.Group(); men.position.set(-.245, .012, KZ + .06); kapiY.add(men); const kapi = new THREE.Group(); kapi.position.x = .245; men.add(kapi);
  ekle(levha(kemer(.24, .69), .05, .012), mavi, 0, 0, .02, kapi); ekle(new THREE.TorusGeometry(.1, .018, 10, 32), civ, 0, .36, .07, kapi); for (let i = 0; i < 3; i++) { const o = ekle(new THREE.CylinderGeometry(.01, .01, .25, 8), civ, 0, .36, .07, kapi); o.rotation.z = i / 3 * Math.PI; }
  for (const [x, y] of [[-.19, .06], [.19, .06], [-.19, .4], [.19, .4], [0, .63]]) ekle(new THREE.SphereGeometry(.018, 12, 8), civ, x, y, .05, kapi);
  // Baca
  ekle(boru([[-.7, .15, -.25], [-.98, .18, -.32], [-1.08, .3, -.34], [-1.08, .62, -.34]], .075, 40, false, 20), acikM); ekle(torna([[.075, 0], [.105, 0], [.105, .07], [.06, .07], [.06, 0]], 32), civ, -1.08, .6, -.34); ekle(new THREE.TorusGeometry(.085, .02, 8, 28), civ, -.86, .165, -.29).rotation.y = Math.PI / 2;
  // Kum ve kabarcıklar
  const kum = torna([[1.2, 0], [1.05, .05], [.6, .1], [0, .1]], 80); ekle(kum, new THREE.MeshStandardMaterial({ color: '#e8d59a', roughness: 1 }), 0, -.93, 0).geometry.computeVertexNormals(); ekle(new THREE.CircleGeometry(1.2, 80).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c9b378', roughness: 1 }), 0, -.93, 0);
  for (let i = 0; i < 3; i++) ekle(new THREE.CylinderGeometry(.13, .14, .03, 7), new THREE.MeshStandardMaterial({ color: '#a7aab0', roughness: .9 }), i % 2 ? .07 : -.05, -.845 - i * .012, .96 + i * .1).scale.setScalar(.75);
  const kabM = new THREE.MeshPhysicalMaterial({ color: '#dff6ff', transparent: true, opacity: .4, roughness: .02, clearcoat: 1, depthWrite: false }), kab = Array.from({ length: 14 }, (_, i) => ekle(new THREE.SphereGeometry(.035 + (i * .37 % 1) * .05, 20, 14), kabM));
  const isik = new THREE.PointLight('#ffce6a', 0, 0, 1.4); isik.position.set(0, -.4, 1.35); ic.add(isik); const h = hale('#ffc860', .7, 0); h.position.set(0, -.5, .95); ic.add(h);
  const a = acKapa({
    azHareket, hiz: 3, surekli: true,
    uygula(p, z) {
      men.rotation.y = -2.0 * p; isik.intensity = 2.2 * p; h.ayarla(p * .5); cam.emissiveIntensity = .1 + 1.1 * p; bosluk.visible = p > .01;
      kab.forEach((o, i) => { const t = (z * (.13 + (i % 4) * .02) + i * .618) % 1; o.position.set(-1.08 + .12 * Math.sin(z * 1.6 + i * 2) * t * 1.6, .7 + t * 1.15, -.34 + .1 * Math.cos(z * 1.3 + i) * t); o.scale.setScalar(Math.min(1, t * 6) * (t > .96 ? 0.001 : 1)); o.visible = i < 5 || p > .3; });
    },
  });
  return {
    nesne, yaricap: 1.62, durus: [0.14, -0.3, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#3f97b5 0%,#1f5f86 48%,#0a2a47 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#5a5fb0 0%,#2c2f6e 48%,#0e1030 100%)',
    eylem: { ac: 'Kapıyı aç', kapat: 'Kapıyı kapat', not: 'Denizin altında bir ananasta kim yaşar?', degistir: a.degistir },
    sesVer(d) { ses.cal('kapi', { guc: .7, hiz: d ? 1 : 1.2 }); ses.cal('kabarcik', { guc: .7, gecikme: .3 }); },
    guncelle: a.guncelle,
  };
}
