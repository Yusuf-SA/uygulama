import * as THREE from 'three';
import { purus, kivilcimlar, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), damar = purus(256, 6, 5);
  damar.repeat.set(1, .35);
  // Gövde: elle yontulmuş; sap kabuklu ve boğumlu, uca doğru incelir
  const N = 200, g = new THREE.CylinderGeometry(1, 1, 1, 40, N, false), p = g.attributes.position;
  const kalin = y => { // y: 0 dip, 1 uç
    if (y < .3) { const k = y / .3; return .082 - .018 * k + .016 * Math.sin(k * 9 + .6) * (1 - k * .4) + .02 * Math.exp(-((k - .97) ** 2) * 260) + .018 * Math.exp(-((k - .02) ** 2) * 300); }
    return .056 - .034 * ((y - .3) / .7) ** .9 + .006 * Math.exp(-((y - .47) ** 2) * 9000) + .004 * Math.exp(-((y - .68) ** 2) * 9000);
  };
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + .5, a = Math.atan2(p.getZ(i), p.getX(i)), r0 = Math.hypot(p.getX(i), p.getZ(i));
    const kabuk = y < .29 ? .010 * Math.sin(a * 5 + y * 60) * Math.sin(a * 3 - y * 95) : .0018 * Math.sin(a * 4 + y * 30);
    const r = r0 * (kalin(y) + kabuk), e = .018 * Math.sin(y * 5.2);
    p.setXYZ(i, Math.cos(a) * r + e, (y - .5) * 2.9, Math.sin(a) * r);
  }
  g.computeVertexNormals();
  const renk = new Float32Array(p.count * 3), c = new THREE.Color(), A = new THREE.Color('#5b2f18'), B = new THREE.Color('#9a5f33');
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 2.9 + .5; c.lerpColors(A, B, THREE.MathUtils.smoothstep(y, .24, .36)); renk.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  nesne.add(new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .48, bumpMap: damar, bumpScale: 2.4, clearcoat: .35, clearcoatRoughness: .4 })));

  const uc = new THREE.Group(); uc.position.set(.0, 1.47, 0); nesne.add(uc);
  const buyuk = hale('#9fd0ff', 1.15), kucuk = hale('#ffffff', .28, .9), isik = new THREE.PointLight('#cfe6ff', 0, 0, 1.3);
  uc.add(buyuk, kucuk, isik);
  const zerre = kivilcimlar({ sayi: 60, renk: '#cfe8ff', genis: 2.4, boy: 3, tane: 1 });
  let parlama = 0;
  const a = acKapa({
    azHareket, hiz: 3.2,
    uygula(p, z, sn, acik) {
      parlama = acik ? parlama * Math.exp(-3 * sn) : 0;
      const t = p * (1 + .06 * Math.sin(z * 7) + .04 * Math.sin(z * 17));
      buyuk.ayarla(t * .95 + parlama * .6, 1.15 + parlama * .9); kucuk.ayarla(t * 1.4, .28 + parlama * .2);
      isik.intensity = 5 * t + 9 * parlama;
      zerre.ayarla(z * 1.4, p * .8);
    },
  });
  return {
    nesne, sahne: zerre, yaricap: 1.5, durus: [0.12, 0.4, -0.72],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#80553f 0%,#4a2d25 48%,#1f1210 100%)',
    zemin2: 'radial-gradient(90% 60% at 55% 34%,#39507a 0%,#17223d 46%,#070b18 100%)',
    eylem: { ac: 'Lumos', kapat: 'Nox', not: 'Çobanpüskülü ağacından, özünde anka tüyü var.', degistir(d) { if (d && !azHareket) parlama = 1; a.degistir(d); } },
    sesVer(d) { if (d) { ses.cal('sihir', { guc: .6 }); ses.cal('parilti', { guc: .4, hiz: 1.2 }); } else ses.cal('guc-kapat', { guc: .3, hiz: 1.4 }); },
    guncelle: a.guncelle,
  };
}
