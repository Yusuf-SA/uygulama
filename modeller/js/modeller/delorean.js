import * as THREE from 'three';
import { ekleyici, yandan, levha, cubuk, boru, pahliKutu, cizimDoku, hale, kivilcimlar, acKapa, purus } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), kasa = new THREE.Group(), ekle = ekleyici(kasa);
  ic.position.y = -.5; nesne.add(ic); ic.add(kasa);
  const firca = purus(256, 4, 4); firca.repeat.set(.6, 9);
  const celik = new THREE.MeshPhysicalMaterial({ color: '#d3d6da', metalness: 1, roughness: .36, roughnessMap: firca, anisotropy: .5 }), koyu = new THREE.MeshStandardMaterial({ color: '#1e2023', roughness: .6 }), gri = new THREE.MeshStandardMaterial({ color: '#6b7076', metalness: .7, roughness: .4 });
  const cam = new THREE.MeshPhysicalMaterial({ color: '#12171c', roughness: .05, metalness: .3, clearcoat: 1 });
  const isikM = (c, g = 0) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: g, roughness: .3 });
  const EN = 1.16;
  // Üstü daralan kama gövde
  const daralt = (g, y0, k) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - Math.max(0, p.getY(i) - y0) * k)); g.computeVertexNormals(); return g; };
  ekle(yandan([[-1.42, .2], [1.4, .2], [1.46, .3], [1.44, .4], [-1.46, .43], [-1.47, .3]], EN, .03), koyu);
  ekle(daralt(yandan([[-1.47, .4], [1.45, .38], [1.43, .5], [1.3, .54], [.58, .67], [-1.36, .72], [-1.46, .66]], EN + .02, .03), .5, .28), celik);
  // Kabin: koyu cam, çelik tavan ve direkler
  const kabin = [[.66, .655], [.02, 1.0], [-.48, 1.01], [-1.3, .73]];
  ekle(daralt(yandan(kabin, EN - .06, .02), .64, .85), cam);
  const ustEn = EN / 2 - .2;
  ekle(yandan([[.05, .99], [-.5, 1.0], [-.5, 1.03], [.05, 1.02]], ustEn * 2 + .07, .012), celik);
  for (const x of [-1, 1]) {
    ekle(cubuk([x * .52, .66, .62], [x * (ustEn + .025), 1.005, .03], .02), celik); ekle(cubuk([x * .525, .71, -.6], [x * (ustEn + .02), 1.005, -.44], .05, .045, 4), celik);
    ekle(cubuk([x * .525, .72, -1.24], [x * (ustEn + .02), 1.01, -.48], .026), celik);
    // Kapı çizgileri, yan şerit, mavi zaman bobini
    ekle(pahliKutu(.012, .024, 2.72, .003), koyu, x * (EN / 2 + .008), .47, 0);
    for (const z of [.52, -.5]) ekle(pahliKutu(.01, .24, .012, .002), koyu, x * (EN / 2 + .003), .58, z);
    ekle(pahliKutu(.014, .03, .12, .004), koyu, x * (EN / 2 + .006), .56, -.38);
    ekle(pahliKutu(.05, .05, .1, .012), koyu, x * .6, .7, .5);
  }
  // Ön: ızgara, dört far, tampon; arka: ızgaralı stoplar
  const far = isikM('#fff3cf', .15), stop = isikM('#d3231c', .15), mavi = isikM('#38b6ff', .1);
  ekle(pahliKutu(EN - .06, .13, .03, .008), koyu, 0, .44, 1.45);
  for (const x of [-1, 1]) for (const k of [.27, .43]) ekle(pahliKutu(.13, .085, .02, .008), far, x * k, .445, 1.465);
  for (let i = 0; i < 4; i++) ekle(pahliKutu(.32, .008, .01, .002), gri, 0, .4 + i * .027, 1.468);
  ekle(pahliKutu(EN - .06, .17, .03, .008), koyu, 0, .55, -1.465);
  for (const x of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ekle(pahliKutu(.085, .06, .02, .006), stop, x * (.27 + i * .098), .515 + j * .072, -1.482);
  const plaka = new THREE.MeshStandardMaterial({ map: cizimDoku(512, 220, (c, w, h) => { c.fillStyle = '#f0ead6'; c.fillRect(0, 0, w, h); c.fillStyle = '#c33a2a'; c.fillRect(0, 0, w, 52); c.fillStyle = '#23407c'; c.fillRect(0, h - 26, w, 26); c.fillStyle = '#1b2f63'; c.font = '700 118px "Alegreya Sans", sans-serif'; c.textAlign = 'center'; c.fillText('OUTATIME', w / 2, 160, w - 30); }), roughness: .5 });
  const pl = ekle(new THREE.PlaneGeometry(.3, .13), plaka, 0, .545, -1.4835); pl.rotation.y = Math.PI;
  // Motor kapağı: panjurlar, iki reaktör bacası, kablolar, füzyon kabı
  const kapak = new THREE.Group(); kapak.position.set(0, .76, -1.12); kapak.rotation.x = -.3; kasa.add(kapak);
  ekle(pahliKutu(.86, .05, .6, .015), koyu, 0, 0, 0, kapak);
  for (const x of [-1, 1]) {
    const b = new THREE.Group(); b.position.set(x * .25, .13, -.1); b.rotation.x = .28; kapak.add(b);
    ekle(pahliKutu(.3, .26, .4, .03), gri, 0, 0, 0, b); ekle(pahliKutu(.24, .2, .03, .008), koyu, 0, 0, -.2, b);
    for (let i = 0; i < 5; i++) ekle(pahliKutu(.24, .014, .05, .003), gri, 0, -.08 + i * .04, -.212, b).rotation.x = .5;
    for (let i = 0; i < 4; i++) ekle(pahliKutu(.31, .27, .018, .004), koyu, 0, 0, -.12 + i * .08, b);
    ekle(boru([[x * .4, .08, .2], [x * .5, .16, -.02], [x * .46, .08, -.24]], .022, 24), koyu, 0, 0, 0, kapak);
    ekle(boru([[x * .3, .02, .3], [x * .4, .1, .42], [x * .46, .05, .62]], .016, 24), new THREE.MeshStandardMaterial({ color: x > 0 ? '#b3372a' : '#c9a227', roughness: .5 }), 0, 0, 0, kapak);
  }
  ekle(new THREE.CylinderGeometry(.075, .085, .16, 24), new THREE.MeshPhysicalMaterial({ color: '#f1f1ee', roughness: .3, clearcoat: .5 }), 0, .1, .08, kapak); ekle(new THREE.CylinderGeometry(.05, .075, .05, 24), koyu, 0, .2, .08, kapak); ekle(new THREE.TorusGeometry(.08, .01, 8, 24).rotateX(Math.PI / 2), mavi, 0, .1, .08, kapak);
  // Gövdeyi saran ışıklı şeritler
  for (const x of [-1, 1]) { ekle(pahliKutu(.022, .03, 1.24, .006), mavi, x * (EN / 2 + .012), .315, 0); ekle(boru([[x * .59, .43, 1.36], [x * .5, .57, 1.27], [x * .49, .665, .7]], .013, 30), mavi); }
  ekle(boru([[-.5, .565, 1.27], [0, .575, 1.27], [.5, .565, 1.27]], .012, 20), mavi);

  // Tekerlekler: uçarken yere yatar ve itici olur
  const teker = [], lastik = new THREE.TorusGeometry(.185, .07, 16, 48).rotateY(Math.PI / 2).scale(1.25, 1, 1), jant = new THREE.CylinderGeometry(.15, .15, .1, 40).rotateZ(Math.PI / 2);
  for (const z of [.92, -.9]) for (const x of [-1, 1]) {
    ekle(new THREE.CylinderGeometry(.285, .285, .24, 40, 1).rotateZ(Math.PI / 2), koyu, x * .468, .27, z);
    const kol = new THREE.Group(); kol.position.set(x * .6, .25, z); ic.add(kol); teker.push([kol, x]);
    ekle(lastik, koyu, 0, 0, 0, kol); ekle(jant, celik, 0, 0, 0, kol);
    for (let i = 0; i < 12; i++) { const f = ekle(pahliKutu(.02, .1, .014, .003).translate(0, .085, 0), gri, x * .055, 0, 0, kol); f.rotation.x = i / 12 * 6.283; }
    ekle(new THREE.CylinderGeometry(.035, .035, .13, 20).rotateZ(Math.PI / 2), gri, 0, 0, 0, kol);
    const h = hale('#ff9a3c', .42, .5); h.position.x = -x * .17; kol.add(h); kol.userData.h = h;
  }
  const altIsik = new THREE.PointLight('#ff9a4a', 0, 0, 1.3); altIsik.position.set(0, -.3, 0); ic.add(altIsik);
  const zerre = kivilcimlar({ sayi: 90, renk: '#7fd0ff', genis: 3.4, boy: 2.4, tane: 1.1 });
  let motor = null;
  const a = acKapa({
    azHareket, hiz: 1.5,
    uygula(p, z) {
      const kat = THREE.MathUtils.smoothstep(p, .15, .8), yuk = THREE.MathUtils.smoothstep(p, 0, .6);
      ic.position.y = -.5 + .3 * yuk + .035 * Math.sin(z * 1.6) * yuk; ic.rotation.set(-.05 * yuk + .025 * Math.sin(z * 1.1) * yuk, 0, .04 * Math.sin(z * .8) * yuk);
      for (const [k, x] of teker) { k.rotation.z = x * kat * Math.PI / 2; k.position.x = x * (.6 + .1 * kat); k.position.y = .25 - .02 * kat; k.userData.h.ayarla(kat * (.8 + .15 * Math.sin(z * 23 + k.position.z * 9))); }
      altIsik.intensity = 3 * kat; mavi.emissiveIntensity = .1 + 2.2 * p * (.75 + .25 * Math.sin(z * 11)); far.emissiveIntensity = .15 + 1.6 * p; stop.emissiveIntensity = .15 + 1.3 * p;
      zerre.ayarla(z * 2, p * .7);
    },
  });
  return {
    nesne, sahne: zerre, yaricap: 1.68, durus: [0.26, 0.66, 0],
    zemin: 'radial-gradient(100% 70% at 50% 42%,#a9805c 0%,#5d4438 46%,#251a1a 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 40%,#3a5c9c 0%,#1f2450 46%,#090a1e 100%)',
    eylem: { ac: 'Havalandır', kapat: 'Yere indir', not: 'Gideceğimiz yerde yola ihtiyacımız yok.', degistir: a.degistir },
    sesVer(d) {
      motor?.dur(.5); motor = null; ses.cal('guc-ac', { guc: .5, hiz: d ? .7 : .5 });
      if (d) { ses.cal('elektrik', { guc: .3, gecikme: .4 }); motor = ses.dongu('uzay-motoru', .8); motor.guc(.45, .8); motor.hiz(1.3, 2); }
    },
    guncelle: a.guncelle,
  };
}
