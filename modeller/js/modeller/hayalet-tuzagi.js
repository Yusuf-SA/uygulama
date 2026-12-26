import * as THREE from 'three';
import { ekleyici, pahliKutu, torna, boru, egriTorna, cizimDoku, hale, kivilcimlar, birKez, yumus } from '../parca.js';

export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const siyah = new THREE.MeshPhysicalMaterial({ color: '#25272b', roughness: .45, metalness: .4, clearcoat: .3 }), gri = new THREE.MeshStandardMaterial({ color: '#8d9298', metalness: .8, roughness: .35 }), lastik = new THREE.MeshStandardMaterial({ color: '#151617', roughness: .85 }), kir = new THREE.MeshPhysicalMaterial({ color: '#c3202a', emissive: '#ff1c1c', emissiveIntensity: .15, roughness: .2, clearcoat: 1 }), sari = new THREE.MeshPhysicalMaterial({ color: '#f2c12b', emissive: '#ffb400', emissiveIntensity: .1, roughness: .2, clearcoat: 1 });
  const serit = cizimDoku(512, 1024, (c, w, h) => { c.fillStyle = '#f0b81f'; c.fillRect(0, 0, w, h); c.fillStyle = '#17181a'; for (let i = -3; i < 10; i++) { c.beginPath(); c.moveTo(0, i * 150); c.lineTo(w, i * 150 - w * .7); c.lineTo(w, i * 150 - w * .7 + 75); c.lineTo(0, i * 150 + 75); c.fill(); } c.globalAlpha = .25; for (let i = 0; i < 130; i++) { c.fillStyle = i % 2 ? '#6b5a2a' : '#000'; c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 26, 2); } }), seritM = new THREE.MeshPhysicalMaterial({ map: serit, roughness: .45, clearcoat: .3 });
  // Gövde: üstü açık kasa
  for (const s of [-1, 1]) ekle(pahliKutu(.12, .42, 1.7, .025), siyah, s * .39, 0, 0); for (const s of [-1, 1]) ekle(pahliKutu(.88, .42, .22, .025), siyah, 0, 0, s * .76); ekle(pahliKutu(.88, .08, 1.7, .02), siyah, 0, -.19, 0);
  const icM = new THREE.MeshBasicMaterial({ color: '#0a0a0c' }); ekle(new THREE.PlaneGeometry(.68, 1.32).rotateX(-Math.PI / 2), icM, 0, -.1, 0);
  // Kapaklar
  const kap = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .345, .215, 0); ic.add(g); ekle(pahliKutu(.345, .03, 1.34, .008), siyah, -s * .172, 0, 0, g); ekle(new THREE.PlaneGeometry(.335, 1.32).rotateX(-Math.PI / 2), seritM, -s * .172, .0165, 0, g); ekle(new THREE.CylinderGeometry(.022, .022, 1.34, 14).rotateX(Math.PI / 2), gri, 0, 0, 0, g); return g; });
  // Tekerlekler, yan düğmeler, arka panel, tutamak, kablo
  for (const x of [-1, 1]) for (const z of [-.62, .62]) { ekle(torna([[0, -.06], [.13, -.06], [.15, -.04], [.15, .04], [.13, .06], [0, .06]], 36).rotateZ(Math.PI / 2), lastik, x * .52, -.17, z); ekle(torna([[0, .06], [.07, .06], [.05, .08], [0, .08]], 28).rotateZ(-x * Math.PI / 2), gri, x * .52, -.17, z); }
  for (const x of [-1, 1]) { for (let i = 0; i < 4; i++) ekle(torna([[0, 0], [.045, 0], [.045, .03], [.03, .045], [0, .045]], 24).rotateZ(-x * Math.PI / 2), i === 1 ? kir : gri, x * .45, .06, -.36 + i * .24); ekle(pahliKutu(.03, .1, .5, .008), gri, x * .455, -.08, 0); }
  ekle(pahliKutu(.5, .2, .06, .015), gri, 0, .02, .87); const led = [-.15, 0, .15].map((x, i) => ekle(new THREE.SphereGeometry(.035, 20, 14), (i === 1 ? sari : kir).clone(), x, .05, .905)); ekle(pahliKutu(.36, .035, .02, .006), siyah, 0, -.04, .905);
  ekle(boru([[-.2, .2, .82], [-.2, .42, .84], [0, .46, .85], [.2, .42, .84], [.2, .2, .82]], .035, 40), siyah); ekle(boru([[0, -.05, -.86], [0, -.08, -1.05], [.2, -.3, -1.15], [.5, -.32, -1.05], [.7, -.32, -.75]], .028, 50), lastik); ekle(pahliKutu(.18, .1, .3, .03), siyah, .74, -.28, -.6);
  // Işık konisi
  const koni = ekle(new THREE.CylinderGeometry(1, .5, 1, 56, 1, true).translate(0, .5, 0), new THREE.ShaderMaterial({ uniforms: { guc: { value: 0 }, zaman: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float k;varying vec2 u;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz)));gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform float guc,zaman;varying float k;varying vec2 u;void main(){float s=.75+.25*sin(u.x*50.+zaman*4.)*sin(u.y*14.-zaman*10.);gl_FragColor=vec4(mix(vec3(1.,.95,.7),vec3(.7,.85,1.),u.y),pow(k,1.3)*(1.-u.y)*.75*s*guc);}' }), 0, .12, 0); koni.renderOrder = 3;
  // Hayalet: uçuşan etekli, yeşilimsi
  const hay = new THREE.Group(); ic.add(hay); const hm = new THREE.MeshPhysicalMaterial({ color: '#b9ffb0', emissive: '#4dff6a', emissiveIntensity: .35, transparent: true, opacity: .82, roughness: .3, side: THREE.DoubleSide }), hg = egriTorna([[.42, -.55], [.36, -.35], [.33, -.05], [.33, .2], [.24, .42], [0, .5]], 60, 30), hp = hg.attributes.position, h0 = hp.array.slice(); ekle(hg, hm, 0, 0, 0, hay);
  const kara = new THREE.MeshBasicMaterial({ color: '#0d2414' }); for (const x of [-.12, .12]) ekle(new THREE.SphereGeometry(.055, 20, 14).scale(1, 1.4, .5), kara, x, .2, .29, hay); ekle(new THREE.SphereGeometry(.09, 24, 16).scale(1, 1.25, .5), kara, 0, .0, .315, hay); const kollar = [-1, 1].map(s => { const o = ekle(new THREE.CapsuleGeometry(.07, .22, 8, 18), hm, s * .38, .06, .08, hay); o.rotation.z = s * 1.1; return o; });
  const h = hale('#fff0b0', 1, .4), isik = new THREE.PointLight('#fff2c0', 0, 0, 1.2), kiv = kivilcimlar({ sayi: 60, renk: '#d8ffb8', genis: 2, boy: 2.6, tane: 1.1 }); h.position.y = isik.position.y = .3; isik.position.z = .4; ic.add(h, isik);
  const model = { nesne, sahne: kiv, yaricap: 1.16, durus: [0.42, -0.6, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#7d6f86 0%,#3f364a 48%,#16121c 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#2f6a52 0%,#123328 48%,#04110c 100%)' };
  let kapandi = false; const KAP = .78;
  const e = birKez({
    sure: 4.6, eylemKapat,
    uygula(t, sn, z) {
      if (!t) kapandi = false;
      const ac = yumus(.02, .1, t) * (1 - yumus(KAP - .02, KAP, t)), cek = yumus(.36, KAP - .03, t), gor = yumus(.0, .1, t), y = yumus(0, .1, t) * yumus(1, .92, t);
      kap[0].rotation.z = 1.9 * ac; kap[1].rotation.z = -1.9 * ac; icM.color.setRGB(.04 + ac, .04 + .95 * ac, .05 + .7 * ac); koni.visible = ac > .01; koni.scale.set(.55 + .25 * ac, 1.75 * ac + .01, .8 + .2 * ac); koni.material.uniforms.guc.value = ac; koni.material.uniforms.zaman.value = z; h.ayarla(ac * .6); isik.intensity = 5 * ac;
      hay.visible = t > 0 && t < KAP - .02; if (hay.visible) { const a = cek * 11 + z * .6, r = .28 * (1 - cek) + .12 * Math.sin(cek * Math.PI), s = (1 - cek ** 3 * .92) * gor; hay.position.set(Math.sin(a) * r, 1.2 - 1.2 * cek ** 1.6 + .06 * Math.sin(z * 3), Math.cos(a) * r); hay.scale.set(s * (1 - .4 * cek), s * (1 + .9 * cek * (1 - cek) * 2), s * (1 - .4 * cek)); hay.rotation.set(0, cek * 14, .15 * Math.sin(z * 4)); for (let i = 0; i < hp.count; i++) { const Y = h0[i * 3 + 1], k = Math.max(0, .1 - Y) / .65, A = Math.atan2(h0[i * 3], h0[i * 3 + 2]); hp.setY(i, Y + .07 * k * Math.sin(A * 7 + z * 5)); } hp.needsUpdate = true; kollar.forEach((o, i) => { o.rotation.x = .5 * Math.sin(z * 9 + i * 2); }); }
      if (t > KAP && !kapandi) { kapandi = true; ses.cal('metal', { guc: 1, hiz: .8 }); ses.cal('elektrik', { guc: .5, hiz: 1.2 }); }
      const son = t > KAP ? 1 : 0; led.forEach((o, i) => { o.material.emissiveIntensity = .15 + (son ? 1.4 * +(Math.sin(z * 9 + i) > 0) : ac * .8); }); ic.position.y = -.72 * y + (son ? .02 * Math.sin(z * 60) * Math.exp(-(t - KAP) * 25) : 0); model.yaricap = 1.16 + .62 * y; kiv.ayarla(z * 4, ac * .8);
    },
  });
  model.eylem = azHareket ? undefined : { ac: 'Tuzağı aç', kapat: 'Yakalıyor…', not: 'Sakın doğrudan tuzağın ışığına bakma!', degistir: e.degistir };
  model.sesVer = d => { if (d) { ses.onYukle('metal', 'elektrik'); ses.cal('kapi', { guc: .6, hiz: 1.3 }); ses.cal('guc-alani', { guc: .6, gecikme: .3 }); ses.cal('itis', { guc: .5, hiz: .6, gecikme: 1.4 }); } };
  model.guncelle = e.guncelle;
  return model;
}
