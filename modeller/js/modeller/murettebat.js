import * as THREE from 'three';
import { ekleyici, egriTorna, kesitler, torna, pahliKutu, yama, yuzeyBoru, birKez, yumus } from '../parca.js';

const RENK = [['Kırmızı', '#d3202a'], ['Mavi', '#2340d8'], ['Yeşil', '#1b8a3c'], ['Sarı', '#f0dc3c'], ['Mor', '#7434c8'], ['Turkuaz', '#2fe0d0']];
export function kur({ renderer, azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.12; nesne.add(ic);
  const govM = new THREE.MeshPhysicalMaterial({ color: RENK[0][1], roughness: .34, clearcoat: .7 }), camM = new THREE.MeshPhysicalMaterial({ color: '#8fd3ec', roughness: .06, metalness: .25, clearcoat: 1, emissive: '#4fa8c8', emissiveIntensity: .15 }), koyu = new THREE.MeshPhysicalMaterial({ color: '#1c2026', roughness: .4, clearcoat: .5 }), gri = new THREE.MeshStandardMaterial({ color: '#7d858d', metalness: .75, roughness: .4 }), kara = new THREE.MeshBasicMaterial({ color: '#050607' });
  const adam = new THREE.Group(); ic.add(adam); const A = (g, m, x, y, z, u = adam) => ekle(g, m, x, y, z, u);
  // Gövde: fasulye biçimi; vizör yüzeye oturur
  const W = y => .5 * Math.sqrt(Math.max(.0001, 1 - Math.max(0, (y - .42) / .52) ** 2)) * (1 - .04 * Math.max(0, .3 - y)); A(egriTorna([[0, -.5], [.34, -.5], [.47, -.42], [.51, -.15], [.505, .2], [.49, .5], [.4, .76], [.22, .9], [0, .94]], 80, 60).scale(1, 1, .86), govM);
  const z = (x, y) => .86 * Math.sqrt(Math.max(0, W(y) ** 2 - x * x)), V = [[-.37, .42], [-.33, .56], [-.15, .63], [.15, .63], [.33, .56], [.37, .42], [.33, .28], [.15, .21], [-.15, .21], [-.33, .28]]; A(yama(V, z, { sis: .035, kubbe: .1, halka: 12 }), camM); A(yuzeyBoru(V, z, .042, true, .03), koyu);
  const sk = (z, w, h) => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * 6.283, c = Math.cos(a), s = Math.sin(a), u = v => Math.sign(v) * Math.abs(v) ** .65; return [u(c) * w, u(s) * h, z]; }); A(kesitler([sk(-.13, .2, .26), sk(-.1, .27, .33), sk(.05, .29, .35), sk(.16, .28, .34)], true), govM, 0, .12, -.5);
  const bacak = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .25, -.42, 0); adam.add(g); A(egriTorna([[0, -.42], [.16, -.42], [.205, -.34], [.21, -.1], [.215, .1]], 44, 24), govM, 0, 0, 0, g); return g; });
  // Havalandırma kapağı ve yer
  const YER = -.86; ekle(torna([[0, 0], [1.05, 0], [1.08, -.03], [1.02, -.08], [0, -.08]].reverse(), 80), koyu, 0, YER, 0); ekle(new THREE.CircleGeometry(1.05, 80).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#4a525b', metalness: .5, roughness: .55 }), 0, YER + .002, 0);
  ekle(new THREE.PlaneGeometry(1.24, .98).rotateX(-Math.PI / 2), kara, 0, YER + .006, 0); for (const s of [-1, 1]) { ekle(pahliKutu(1.4, .05, .08, .015), gri, 0, YER + .02, s * .53); ekle(pahliKutu(.08, .05, 1.1, .015), gri, s * .66, YER + .02, 0); }
  const kap = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(0, YER + .03, s * .49); ic.add(g); for (let i = 0; i < 4; i++) { const o = ekle(pahliKutu(1.22, .02, .13, .006), gri, 0, .004, -s * (.065 + i * .122), g); o.rotation.x = .16; } return g; });
  // Dalarken görünmez kalsın diye gövde yer hizasında kesilir
  const DUZ = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), n = new THREE.Vector3(), q = new THREE.Vector3(); for (const m of [govM, camM, koyuK()]) { m.clippingPlanes = [DUZ]; }
  function koyuK() { const k = koyu.clone(); adam.traverse(o => { if (o.material === koyu) o.material = k; }); return k; }
  adam.traverse(o => { if (o.isMesh) o.onBeforeRender = () => { ic.updateWorldMatrix(true, false); n.set(0, 1, 0).transformDirection(ic.matrixWorld); q.set(0, YER + .01, 0).applyMatrix4(ic.matrixWorld); DUZ.setFromNormalAndCoplanarPoint(n, q); }; });
  renderer.localClippingEnabled = true;
  let k1 = 0;
  const e = birKez({
    sure: 4.4, eylemKapat,
    uygula(t) {
      if (!t) k1 = 0; const an = [.04, .3, .62, .9]; while (t && k1 < 4 && t > an[k1]) { ses.cal(k1 % 2 ? 'metal' : 'kapi', { guc: .6, hiz: 1.3 }); if (k1 === 0) ses.cal('savrulma', { guc: .5, gecikme: .3 }); k1++; }
      const ac = yumus(.03, .1, t) * yumus(.34, .28, t) + yumus(.6, .66, t) * yumus(.94, .88, t); kap[0].rotation.x = -1.75 * ac; kap[1].rotation.x = 1.75 * ac;
      const zip = t > .1 && t < .27 ? Math.sin((t - .1) / .17 * Math.PI * .5) : 0; let y = 0; if (t > .1 && t < .27) { const u = (t - .1) / .17; y = 1.1 * u * (1 - u) * 1.6 - 2.0 * u * u * u; } else if (t >= .27 && t < .68) y = -2; else if (t >= .68 && t < .86) { const u = (t - .68) / .18; y = -2 + 2 * u + 1.5 * u * (1 - u) * 1.1; }
      adam.position.y = y; adam.visible = y > -1.95; const s = Math.abs(zip) * .08; adam.scale.set(1 - s, 1 + s, 1 - s); bacak.forEach((b, i) => { b.rotation.x = y ? .35 * (i ? 1 : -1) : 0; }); const in_ = t > .86 ? Math.exp(-(t - .86) * 40) * Math.cos((t - .86) * 90) : 0; adam.scale.y *= 1 - .12 * in_;
      adam.rotation.y = t > .9 ? .25 * Math.sin((t - .9) * 60) * (1 - t) * 8 : 0;
    },
  });
  return {
    nesne, yaricap: 1.38, durus: [0.2, -0.5, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#4a5a86 0%,#232d4c 48%,#0a0e1c 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#7a2630 0%,#38121c 48%,#120509 100%)',
    eylem: azHareket ? undefined : { ac: 'Kapağa gir', kapat: 'Kimse görmedi…', not: 'Ben elektrikteydim, yemin ederim!', degistir: e.degistir },
    renkler: { ad: 'Kıyafet rengi', liste: RENK.map(([ad, renk]) => ({ ad, renk })), secili: 0, acmasin: true, sec(i) { govM.color.set(RENK[i][1]); } },
    sesVer(d) { if (d) ses.onYukle('kapi', 'metal', 'savrulma'); },
    guncelle: e.guncelle,
  };
}
