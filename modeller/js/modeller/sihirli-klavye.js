import * as THREE from 'three';
import { pahliKutu, cizimDoku, kivilcimlar, KALEM, kalemYukle } from '../parca.js';

await kalemYukle();
// Kendi küçük ezgimiz: [yarım ses, kaç adım]; bir adım 0,16 sn
const EZGI = [[0, 2], [7, 1], [12, 1], [10, 2], [7, 2], [3, 2], [5, 1], [7, 1], [10, 2], [12, 2], [15, 2], [14, 1], [12, 1], [10, 2], [7, 1], [5, 1], [3, 2], [7, 2], [0, 4]];
const ADIM = 0.16, SIYAH = [1, 3, 6, 8, 10];

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  nesne.add(ic);
  const ekle = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); ic.add(o); return o; };
  const plastik = (color, roughness = .34) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: .5, clearcoatRoughness: .25 });
  const kirmizi = plastik('#c4202a'), koyu = plastik('#26222a', .5), beyaz = plastik('#f4f1e6', .3), siyah = plastik('#17151b', .3), sari = plastik('#ffc93a');
  const EN = 2.7, DER = 1.02;
  // Gövde: önde tuş yatağı alçak, arkada panel yüksek
  const s = new THREE.Shape([[-.51, -.1], [.51, -.1], [.51, .03], [.47, .06], [.05, .06], [.02, .17], [-.46, .2], [-.51, .16]].map(([x, y]) => new THREE.Vector2(x, y)));
  ekle(new THREE.ExtrudeGeometry(s, { depth: EN - .03, bevelSize: .015, bevelThickness: .015, bevelSegments: 3 }).translate(0, 0, -(EN - .03) / 2).rotateY(-Math.PI / 2), kirmizi);
  for (const x of [-1, 1]) ekle(pahliKutu(.13, .2, .5, .02), kirmizi, x * (EN / 2 - .06), .04, .26);

  // Panel yazısı ve düğmeleri
  const yazi = cizimDoku(1400, 190, (c, w, h) => {
    c.fillStyle = '#26222a'; c.beginPath(); c.roundRect(0, 0, w, h, 40); c.fill();
    c.font = `150px ${KALEM}`; c.textAlign = 'center'; c.fillStyle = '#ffc93a';
    c.save(); c.translate(w / 2, h * .76); c.scale(1.15, 1); c.fillText('THE POWER', 0, 0); c.restore();
    for (const x of [70, w - 70]) { c.save(); c.translate(x, h / 2); c.beginPath(); [[14, -70], [-34, 12], [-4, 12], [-16, 70], [34, -14], [4, -14]].forEach(p => c.lineTo(...p)); c.closePath(); c.fill(); c.restore(); }
  });
  const levha = new THREE.MeshStandardMaterial({ map: yazi, emissiveMap: yazi, emissive: '#fff', emissiveIntensity: .12, roughness: .4 });
  const EGIM = -Math.atan2(.03, .48);
  const ust = new THREE.Group(); ust.position.set(0, .203, -.22); ust.rotation.x = -EGIM * -1; ic.add(ust);
  const koy = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); ust.add(o); return o; };
  const yaziLevha = koy(new THREE.PlaneGeometry(1.36, .185).rotateX(-Math.PI / 2), levha, 0, .006, .1);
  for (const x of [-1, 1]) { // hoparlör ızgaraları
    koy(pahliKutu(.46, .02, .36, .008), koyu, x * 1.02, .002, 0);
    for (let i = 0; i < 7; i++) koy(pahliKutu(.4, .018, .016, .004), plastik('#4b444f', .5), x * 1.02, .014, -.135 + i * .045);
  }
  const lamba = [];
  ['#ffc93a', '#4fb3e8', '#7ed06b', '#f4f1e6', '#f08a3c', '#ffc93a', '#4fb3e8', '#7ed06b'].forEach((r, i) => {
    const m = plastik(r); m.emissive.set(r); m.emissiveIntensity = 0; lamba.push(m);
    koy(pahliKutu(.1, .035, .06, .01), m, -.56 + i * .16, .014, -.09);
  });

  // Tuşlar: iki oktav ve bir do. Arka uçlarından menteşeli basılırlar.
  const N = 15, TE = (EN - .27) / N, tuslar = [];
  const bg = pahliKutu(TE - .012, .09, .44, .012).translate(0, 0, .22), sgg = pahliKutu(TE * .56, .09, .27, .014).translate(0, 0, .135);
  const x0 = -(N - 1) / 2 * TE;
  let b = 0;
  for (let y = 0; y < 25; y++) {
    const kara = SIYAH.includes(y % 12), m = (kara ? siyah : beyaz).clone(), o = kara ? ekle(sgg, m, x0 + (b - .5) * TE, .135, .055) : ekle(bg, m, x0 + b++ * TE, .085, .055);
    m.emissive.set(kara ? '#ff9d2a' : '#ffb52e'); m.emissiveIntensity = 0;
    tuslar.push({ o, m, bas: 0 });
  }

  const isik = new THREE.PointLight('#ffd23a', 0, 0, 1.4); isik.position.set(0, 1, .8);
  const sahne = new THREE.Group(), zerre = kivilcimlar({ sayi: 80, renk: '#ffd24a', genis: 3, boy: 2.6, tane: 1.4 });
  sahne.add(isik, zerre);
  let acik = false, guc = 0, i = 0, kalan = 0, tel = null, vurus = 0;
  return {
    nesne, sahne, yaricap: 1.5, durus: [0.72, -0.35, 0.06],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#5fa39a 0%,#2f655f 48%,#12302d 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#8a4fb0 0%,#43206b 48%,#170a2b 100%)',
    eylem: {
      ac: 'Çal', kapat: 'Sustur', not: 'Çalarken ne söylersen gerçek olur. Dikkatli kullan.',
      degistir(d) { acik = d; i = 0; kalan = .15; if (azHareket) { levha.emissiveIntensity = d ? 1 : .12; isik.intensity = d ? 3 : 0; for (const m of lamba) m.emissiveIntensity = +d * .7; } },
    },
    sesVer(d) {
      if (d) { ses.cal('guc-ac', { guc: .3, hiz: 1.5 }); if (azHareket) ses.cal('parilti', { guc: .7 }); }
      else { tel?.dur(.1); tel = null; }
    },
    guncelle(sn, z) {
      if (azHareket) return false;
      const oncekiGuc = guc;
      guc = THREE.MathUtils.damp(guc, +acik, 4, sn); vurus *= Math.exp(-5 * sn);
      if (acik && (kalan -= sn) <= 0) {
        const [n, uz] = EZGI[i]; i = (i + 1) % EZGI.length; kalan = Math.max(.02, kalan + uz * ADIM);
        tuslar[n].bas = tuslar[n].tut = uz * ADIM * .8; vurus = 1;
        tel?.dur(.09);
        const f = 220 * 2 ** (n / 12);
        tel = ses.ugultu({ teller: [['square', f, .28], ['sawtooth', f * 1.006, .22], ['triangle', f / 2, .4]], suz: 2400, titre: [5.5, .08] });
        tel.guc(.2, .012);
      }
      let hareket = false;
      for (const t of tuslar) {
        t.bas = Math.max(0, t.bas - sn);
        const h = t.bas > 0 && acik ? 1 : 0, r = t.o.rotation.x;
        t.o.rotation.x = THREE.MathUtils.damp(r, h * .11, 30, sn);
        t.m.emissiveIntensity = t.o.rotation.x / .11 * .9;
        if (t.o.rotation.x > .0005) hareket = true;
      }
      levha.emissiveIntensity = .12 + guc * (.6 + .5 * vurus);
      lamba.forEach((m, k) => { m.emissiveIntensity = guc * (.15 + .85 * Math.max(0, Math.sin(z * 9 - k * .9)) ** 3); });
      isik.intensity = guc * (2 + 3 * vurus); isik.color.setHSL(.12 + .06 * Math.sin(z * 1.7), 1, .6);
      ic.position.y = guc * .05 * Math.sin(z * 2.4); ic.scale.setScalar(1 + .015 * vurus * guc);
      zerre.ayarla(z * 1.6, guc * (.55 + .45 * vurus));
      return acik || hareket || Math.abs(oncekiGuc - guc) > 1e-5;
    },
  };
}
