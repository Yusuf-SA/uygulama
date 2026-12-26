import * as THREE from 'three';
import { bedenKur, deri, bakisKur, damp } from '../beden.js';

// Başın çevresinde açılan yıldız haritası: yıldızlar ve aralarındaki göç yolları
function harita() {
  const r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(42);
  const y = Array.from({ length: 90 }, () => { const a = r() * 6.283, u = .95 + r() * .75; return new THREE.Vector3(Math.cos(a) * u, (r() - .5) * .34 * (1.9 - u), Math.sin(a) * u); });
  const yol = [];
  y.forEach((p, i) => y.map((q, j) => [p.distanceTo(q), j]).sort((a, b) => a[0] - b[0]).slice(1, 3).forEach(([d, j]) => { if (j > i && d < .5) yol.push(p, y[j]); }));
  const u = { ac: { value: 0 }, zaman: { value: 0 }, olcek: { value: 1 } }, ortak = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u };
  const ac = 'uniform float ac,zaman,olcek;varying float g;vec3 yer(vec3 p){float u=length(p.xz);float t=smoothstep(0.,1.,ac*1.6-(u-.95)*.8);g=t;float a=(1.-t)*2.2;return mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a))*p*mix(.35,1.,t);}';
  const n = new THREE.Points(new THREE.BufferGeometry().setFromPoints(y), new THREE.ShaderMaterial({ ...ortak,
    vertexShader: ac + 'void main(){vec3 p=yer(position);g*=.65+.35*sin(zaman*2.+position.x*30.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=olcek*(.03+.05*fract(position.z*13.7))/gl_Position.w;}',
    fragmentShader: 'varying float g;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(.45,.8,1.),vec3(1.),exp(-d*7.)),(exp(-d*5.)-.007)*g*1.3);}' }));
  n.onBeforeRender = e => { u.olcek.value = e.domElement.height * 2; };
  const c = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(yol), new THREE.ShaderMaterial({ ...ortak,
    vertexShader: ac + 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(yer(position),1.);}',
    fragmentShader: 'varying float g;void main(){gl_FragColor=vec4(.45,.78,1.,.42*g*g);}' }));
  const grup = new THREE.Group(); grup.add(n, c); n.frustumCulled = c.frustumCulled = false;
  return { grup, u };
}

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .5, gozenek: 85, kabart: .5, parlak: .25, sizmaGuc: .6 }));
  const { k } = b, bak = bakisKur(b.gozler, kamera, { sinir: .4 }), h = harita();
  b.ag.position.y = .04; h.grup.position.y = .1; h.grup.scale.setScalar(.92); h.grup.rotation.set(.16, 0, .12);
  b.nesne.add(h.grup);
  let ac = 0, hedef = 0, ug = null;
  return {
    nesne: b.nesne, yaricap: 1.34, durus: [.02, -.42, 0],
    zemin: 'radial-gradient(46vmax 46vmax at 82% 22%,#e8a27a 0,#b0574a 30%,transparent 62%),linear-gradient(#3a2440,#7a3e4c 48%,#2c1b30 78%,#140d1a)',
    zemin2: 'radial-gradient(70vmax 60vmax at 50% 40%,#28558a 0,#17284f 45%,transparent 80%),#0a0e22',
    isik: { renk: '#ffe9d4', guc: 3, arka: '#7fb4ff', arkaGuc: 3 },
    eylem: { ac: 'Yıldızları aç', kapat: 'Yıldızları kapat', not: 'Bir galaksi dolusu gezegene yerleştiler ve yalnız olduklarını sandılar.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ug?.dur(.5); ug = null; if (a) { ses.cal('parilti', { guc: .5, hiz: .7 }); ug = ses.ugultu({ teller: [['sine', 110, .3], ['sine', 164.8, .2], ['sine', 220.7, .14], ['triangle', 329.6, .05]], suz: 900, titre: [.2, .3] }); ug.guc(.22, 1); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 1.8, sn); h.u.ac.value = ac; h.u.zaman.value = t; h.grup.visible = ac > .005; h.grup.rotation.y = t * .09;
      k.gogus.scale.set(1, 1 + Math.sin(t * 1.3) * .006, 1 + Math.sin(t * 1.3) * .014); k.gogus.rotation.y = Math.sin(t * .31) * .04;
      k.boyun.rotation.set(Math.sin(t * .6) * .02 - ac * .08, Math.sin(t * .37) * .1, 0);
      k.bas.rotation.set(Math.sin(t * .6 + 1) * .025 - ac * .12, Math.sin(t * .37 + .4) * .14, Math.sin(t * .29) * .04);
      for (const [y, x] of [['L', 1], ['R', -1]]) { k['kol' + y].rotation.set(Math.sin(t * .7 + x) * .02 - ac * .25, 0, x * ac * .3); k['onkol' + y].rotation.set(0, x * ac * .5, 0); k['el' + y].rotation.x = Math.sin(t * .9 + x) * .05; }
      bak(sn);
      return true;
    },
  };
}
