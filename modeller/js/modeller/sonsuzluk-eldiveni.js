import * as THREE from 'three';
import { ekleyici, egriTorna, kesitler, torna, purus, hale, kivilcimlar, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.02; nesne.add(ic);
  const dov = purus(256, 10, 5); dov.repeat.set(2, 2);
  const altin = new THREE.MeshStandardMaterial({ color: '#d9a03c', metalness: 1, roughness: .33, bumpMap: dov, bumpScale: 2 }), koyu = new THREE.MeshStandardMaterial({ color: '#8a5a1c', metalness: 1, roughness: .42, bumpMap: dov, bumpScale: 2 });
  // Kolluk: bileğe doğru daralır, kabartma bantlar
  const S = [1, 1, .82];
  ekle(egriTorna([[.42, -1.3], [.47, -1.27], [.46, -1.1], [.385, -.8], [.315, -.52], [.3, -.38]]).scale(...S), altin).material.side = THREE.DoubleSide;
  for (const [y, r, k, m] of [[-1.27, .47, .035, koyu], [-1.12, .47, .02, koyu], [-.98, .435, .016, koyu], [-.72, .368, .02, koyu], [-.45, .312, .045, altin], [-.36, .302, .03, koyu]]) ekle(new THREE.TorusGeometry(r, k, 12, 72).rotateX(Math.PI / 2).scale(...S), m, 0, y, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, o = ekle(new THREE.OctahedronGeometry(.06, 0).scale(.7, 1.6, .4), koyu, Math.sin(a) * .415, -.86, Math.cos(a) * .415 * .82); o.rotation.y = a; }
  // El: sırtı +z'ye bakar
  const se = (y, w, d, e = 0) => Array.from({ length: 32 }, (_, i) => { const a = i / 32 * 6.283, c = Math.cos(a), s = Math.sin(a), u = v => Math.sign(v) * Math.abs(v) ** .78; return [u(c) * w, u(s) * d + e, y]; });
  ekle(kesitler([se(-.42, .27, .2), se(-.25, .31, .2), se(-.05, .37, .2), se(.15, .41, .2), se(.32, .42, .185), se(.4, .4, .15)], true).rotateX(-Math.PI / 2), altin);
  for (const x of [-.3, -.1, .1, .3]) { const o = ekle(new THREE.CapsuleGeometry(.03, .34, 6, 14), koyu, x * .86, .12, .185); o.rotation.z = -x * .35; }
  // Parmaklar: üç boğumlu, zırh halkalı
  const parmak = (x, y, z, eg, boy, r) => {
    const kok = new THREE.Group(), ek = []; kok.position.set(x, y, z); kok.rotation.z = eg; ic.add(kok); let u = kok;
    boy.forEach((b, i) => { const e = new THREE.Group(), q = r * (1 - .07 * i); if (i) e.position.y = boy[i - 1]; u.add(e); ekle(new THREE.CapsuleGeometry(q, Math.max(.02, b - q * .9), 10, 24).translate(0, b / 2, 0), altin, 0, 0, 0, e); ekle(torna([[q * .9, -.045], [q * 1.17, -.02], [q * 1.17, .035], [q * .9, .06]], 28), koyu, 0, 0, 0, e); ek.push(e); u = e; });
    return ek;
  };
  const P = [[-.31, .36, .08, [.24, .19, .15]], [-.105, .4, .03, [.3, .23, .17]], [.105, .41, -.02, [.33, .25, .18]], [.31, .37, -.08, [.29, .22, .16]]].map(([x, y, e, b]) => parmak(x, y, 0, e, b, .098));
  const bas = parmak(.38, -.08, .02, -.75, [.27, .22, .17], .108);
  const buk = (e, k) => { e[0].rotation.x = -1.25 * k; e[1].rotation.x = -1.6 * k; e[2].rotation.x = -1.0 * k; };

  // Taşlar: işaret parmağından serçeye güç, uzay, gerçeklik, ruh; başparmakta zaman; el sırtında zihin
  const taslar = [], tas = (renk, x, y, z, r, ust = ic) => { const m = new THREE.MeshPhysicalMaterial({ color: renk, emissive: renk, emissiveIntensity: .12, roughness: .05, clearcoat: 1, flatShading: true }), g = new THREE.Group(); g.position.set(x, y, z); ust.add(g); ekle(new THREE.IcosahedronGeometry(r, 1).scale(1, 1.2, .6), m, 0, 0, 0, g); ekle(new THREE.TorusGeometry(r * 1.06, r * .26, 10, 32).scale(1, 1.2, 1), koyu, 0, 0, -.01, g); const h = hale(renk, r * 4.2, .5); h.position.z = .06; g.add(h); taslar.push([m, h]); };
  tas('#9a35e8', .3, .33, .19, .064); tas('#2f7bff', .1, .36, .195, .064); tas('#ff2a26', -.1, .355, .195, .064); tas('#ff8a1e', -.29, .32, .185, .064); tas('#26e06a', 0, .1, .11, .06, bas[0]); tas('#ffdf3a', 0, .02, .215, .105);
  const flas = hale('#fff6dd', 3, 1), isik = new THREE.PointLight('#ffe7b0', 0, 0, 1.2), sahne = new THREE.Group(), kiv = kivilcimlar({ sayi: 90, renk: '#ffcf7a', genis: 2.6, boy: 3.4, tane: 1.2 }); flas.position.set(0, .4, .5); isik.position.set(.2, .5, 1.4); sahne.add(flas, isik, kiv);
  let t = 0, yandi = 0; const SIK = 2.5;
  const a = acKapa({
    azHareket, hiz: 4,
    uygula(p, z, sn, acik) {
      t = azHareket ? (acik ? 9 : 0) : acik ? t + sn : 0;
      if (!acik) yandi = 0;
      while (sn && yandi < 6 && t > .2 + yandi * .26) ses.cal('onay', { guc: .3, hiz: .7 + .13 * yandi++ });
      if (sn && acik && t >= SIK && t - sn < SIK) { ses.cal('metal', { guc: 1, hiz: .8 }); ses.cal('patlama', { guc: .5, hiz: .6 }); }
      taslar.forEach(([m, h], i) => { const k = p * yumus(.2 + i * .26, .4 + i * .26, t); m.emissiveIntensity = .12 + k * (1.1 + .25 * Math.sin(z * 3 + i)); h.ayarla(k * .6); });
      const hazir = p * yumus(1.8, 2.4, t), sik = p * yumus(SIK - .05, SIK + .05, t), son = p * yumus(4, 5, t);
      buk(P[0], hazir * (.75 - .55 * son)); buk(P[1], hazir * (.72 - .52 * son)); buk(P[2], hazir * (.42 + .5 * sik - .75 * son)); buk(P[3], hazir * (.22 - .1 * son));
      bas[0].rotation.set(-.75 * hazir * (1 - son), 0, .5 * hazir * (1 - son)); bas[1].rotation.x = -.45 * hazir * (1 - sik * .6) * (1 - son); bas[2].rotation.x = -.3 * hazir * (1 - son);
      const f = t > SIK && !azHareket ? Math.exp(-(t - SIK) * 2.2) : 0; flas.ayarla(f * p, 1.4 + 2.4 * (1 - f)); isik.intensity = p * 1.2 * yumus(.2, 1.8, t) + 8 * f * p;
      kiv.ayarla(z * 3, p * yumus(SIK, SIK + 1, t)); ic.rotation.z = -.12 * hazir * (1 - son);
    },
  });
  return {
    nesne, sahne, yaricap: 1.42, durus: [0.08, -0.35, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#6a5a9a 0%,#352c5a 48%,#120e26 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#8a4a2a 0%,#401d2a 48%,#150a14 100%)',
    eylem: { ac: 'Şıklat', kapat: 'Geri al', not: 'Altı taş bir arada. Dengeyi bir şıklatma ayırır.', degistir: a.degistir },
    sesVer(d) { if (d) { ses.onYukle('onay', 'metal', 'patlama'); ses.cal('guc-ac', { guc: .5, hiz: .7 }); } else ses.cal('guc-kapat', { guc: .5 }); },
    guncelle: a.guncelle,
  };
}
