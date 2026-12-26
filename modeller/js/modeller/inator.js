import * as THREE from 'three';
import { ekleyici, torna, pahliKutu, boru, cubuk, cizimDoku, hale, kivilcimlar, KALEM, kalemYukle, acKapa } from '../parca.js';

await kalemYukle();
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.12; nesne.add(ic);
  const mor = new THREE.MeshPhysicalMaterial({ color: '#6b4fa0', roughness: .35, clearcoat: .6, metalness: .2 }), celik = new THREE.MeshStandardMaterial({ color: '#b5bac2', metalness: .95, roughness: .28 }), koyu = new THREE.MeshStandardMaterial({ color: '#34343f', metalness: .6, roughness: .45 }), sari = new THREE.MeshPhysicalMaterial({ color: '#f2bd2c', roughness: .4, clearcoat: .5 }), kirmizi = new THREE.MeshPhysicalMaterial({ color: '#d6242c', emissive: '#ff2018', emissiveIntensity: .15, roughness: .2, clearcoat: 1 }), cam = new THREE.MeshPhysicalMaterial({ color: '#7dff6a', emissive: '#4bff34', emissiveIntensity: .3, roughness: .05, transparent: true, opacity: .75, clearcoat: 1 });
  // Ayaklık
  ekle(torna([[0, -1.02], [.3, -1.02], [.34, -.98], [.3, -.92], [.12, -.86], [.09, -.6], [.09, -.34], [0, -.34]], 48), koyu);
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5; ekle(cubuk([Math.sin(a) * .1, -.8, Math.cos(a) * .1], [Math.sin(a) * .72, -1.04, Math.cos(a) * .72], .045, .035), celik); ekle(torna([[0, 0], [.1, 0], [.11, .03], [.06, .07], [0, .08]], 28), koyu, Math.sin(a) * .74, -1.1, Math.cos(a) * .74); }
  // Baş: namlu +z yönünde
  const bas = new THREE.Group(); ic.add(bas);
  for (const x of [-1, 1]) { ekle(pahliKutu(.06, .5, .3, .02), celik, x * .36, -.2, -.1, bas); ekle(torna([[0, 0], [.12, 0], [.12, .05], [.06, .08], [0, .08]], 32).rotateZ(-x * Math.PI / 2), sari, x * .39, 0, -.1, bas); }
  ekle(pahliKutu(.78, .07, .3, .02), celik, 0, -.42, -.1, bas);
  const t = (p, m, u = bas) => ekle(torna(p, 56).rotateX(Math.PI / 2), m, 0, 0, 0, u);
  t([[0, -.78], [.16, -.76], [.28, -.66], [.34, -.48], [.34, .16], [.3, .24], [.2, .3], [.2, .3], [0, .3]], mor); t([[.345, -.36], [.365, -.35], [.365, -.29], [.345, -.28]], sari); t([[.345, .04], [.365, .05], [.365, .11], [.345, .12]], sari);
  t([[.1, .28], [.1, 1.02], [.13, 1.06], [.2, 1.22], [.23, 1.24], [.23, 1.27], [.17, 1.26], [.09, 1.06], [0, 1.04]], celik);
  // Namlu halkaları gittikçe küçülür
  const halka = [.42, .58, .74, .9].map((z, i) => { const m = kirmizi.clone(); m.color.set('#ff4fd0'); m.emissive.set('#ff30c8'); const o = ekle(new THREE.TorusGeometry(.225 - i * .028, .032, 14, 48), m, 0, 0, z, bas); return o; });
  const uc = ekle(new THREE.SphereGeometry(.075, 24, 18), cam.clone(), 0, 0, 1.2, bas); uc.material.color.set('#ff9ae8'); uc.material.emissive.set('#ff40d0');
  // Üstte yeşil tüpler, anten, yandan borular; arkada kocaman düğme ve kol
  for (const x of [-.13, .13]) { ekle(new THREE.CapsuleGeometry(.06, .22, 8, 20), cam, x, .42, -.2, bas); ekle(torna([[0, .24], [.075, .24], [.075, .31], [0, .31]], 24), koyu, x, 0, -.2, bas); ekle(torna([[0, .5], [.05, .5], [.075, .53], [.07, .58], [0, .6]], 24), koyu, x, 0, -.2, bas); }
  ekle(cubuk([0, .3, -.52], [0, .72, -.62], .012), celik, 0, 0, 0, bas); const top = ekle(new THREE.SphereGeometry(.05, 20, 14), kirmizi, 0, .74, -.625, bas);
  for (const x of [-1, 1]) ekle(boru([[x * .3, .12, -.55], [x * .46, .26, -.3], [x * .42, .24, .1], [x * .2, .1, .34]], .026, 40), x > 0 ? sari : koyu, 0, 0, 0, bas);
  ekle(torna([[0, 0], [.13, 0], [.14, .03], [.12, .05], [0, .05]], 36).rotateX(-Math.PI / 2), koyu, 0, 0, -.76, bas); const dugme = ekle(torna([[0, 0], [.09, 0], [.09, .05], [.07, .08], [0, .09]], 36).rotateX(-Math.PI / 2), kirmizi, 0, 0, -.8, bas);
  // Yan tabela
  const ad = cizimDoku(1024, 230, (c, w, h) => { c.fillStyle = '#f2bd2c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#34343f'; c.lineWidth = 16; c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = '#34343f'; c.textAlign = 'center'; c.font = `138px ${KALEM}`; c.fillText('KÜÇÜLT-İNATÖR', w / 2, 162, w - 80); });
  const tabela = new THREE.Group(); tabela.position.y = -.7; tabela.position.z = .16; ic.add(tabela); ekle(pahliKutu(.92, .23, .03, .008), koyu, 0, 0, -.01, tabela); ekle(new THREE.PlaneGeometry(.9, .2), new THREE.MeshStandardMaterial({ map: ad, roughness: .5 }), 0, 0, .008, tabela);
  // Işın: iç içe silindir, üstünde akan halkalar
  const isinM = new THREE.ShaderMaterial({ uniforms: { zaman: { value: 0 }, guc: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying vec2 u;varying float k;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz)));gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform float zaman,guc;varying vec2 u;varying float k;void main(){float s=.5+.5*sin(u.y*42.-zaman*30.+u.x*12.566);float d=pow(k,1.5)*(.45+.55*s)*smoothstep(0.,.25,u.y);gl_FragColor=vec4(mix(vec3(1.,.2,.8),vec3(1.),pow(k,6.)*.7),d*guc);}' });
  const isin = ekle(new THREE.CylinderGeometry(.075, .42, 4.5, 40, 1, true).rotateX(Math.PI / 2).rotateY(Math.PI).translate(0, 0, 3.45), isinM, 0, 0, 0, bas); isin.renderOrder = 4;
  const dal = Array.from({ length: 5 }, () => { const o = ekle(new THREE.TorusGeometry(1, .035, 8, 48), new THREE.MeshBasicMaterial({ color: '#ff8fe6', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, 0, bas); o.renderOrder = 4; return o; });
  const h = hale('#ff40d0', .75, .7), isik = new THREE.PointLight('#ff50d8', 0, 0, 1.2); h.position.z = isik.position.z = 1.25; bas.add(h, isik);
  const kiv = kivilcimlar({ sayi: 70, renk: '#ff8fe6', genis: 3, boy: 2.6, tane: 1.1 });
  let ug = null, gecti = 0, atildi = false;
  const a = acKapa({
    azHareket, hiz: 2.2,
    uygula(p, z, sn, acik) {
      gecti = acik ? gecti + sn : 0;
      const at = acik ? (azHareket ? 1 : THREE.MathUtils.smoothstep(gecti, 1.1, 1.3)) : p * .3 * THREE.MathUtils.smoothstep(p, .3, 1);
      if (acik && sn && gecti > 1.1 && !atildi) { atildi = true; ses.cal('isin', { guc: .4, hiz: .7 }); } if (!acik) atildi = false;
      halka.forEach((o, i) => { o.material.emissiveIntensity = .15 + p * 1.8 * Math.max(0, Math.sin(z * 10 - i * 1.2)) ** 2; });
      uc.material.emissiveIntensity = .3 + 2 * p; cam.emissiveIntensity = .3 + p * (.8 + .4 * Math.sin(z * 9)); kirmizi.emissiveIntensity = .15 + p * (Math.sin(z * 12) > 0 ? 1.4 : .2); top.scale.setScalar(1 + .15 * p * Math.sin(z * 12)); dugme.position.z = -.8 + .045 * Math.min(1, p * 4);
      isinM.uniforms.zaman.value = z; isinM.uniforms.guc.value = at * .85; isin.visible = at > .01;
      dal.forEach((o, i) => { const k = (z * .9 + i / 5) % 1; o.visible = at > .05; o.position.z = 1.3 + k * 3.6; o.scale.setScalar(.12 + k * .42); o.material.opacity = at * (1 - k) * .8; });
      h.ayarla(p * .35 + at * .55); isik.intensity = p * 2 + at * 5; kiv.ayarla(z * 4, p * .8);
      bas.rotation.set(-.12 * p, .2 * Math.sin(z * .8) * p, 0); bas.position.set(.006 * Math.sin(z * 71) * p, .006 * Math.sin(z * 83) * p, -.05 * at);
    },
  });
  return {
    nesne, sahne: kiv, yaricap: 1.42, durus: [0.16, -0.72, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7d8a9a 0%,#434c5c 48%,#171b25 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#7a2a78 0%,#371140 48%,#110418 100%)',
    eylem: { ac: 'Ateşle', kapat: 'Kendini imha et', not: 'İşte karşınızda! Üç eyaletin tamamını ele geçirecek icat.', degistir: a.degistir },
    sesVer(d) { ug?.dur(.3); ug = null; if (d) { ses.onYukle('isin'); ses.cal('guc-ac', { guc: .5, hiz: .8 }); ug = ses.ugultu({ teller: [['sawtooth', 70, .4], ['square', 140, .15], ['sine', 420, .25]], suz: 1100, titre: [13, .3] }); ug.hiz(.4, .001); ug.hiz(1.4, 1.2); ug.guc(.24, .4); } else { ses.cal('patlama', { guc: .45, hiz: 1.2 }); } },
    guncelle: a.guncelle,
  };
}
