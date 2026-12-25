import * as THREE from 'three';
import { bedenKur, deri, bakisKur, damp } from '../beden.js';

export function kur({ kamera, veri, ses }) {
  // Düşünce: beyin kıvrımlarında dolaşan ışık dalgaları
  const m = deri({ puruz: .4, gozenek: 60, kabart: .5, parlak: .6, sizma: '#a03a70', sizmaGuc: .5,
    isilti: 'vec3(.25,.62,1.)*guc*smoothstep(.15,.45,vIlk.y)*mix(.45,1.4,smoothstep(.95,.35,vAo))*(.35+2.6*pow(gr(vIlk*2.6+vec3(0.,-zaman*.55,zaman*.4)),3.))+vec3(1.,.55,.85)*guc*smoothstep(.2,.5,vIlk.y)*1.6*pow(gr(vIlk*3.4+vec3(zaman*.5,3.,-zaman*.3)),7.)' });
  const b = bedenKur(veri, m), { k } = b, bak = bakisKur(b.gozler, kamera, { sinir: .42 }), u = m.userData.u;
  b.ag.position.y = .28;
  let ac = 0, hedef = 0, ug = null;
  const yildiz = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 260 }, () => new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 6))),
    new THREE.PointsMaterial({ color: '#dfe8ff', size: .055, sizeAttenuation: true, transparent: true, opacity: .8, depthWrite: false }));
  return {
    nesne: b.nesne, sahne: yildiz, yaricap: 1.75, durus: [.06, -.5, 0],
    zemin: 'radial-gradient(70vmax 46vmax at 84% 18%,#3f7f8c 0,#1f4660 34%,transparent 70%),radial-gradient(60vmax 40vmax at 8% 80%,#5a3570 0,transparent 70%),#0b1226',
    zemin2: 'radial-gradient(60vmax 60vmax at 50% 34%,#3a6fc0 0,#23337a 38%,transparent 76%),#0a0d28',
    isik: { renk: '#fff2ea', guc: 2.8, arka: '#6fd0ff', arkaGuc: 3.4 },
    eylem: { ac: 'Düşündür', kapat: 'Dinlendir', not: 'Gravitalleri yenip galaksiyi sessizce gözetim altına aldılar. Tanrılığa en çok yaklaşanlar onlardı.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ug?.dur(.6); ug = null; if (a) { ug = ses.ugultu({ teller: [['sine', 82.4, .4], ['sine', 123.5, .25], ['sine', 247.2, .12], ['sine', 370.4, .07], ['sine', 493, .04]], suz: 1200, titre: [.13, .35] }); ug.guc(.3, 1.2); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 1.5, sn); u.guc.value = ac; u.zaman.value = t; yildiz.rotation.y = t * .006;
      b.ag.position.y = .28 + Math.sin(t * .5) * .04; b.ag.rotation.set(Math.sin(t * .37) * .05, 0, Math.sin(t * .29) * .05);
      k.govde.rotation.set(Math.sin(t * .45 - .6) * .07, 0, Math.sin(t * .33 - .6) * .08); k.kalca.rotation.set(.12 + Math.sin(t * .45 - 1.2) * .1, 0, Math.sin(t * .33 - 1.2) * .1);
      for (const [y, x] of [['L', 1], ['R', -1]]) for (const [h, f] of [['k', 0], ['u', 2]]) {
        const s = i => Math.sin(t * .55 + f + x * .8 - i * .7);
        k[h + '1' + y].rotation.set(s(0) * .14 - ac * (h === 'k' ? .5 : 0), 0, x * (s(.5) * .12 + ac * .25)); k[h + '2' + y].rotation.set(s(1) * .2 - ac * (h === 'k' ? .5 : .1), 0, x * s(1.4) * .1); k[h + '3' + y].rotation.set(s(2) * .3, 0, x * s(2.3) * .15);
        for (let i = 0; i < 4; i++) { k[`${h}p${i}${y}`].rotation.set(Math.sin(t * .9 - i * .6 + f) * .2, 0, x * (i - 1.5) * (.1 + ac * .12)); k[`${h}q${i}${y}`].rotation.x = Math.sin(t * .9 - i * .6 + f - .8) * .3; }
      }
      bak(sn);
      return true;
    },
  };
}
