import * as THREE from 'three';
import { ekleyici, levha, boru, torna, pahliKutu, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = .1; nesne.add(ic);
  const siyah = new THREE.MeshPhysicalMaterial({ color: '#0d0e11', roughness: .16, clearcoat: 1, clearcoatRoughness: .05, side: THREE.DoubleSide }), mat = new THREE.MeshPhysicalMaterial({ color: '#15161a', roughness: .3, clearcoat: .7 }), gri = new THREE.MeshPhysicalMaterial({ color: '#3a3c42', metalness: .7, roughness: .3, clearcoat: .6 }), celik = new THREE.MeshStandardMaterial({ color: '#a9adb3', metalness: 1, roughness: .25 });

  // Miğfer: açı öne göre; önde kaş hizasında biter, yanda ve arkada omuza doğru açılır
  const alt = a => THREE.MathUtils.lerp(.12, -.86, yumus(.62, 1.12, Math.abs(a))) + .05 * Math.cos(a) * (Math.abs(a) < .7 ? 1 : 0);
  const mig = (a, t, h, sis = 0) => {
    const y0 = alt(a), f = t * Math.PI / 2, tepe = .84;
    let y, r;
    if (t < .6) { const k = t / .6 * Math.PI / 2; y = tepe * Math.cos(k); r = .74 * Math.sin(k); if (y < y0) { y = y0; r = .74 * Math.sqrt(1 - (y0 / tepe) ** 2); } }
    else { const k = (t - .6) / .4; y = Math.min(y0, 0) * k; r = .74 + .3 * k ** 1.7 * yumus(.5, 1.2, Math.abs(a)); if (y0 > 0) { y = y0; r = .74 * Math.sqrt(1 - (y0 / tepe) ** 2); } }
    r += sis;
    const on = Math.max(0, Math.cos(a)); // kaş siperi öne taşar
    const kas = .1 * on ** 3 * yumus(.42, .14, y) * (y0 > -.3 ? 1 : 0);
    return h.set(Math.sin(a) * r, y + sis * .5, Math.cos(a) * r * 1.1 + kas);
  };
  const g = new THREE.PlaneGeometry(1, 1, 140, 60), p = g.attributes.position, u = g.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { mig((u.getX(i) * 2 - 1) * Math.PI, 1 - u.getY(i), v); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); ekle(g, siyah);
  // Tepedeki sırt ve etek kenarı
  const n = []; for (let i = 0; i <= 30; i++) { const k = -1.42 + i / 30 * 2.5; n.push([0, .845 * Math.cos(k) + .002, -.815 * Math.sin(k) * -1]); }
  ekle(boru(n, .035, 60), siyah);
  const kenar = []; for (let i = 0; i < 120; i++) { const a = (i / 120 * 2 - 1) * Math.PI; mig(a, 1, v); kenar.push([v.x, v.y, v.z]); }
  ekle(boru(kenar, .02, 240, true), siyah);

  // Yüz
  ekle(new THREE.SphereGeometry(.6, 48, 32).scale(1, 1.15, 1), mat, 0, -.12, .1);
  const cift = (f) => { for (const x of [-1, 1]) f(x); };
  cift(x => {
    // Göz çukuru ve mercek
    const goz = [[.05, .0], [.16, .13], [.36, .13], [.45, .02], [.4, -.13], [.22, -.17], [.08, -.1]].map(([a, b]) => [a * x, b]);
    const cevre = ekle(levha(goz.map(([a, b]) => [a * 1.1 - .01 * x, b * 1.16]), .1, .03, true), mat, 0, .0, .68); cevre.rotation.set(-.1, x * .36, 0); cevre.position.z = .7;
    const mercek = ekle(new THREE.SphereGeometry(.17, 32, 24).scale(1.15, .84, .42), camM, x * .235, -.015, .675); mercek.rotation.set(-.05, x * .4, x * -.2);
    // Elmacık levhaları
    const yan = ekle(levha([[.1, -.16], [.46, -.12], [.5, -.3], [.3, -.62], [.16, -.62]].map(([a, b]) => [a * x, b]), .12, .03), siyah, 0, 0, .6); yan.rotation.set(.12, x * .5, 0); yan.position.set(x * .06, .02, .68);
    ekle(levha([[.48, -.02], [.62, -.05], [.6, -.45], [.42, -.62], [.4, -.35]].map(([a, b]) => [a * x, b]), .3, .03), mat, 0, 0, .22);
    // Ağız yanındaki metal uçlar
    const dis = ekle(new THREE.CylinderGeometry(.034, .034, .12, 20).rotateX(Math.PI / 2), celik, x * .235, -.62, .66); dis.rotation.set(.35, x * .3, 0); ekle(torna([[.012, .06], [.03, .06], [.03, .05]], 16).rotateX(Math.PI / 2), mat, 0, 0, 0, dis);
    ekle(boru([[x * .5, -.55, .3], [x * .42, -.72, .42], [x * .25, -.78, .56]], .035, 20), gri);
  });
  // Burun köprüsü, üçgen ağızlık
  ekle(levha([[-.055, .12], [.055, .12], [.085, -.2], [-.085, -.2]], .14, .03), siyah, 0, 0, .74).rotation.x = -.18;
  const agiz = new THREE.Group(); agiz.position.set(0, -.46, .8); agiz.rotation.x = .16; ic.add(agiz);
  ekle(levha([[0, .3], [.24, -.17], [-.24, -.17]], .14, .035), siyah, 0, 0, 0, agiz); ekle(levha([[0, .2], [.175, -.135], [-.175, -.135]], .05, .01), new THREE.MeshStandardMaterial({ color: '#050506', roughness: .9 }), 0, 0, .055, agiz);
  for (let i = 0; i < 6; i++) { const y = -.115 + i * .05, w = (.2 - y) / .335 * .165; ekle(pahliKutu(w * 2, .018, .03, .006), gri, 0, y, .085, agiz); }
  cift(x => ekle(cubukY(x), siyah, 0, 0, .08, agiz));
  ekle(levha([[-.2, 0], [.2, 0], [.15, -.14], [-.15, -.14]], .16, .03), siyah, 0, -.66, .72).rotation.x = .3;
  for (let i = -2; i <= 2; i++) ekle(pahliKutu(.03, .09, .02, .005), gri, i * .052, -.75, .785).rotation.x = .3;
  // Boyunluk
  ekle(torna([[.5, -1.02], [.62, -1.0], [.66, -.9], [.6, -.72], [.48, -.6]], 72), mat);

  const kir = new THREE.PointLight('#ff2418', 0, 0, 1.2), kir2 = new THREE.PointLight('#ff2418', 0, 0, 1.2), sahne = new THREE.Group(); sahne.add(kir, kir2);
  let faz = 0, eskiFaz = 1;
  const a = acKapa({
    azHareket, hiz: 2,
    uygula(p, z, sn, acik) {
      if (acik && sn) { // 3,4 sn'lik nefes: al, ver
        faz = (faz + sn / 3.4) % 1;
        if (faz < eskiFaz) ses.cal('nefes', { guc: .9, hiz: .8 }); else if (faz >= .5 && eskiFaz < .5) ses.cal('nefes', { guc: 1, hiz: .56 });
        eskiFaz = faz;
      } else { faz = 0; eskiFaz = 1; }
      const al = p * (.55 + .45 * Math.sin(faz * Math.PI * 2));
      kir.position.set(1.9 * Math.cos(z * .7), .3 + .5 * Math.sin(z * .5), 1.7); kir2.position.set(-1.7, -.6, 1.2);
      kir.intensity = 11 * al; kir2.intensity = 5 * al; ic.scale.setScalar(1 + .012 * p * Math.sin(faz * Math.PI * 2));
    },
  });
  return {
    nesne, sahne, yaricap: 1.24, durus: [0.04, -0.46, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#8d949e 0%,#555b66 48%,#22252c 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#7c1512 0%,#3a0a0b 48%,#100304 100%)',
    eylem: { ac: 'Nefesini dinle', kapat: 'Sustur', not: 'O nefes sesini duyunca kaçmak için artık çok geçtir.', degistir: a.degistir },
    sesVer(d) { if (d) ses.onYukle('nefes'); },
    guncelle: a.guncelle,
  };
}
const camM = new THREE.MeshPhysicalMaterial({ color: '#1c0b0c', roughness: .05, clearcoat: 1, metalness: .4 });
const cubukY = x => new THREE.CylinderGeometry(.014, .014, .36, 10).rotateZ(x * .46).translate(x * .1, .02, 0);
