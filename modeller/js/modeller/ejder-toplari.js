import * as THREE from 'three';
import { ekleyici, kesitler, levha, cizimDoku, hale, kivilcimlar, boru, yumus, acKapa } from '../parca.js';
import { Simsek, kir } from '../simsek.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  // Toplar: içindeki kırmızı yıldızlar turuncu camın ardından görünür
  const cam = new THREE.MeshPhysicalMaterial({ color: '#ff9a1f', transparent: true, opacity: .48, roughness: .04, clearcoat: 1, emissive: '#ff7a00', emissiveIntensity: .12, depthWrite: false }), dip = new THREE.MeshStandardMaterial({ color: '#ffa62e', emissive: '#e05a00', emissiveIntensity: .35, roughness: .5, side: THREE.BackSide }), yilM = new THREE.MeshStandardMaterial({ color: '#d3141c', emissive: '#c00c10', emissiveIntensity: .4, roughness: .35 });
  const yg = levha(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? .42 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; }), .3, .06), D = [[], [[0, 0]], [[-.1, .06], [.1, -.06]], [[0, .12], [-.12, -.07], [.12, -.07]], [[-.1, .1], [.1, .1], [-.1, -.1], [.1, -.1]], [[0, 0], [-.13, .1], [.13, .1], [-.1, -.13], [.1, -.13]], [[-.11, .13], [.11, .13], [-.13, -.02], [.13, -.02], [-.07, -.16], [.09, -.15]], [[0, 0], [0, .17], [.15, .08], [.15, -.09], [0, -.17], [-.15, -.09], [-.15, .08]]];
  const R = .34, toplar = Array.from({ length: 7 }, (_, i) => { const g = new THREE.Group(); ic.add(g); ekle(new THREE.SphereGeometry(R * .985, 40, 28), dip, 0, 0, 0, g); D[i + 1].forEach(([x, y]) => ekle(yg, yilM, x, y, .06, g).scale.setScalar(i ? .062 : .1)); ekle(new THREE.SphereGeometry(R, 48, 32), cam, 0, 0, 0, g).renderOrder = 1; const h = hale('#ffb43a', .75, 0); g.add(h); return { g, h }; });

  // Ejder: ışığın içinden kıvrılarak yükselen yeşil gövde
  const ejder = new THREE.Group(); ic.add(ejder);
  const pul = cizimDoku(256, 256, (c, w) => { c.fillStyle = '#2f9a3f'; c.fillRect(0, 0, w, w); for (let j = -1; j < 9; j++) for (let i = -1; i < 9; i++) { c.beginPath(); c.arc((i + (j % 2 ? .5 : 0)) * 32 + 16, j * 32, 19, 0, Math.PI); c.fillStyle = (i + j) % 3 ? '#3fb350' : '#38a848'; c.fill(); c.strokeStyle = '#1c6a2b'; c.lineWidth = 3; c.stroke(); } }); pul.wrapS = pul.wrapT = THREE.RepeatWrapping;
  const yes = new THREE.MeshPhysicalMaterial({ map: pul, roughness: .45, clearcoat: .4, emissive: '#1a7a30', emissiveIntensity: .25 }), duz = new THREE.MeshPhysicalMaterial({ color: '#3cae4c', roughness: .45, clearcoat: .4, emissive: '#1a7a30', emissiveIntensity: .25 }), karin = new THREE.MeshPhysicalMaterial({ color: '#e8cf8a', roughness: .5, emissive: '#8a6a20', emissiveIntensity: .2 }), boynuz = new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: .6 }), gozM = new THREE.MeshBasicMaterial({ color: '#ff2a1a' });
  const yol = []; for (let i = 0; i <= 60; i++) { const t = i / 60, a = -1.2 + t * 9.6, r = .32 + .5 * Math.sin(Math.min(1, t * 1.25) * Math.PI * .62) * (1 - .35 * t); yol.push(new THREE.Vector3(Math.sin(a) * r, -.2 + t * 2.05, Math.cos(a) * r - .12 * t)); } yol.push(new THREE.Vector3(yol[60].x * .7, 2.0, yol[60].z + .2), new THREE.Vector3(0, 2.02, .75));
  const egri = new THREE.CatmullRomCurve3(yol), N = 360, KN = 14, kal = t => .125 * Math.min(1, .16 + t * 3.2) * (1 - .12 * t), fr = egri.computeFrenetFrames(N, false), yer = [], uv = [], yuz = [], sirtN = [];
  const ust = new THREE.Vector3(), yan = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= N; i++) { egri.getPointAt(i / N, P); yan.crossVectors(Y, fr.tangents[i]).normalize(); ust.crossVectors(fr.tangents[i], yan).normalize(); const k = kal(i / N); for (let j = 0; j <= KN; j++) { const a = j / KN * 6.283; yer.push(P.x + (yan.x * Math.sin(a) + ust.x * Math.cos(a)) * k, P.y + (yan.y * Math.sin(a) + ust.y * Math.cos(a)) * k, P.z + (yan.z * Math.sin(a) + ust.z * Math.cos(a)) * k); uv.push(j / KN * 3, i / N * 28); if (i < N && j < KN) { const q = i * (KN + 1) + j; yuz.push(q, q + 1, q + KN + 1, q + 1, q + KN + 2, q + KN + 1); } } if (i % 9 === 4 && i < N - 8) sirtN.push([P.clone(), ust.clone(), fr.tangents[i].clone(), k]); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); gg.setIndex(yuz); gg.computeVertexNormals(); yes.side = THREE.DoubleSide; ekle(gg, yes, 0, 0, 0, ejder);
  const dik = new THREE.InstancedMesh(new THREE.ConeGeometry(.3, 1, 5).translate(0, .5, 0), duz, sirtN.length), M = new THREE.Object3D(); sirtN.forEach(([p, u, t, k], i) => { M.position.copy(p).addScaledVector(u, k * .8); M.quaternion.setFromUnitVectors(Y, u.clone().addScaledVector(t, -.6).normalize()); M.scale.set(k * .9, k * 1.15, k * .9); M.updateMatrix(); dik.setMatrixAt(i, M.matrix); }); ejder.add(dik);
  // Baş
  const bas = new THREE.Group(); bas.position.set(0, 2.03, .72); bas.scale.setScalar(1.45); ejder.add(bas); const O = (z, w, a, u) => Array.from({ length: 16 }, (_, i) => { const q = i / 16 * 6.283, s = Math.sin(q); return [Math.cos(q) * w, s > 0 ? s * u : -s * a, z]; });
  ekle(kesitler([O(-.12, .1, -.09, .1), O(0, .155, -.09, .14), O(.1, .15, -.05, .13), O(.2, .1, -.03, .07), O(.34, .085, -.03, .06), O(.42, .09, -.03, .085), O(.47, .05, -.02, .05)], true), duz, 0, 0, 0, bas); const cene = ekle(kesitler([O(-.05, .1, -.07, .0), O(.12, .1, -.07, .0), O(.3, .07, -.05, .0), O(.4, .03, -.03, .0)], true), karin, 0, -.035, .02, bas); cene.rotation.x = .2;
  for (const s of [-1, 1]) {
    ekle(new THREE.SphereGeometry(.03, 16, 12), gozM, s * .098, .085, .16, bas); const ks = ekle(new THREE.CapsuleGeometry(.018, .1, 6, 10), duz, s * .1, .13, .16, bas); ks.rotation.set(1.3, 0, s * -.4); ekle(new THREE.SphereGeometry(.026, 14, 10), duz, s * .045, .075, .42, bas);
    ekle(boru([[s * .07, .12, 0], [s * .13, .27, -.1], [s * .2, .42, -.2]], .022, 16), boynuz, 0, 0, 0, bas); ekle(boru([[s * .13, .27, -.1], [s * .22, .31, -.14], [s * .28, .38, -.12]], .016, 12), boynuz, 0, 0, 0, bas); ekle(boru([[s * .06, .05, .42], [s * .2, .1, .5], [s * .34, -.02, .46], [s * .42, -.2, .34]], .009, 24), duz, 0, 0, 0, bas);
    for (let i = 0; i < 4; i++) { const o = ekle(new THREE.ConeGeometry(.035, .16, 6), duz, s * .14, .04 - i * .04, -.08, bas); o.rotation.set(-1.1, 0, s * -.9); } for (let i = 0; i < 4; i++) ekle(new THREE.ConeGeometry(.012, .05, 6).rotateX(Math.PI), karin, s * (.085 - i * .006), -.045, .2 + i * .055, bas);
  }
  const sim = new Simsek(300), isik = new THREE.PointLight('#ffcf6a', 0, 0, 1.2), sahne = new THREE.Group(), kiv = kivilcimlar({ sayi: 110, renk: '#ffd76a', genis: 3, boy: 4.4, tane: 1.4 }), h = hale('#ffc23a', 2, .5); sim.position.z = -1.4; isik.position.set(0, .3, 1.2); sahne.add(sim, isik, kiv, h);
  const model = { nesne, sahne, durus: [0.2, -0.15, 0], yaricap: 1.3, zemin: 'radial-gradient(90% 60% at 50% 45%,#5aa0c8 0%,#28607f 48%,#0c2636 100%)', zemin2: 'radial-gradient(90% 60% at 50% 55%,#6a5a2a 0%,#24281f 45%,#06080a 100%)' };
  let t = 0, son = 0, cak = 0, don = 0;
  const a = acKapa({
    azHareket, hiz: 2.2,
    uygula(p, z, sn, acik) {
      t = azHareket ? (acik ? 9 : 0) : acik ? t + sn : Math.max(0, Math.min(t, 4) - sn * 2.6); const cik = yumus(1.0, 3.6, t), y = yumus(.8, 2.4, t); don += sn * (.15 + 1.5 * p * (1 - .75 * cik));
      toplar.forEach(({ g, h }, i) => { const r = i === 6 ? 0 : .7, q = i * Math.PI / 3 + don, dag = 1 - p; g.position.set(Math.sin(q) * r * (1 + .06 * dag), (i === 6 ? .0 : .03 * Math.sin(z * 2 + i)) * p + (i === 6 ? 0 : .13 * dag * (i % 2 ? 1 : -1)) - .55 * y + (i === 6 ? .1 * dag : 0), Math.cos(q) * r * (1 + .06 * dag)); g.rotation.y = i === 6 ? 0 : q; h.ayarla(p * (.2 + .1 * Math.sin(z * 4 + i * .9))); });
      cam.emissiveIntensity = .12 + .16 * p; dip.emissiveIntensity = .35 + .2 * p; ejder.visible = cik > .005; gg.setDrawRange(0, Math.floor(N * cik) * KN * 6); dik.count = Math.floor(sirtN.length * cik); const bt = yumus(.86, 1, cik); bas.visible = bt > .01; bas.scale.setScalar(1.75 * bt + .001); cene.rotation.x = .2 + .08 * Math.sin(z * 2); bas.rotation.set(.04 * Math.sin(z * 1.4), .18 * Math.sin(z * .9), 0); ejder.position.y = -.72 + .02 * Math.sin(z * 1.2);
      if (acik && sn && t > .6 && t - son > 1.5) { son = t; cak = 1; sim.temizle(); const x = (Math.random() - .5) * 2.6; sim.cizgi(kir(new THREE.Vector3(x, 2.6, 0), new THREE.Vector3(x + (Math.random() - .5) * 1.2, -.6, 0), 1, 5), .05); if (Math.random() < .5) ses.cal('gok-gurultusu', { guc: .35 }); } if (!acik) son = 0; cak *= Math.exp(-5 * sn);
      sim.material.uniforms.guc.value = cak * p; sim.visible = cak * p > .02; isik.intensity = p * 3 + cak * 3 * p; h.position.y = -.5 * y; h.ayarla(p * (.16 + .3 * (1 - cik))); kiv.ayarla(z * 5, p); model.yaricap = 1.3 + .5 * y; ic.position.y = -.42 * y;
    },
  });
  let ug = null;
  model.eylem = { ac: 'Ejderi çağır', kapat: 'Dağıt', not: 'Yedisi bir araya geldi. Dileğini söyle!', degistir: a.degistir };
  model.sesVer = d => { ug?.dur(.5); ug = null; if (d) { ses.onYukle('gok-gurultusu'); ses.cal('sihir', { guc: .6, hiz: .7 }); ses.cal('gok-gurultusu', { guc: .6, gecikme: .8 }); ug = ses.ugultu({ teller: [['sine', 65, .5], ['sawtooth', 98, .2], ['sine', 196, .2]], suz: 500, titre: [2.4, .35] }); ug.guc(.3, 1); } else ses.cal('guc-kapat', { guc: .5 }); };
  model.guncelle = a.guncelle;
  return model;
}
