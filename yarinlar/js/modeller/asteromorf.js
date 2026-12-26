import * as THREE from 'three';
import { bedenKur, deri, bakisKur, damp } from '../beden.js';

export function kur({ kamera, veri, ses }) {
  // Düşünce: beyin kıvrımlarında dolaşan ışık dalgaları
  const m = deri({ puruz: .5, gozenek: 60, kabart: .6, parlak: .35, sizma: '#a06a20', sizmaGuc: .5,
    isilti: 'vec3(1.,.72,.25)*guc*smoothstep(.92,1.06,vIlk.y)*mix(.45,1.4,smoothstep(.95,.35,vAo))*(.35+2.6*pow(gr(vIlk*2.6+vec3(0.,-zaman*.55,zaman*.4)),3.))+vec3(1.,.9,.6)*guc*smoothstep(.95,1.08,vIlk.y)*1.6*pow(gr(vIlk*3.4+vec3(zaman*.5,3.,-zaman*.3)),7.)' });
  const b = bedenKur(veri, m), { k } = b, bak = bakisKur(b.gozler, kamera, { sinir: .42 }), u = m.userData.u;
  // tepedeki üç köşeli anten zarı ve ince duyargalar
  const S = new THREE.Shape(); S.moveTo(0, 0); S.quadraticCurveTo(-.03, .1, -.2, .27); S.lineTo(-.27, .31); S.lineTo(-.235, .36); S.lineTo(-.2, .3); S.quadraticCurveTo(0, .17, .2, .3); S.lineTo(.235, .36); S.lineTo(.27, .31); S.lineTo(.2, .27); S.quadraticCurveTo(.03, .1, 0, 0);
  const anten = new THREE.Mesh(new THREE.ExtrudeGeometry(S, { depth: .008, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 2, curveSegments: 16 }), new THREE.MeshStandardMaterial({ color: '#6d5c30', roughness: .6, side: THREE.DoubleSide }));
  anten.castShadow = true; anten.position.y = -.03; b.nokta.tepe.add(anten);
  const tel = new THREE.MeshStandardMaterial({ color: '#4a3d1e', roughness: .7 }); for (let i = 0; i < 12; i++) { const x = i % 2 ? 1 : -1, a = .5 + (i >> 1) * .17, e = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x * .22, -.08 - (i >> 1) * .035, .08), new THREE.Vector3(x * (.3 + .02 * i), .06, .1), new THREE.Vector3(x * (.3 + Math.sin(a) * .16), .02 + Math.cos(a) * .22, .06 - i * .01)); b.nokta.tepe.add(new THREE.Mesh(new THREE.TubeGeometry(e, 12, .0022, 5), tel)); }
  let ac = 0, hedef = 0, ug = null;
  const yildiz = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 260 }, () => new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 6))),
    new THREE.PointsMaterial({ color: '#dfe8ff', size: .055, sizeAttenuation: true, transparent: true, opacity: .8, depthWrite: false }));
  return {
    nesne: b.nesne, sahne: yildiz, yaricap: 1.42, durus: [.03, -.34, 0],
    zemin: 'radial-gradient(70vmax 46vmax at 84% 18%,#a08a3c 0,#5a4a22 34%,transparent 70%),radial-gradient(60vmax 40vmax at 8% 80%,#4a2f1c 0,transparent 70%),#14110a',
    zemin2: 'radial-gradient(60vmax 60vmax at 50% 34%,#d8b84a 0,#6a5220 38%,transparent 76%),#15100a',
    isik: { renk: '#fff2ea', guc: 2.8, arka: '#ffe08a', arkaGuc: 2.6 },
    eylem: { ac: 'Düşündür', kapat: 'Dinlendir', not: 'Gravitalleri yenip galaksiyi sessizce gözetim altına aldılar. Tanrılığa en çok yaklaşanlar onlardı.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ug?.dur(.6); ug = null; if (a) { ug = ses.ugultu({ teller: [['sine', 82.4, .4], ['sine', 123.5, .25], ['sine', 247.2, .12], ['sine', 370.4, .07], ['sine', 493, .04]], suz: 1200, titre: [.13, .35] }); ug.guc(.3, 1.2); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 1.5, sn); u.guc.value = ac; u.zaman.value = t; yildiz.rotation.y = t * .006;
      b.ag.position.y = -.12 + Math.sin(t * .5) * .04; b.ag.rotation.set(Math.sin(t * .37) * .05, 0, Math.sin(t * .29) * .05);
      k.bas.rotation.set(Math.sin(t * .6) * .03, Math.sin(t * .4) * .1, Math.sin(t * .31) * .04); anten.rotation.z = Math.sin(t * 1.1) * .05; anten.rotation.y = Math.sin(t * .7) * .25;
      k.govde.rotation.set(Math.sin(t * .45 - .6) * .03, 0, Math.sin(t * .33 - .6) * .03); k.kalca.rotation.set(Math.sin(t * .45 - 1.2) * .08, 0, Math.sin(t * .33 - 1.2) * .06);
      for (const [y, x] of [['L', 1], ['R', -1]]) { const s = i => Math.sin(t * .55 + x * .8 - i * .7);
        k['k1' + y].rotation.set(s(0) * .03 - ac * .5, 0, x * (s(.5) * .03 + ac * .28)); k['k2' + y].rotation.set(s(1) * .04 - ac * .7, 0, x * s(1.4) * .03); k['k3' + y].rotation.set(s(2) * .06 + ac * .5, 0, 0);
        k['u1' + y].rotation.set(s(.6) * .1, 0, x * s(1) * .06); k['u2' + y].rotation.x = .1 + s(1.6) * .14;
        for (let i = 0; i < 4; i++) { const q = Math.sin(t * (.8 + ac * .7) - i * .8 + x); k[`kp${i}${y}`].rotation.set(q * .05, 0, x * q * .05); k[`kq${i}${y}`].rotation.set(Math.sin(t * .9 - i * .7 + x) * (.1 + ac * .14), 0, x * q * .07); } }
      bak(sn);
      return true;
    },
  };
}
