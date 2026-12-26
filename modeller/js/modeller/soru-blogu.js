import * as THREE from 'three';
import { ekleyici, pahliKutu, torna, egriTorna, levha, cizimDoku, kivilcimlar, birKez, yumus } from '../parca.js';

export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const P = (color, ek) => new THREE.MeshPhysicalMaterial({ color, roughness: .28, clearcoat: .8, ...ek }), sari = P('#f2a51e', { roughness: .6, clearcoat: .12 }), krem = P('#fff1c9'), beyaz = P('#f7f7f5'), kir = P('#d92525'), altin = new THREE.MeshStandardMaterial({ color: '#ffcf3a', metalness: .9, roughness: .2, emissive: '#c07a00', emissiveIntensity: .25 }), siyah = P('#1a1410'), ten = P('#f6d9ad', { roughness: .5 });
  // Blok: dört yüzünde kabarık soru işareti, köşelerde perçin
  const blok = new THREE.Group(); ic.add(blok); const K = 1.24, y = K / 2; ekle(pahliKutu(K, K, K, .09), sari, 0, 0, 0, blok);
  const soru = new THREE.Shape(); { const s = soru, R = .26, r = .13; s.moveTo(-R, .13); s.absarc(0, .15, R, Math.PI, -.9, true); s.quadraticCurveTo(.075, -.12, .072, -.2); s.lineTo(-.072, -.2); s.quadraticCurveTo(-.075, -.07, .06, .02); s.absarc(0, .15, r, -.75, Math.PI, false); s.lineTo(-r, .13); s.closePath(); }
  const sg = levha(soru, .07, .014), ng = levha([[-.075, -.29], [.075, -.29], [.075, -.42], [-.075, -.42]], .07, .014);
  for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.rotation.y = i * Math.PI / 2; blok.add(g); ekle(sg, beyaz, 0, .02, y + .012, g); ekle(ng, beyaz, 0, .02, y + .012, g); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ekle(torna([[.055, 0], [.055, .02], [.04, .035], [0, .038]], 24).rotateX(Math.PI / 2), krem, a * .46, b * .46, y - .002, g); }
  // Altın: üstünde kabartma yıldız
  const para = new THREE.Group(); ic.add(para); ekle(torna([[0, -.035], [.24, -.035], [.28, -.055], [.31, -.035], [.31, .035], [.28, .055], [.24, .035], [0, .035]], 56).rotateX(Math.PI / 2), altin, 0, 0, 0, para); const yil = levha(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? .075 : .17; return [Math.cos(a) * r, Math.sin(a) * r]; }), .1, .012); ekle(yil, altin, 0, 0, 0, para);
  // Mantar
  const man = new THREE.Group(); ic.add(man); const ben = cizimDoku(1024, 512, (c, w, h) => { c.fillStyle = '#d92525'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(w / 2, h * -.02, w, h * .2, 0, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(w * (.125 + i * .25), h * .62, w * .068, h * .2, 0, 0, 7); c.fill(); } }), sap = new THREE.MeshPhysicalMaterial({ map: ben, roughness: .28, clearcoat: .8 });
  ekle(egriTorna([[.2, 0], [.44, .02], [.52, .14], [.47, .34], [.3, .49], [0, .54]], 72), sap, 0, .16, 0, man).rotation.y = Math.PI / 4; ekle(torna([[0, .14], [.44, .185]].reverse(), 56), krem, 0, 0, 0, man); ekle(egriTorna([[0, -.16], [.26, -.15], [.31, -.05], [.29, .1], [.25, .2]], 56), ten, 0, .05, 0, man); for (const s of [-1, 1]) ekle(new THREE.SphereGeometry(.04, 18, 14).scale(1, 2, .6), siyah, s * .1, .08, .29, man);
  // Toz: çıkışta dağılan küçük yıldızlar
  const kiv = kivilcimlar({ sayi: 70, renk: '#ffe08a', genis: 2.6, boy: 3, tane: 1.6 });
  const model = { nesne, sahne: kiv, yaricap: 1.18, durus: [0.2, -0.5, 0], zemin: 'radial-gradient(100% 70% at 50% 42%,#4f8fe0 0%,#2458a0 46%,#0d274f 100%)', zemin2: 'radial-gradient(100% 70% at 50% 42%,#3fa06a 0%,#1c5c42 46%,#082a20 100%)' };
  let kac = 0; const ANLAR = [.04, .42, .97];
  const vur = (t, b, s = .07) => t > b && t < b + s ? Math.sin((t - b) / s * Math.PI) : 0;
  const e = birKez({
    sure: 5, eylemKapat,
    uygula(t, sn, z) {
      if (!t) kac = 0;
      while (t && kac < 2 && t >= ANLAR[kac]) { ses.cal('pat', { guc: .9, hiz: .8 }); if (!kac) { ses.cal('onay', { guc: .5, hiz: 1.6, gecikme: .05 }); ses.cal('onay', { guc: .5, hiz: 2.1, gecikme: .16 }); } else ses.cal('yay', { guc: .5, hiz: .8, gecikme: .1 }); kac++; }
      const k = yumus(0, .05, t) * yumus(1, .94, t), v = vur(t, .04) + vur(t, .42); ic.position.y = -.5 * k; blok.position.y = .2 * v; blok.scale.set(1 + .06 * v, 1 - .05 * v, 1 + .06 * v);
      // Para fırlar, döner, düşerken söner
      const p = (t - .05) / .26; para.visible = p > 0 && p < 1; if (para.visible) { para.position.y = .35 + 1.35 * Math.sin(Math.min(1, p * 1.05) * Math.PI * .72); para.rotation.y = p * 26; para.scale.setScalar(Math.min(1, (1 - p) * 7)); }
      // Mantar bloğun içinden yükselir, zıplar, küçülüp kaybolur
      const m = yumus(.44, .56, t), zip = t > .58 && t < .9 ? Math.abs(Math.sin((t - .58) / .32 * Math.PI * 3)) : 0, q = yumus(.97, .9, t); man.visible = m > .01 && q > .01; if (man.visible) { man.position.y = -.25 + 1.05 * m + .3 * zip; const s = Math.max(.01, q) * (.75 + .25 * m); man.scale.set(s * (1 - .06 * zip), s * (1 + .1 * zip), s * (1 - .06 * zip)); man.rotation.y = zip * .2; }
      model.yaricap = 1.18 + .42 * k; kiv.ayarla(z * 5, k * .8);
    },
  });
  model.eylem = azHareket ? undefined : { ac: 'Bloğa vur', kapat: 'Bakalım ne çıkacak…', not: 'Altından zıpla, kafanı vur, ödülünü al!', degistir: e.degistir };
  model.sesVer = d => { if (d) ses.onYukle('pat', 'onay', 'yay'); };
  model.guncelle = e.guncelle;
  return model;
}
