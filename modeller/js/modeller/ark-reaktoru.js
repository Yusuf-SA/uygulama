import * as THREE from 'three';
import { torna, pahliKutu } from '../parca.js';

const TAU = Math.PI * 2, SARGI = 10;

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.rotation.x = Math.PI / 2; // parçalar yatık kurulur, yüzü kameraya döner
  nesne.add(ic);
  const mal = (color, roughness, metalness = 1) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const celik = mal('#b9bec4', 0.24), koyu = mal('#3c4046', 0.36), siyah = mal('#17181b', 0.5, 0.3), bakir = mal('#e08a4a', 0.26), altin = mal('#e2b25a', 0.24);
  const ekle = (g, m, kap = ic) => { const o = new THREE.Mesh(g, m); kap.add(o); return o; };

  // Işıklı camlar: sönükken koyu cam, çalışınca buz mavisi
  const sonuk = new THREE.Color('#15282e'), yanik = new THREE.Color(0.62, 0.95, 1), cam = new THREE.MeshBasicMaterial({ toneMapped: false });
  const camSicak = new THREE.MeshBasicMaterial({ toneMapped: false });

  // Dış gövde
  ekle(torna([[.86, -.15], [.98, -.15], [1.02, -.11], [1.02, -.05], [.99, -.03], [.99, .03], [1.02, .05], [1.02, .11], [.98, .15], [.9, .15], [.86, .11], [.86, -.15]], 128), koyu);
  ekle(torna([[.905, .15], [.905, .168], [.965, .168], [.965, .15]].reverse(), 128), celik);
  const vida = torna([[0, .185], [.02, .185], [.026, .178], [.026, .16]].reverse(), 6), vidaA = torna([[0, -.185], [.02, -.185], [.026, -.178], [.026, -.14]], 6);
  for (let i = 0; i < SARGI; i++) {
    const a = (i + .5) / SARGI * TAU;
    for (const [g, m] of [[vida, altin], [vidaA, celik]]) ekle(g, m).position.set(Math.sin(a) * .935, 0, Math.cos(a) * .935);
  }
  // Ana ışık halkası (iki yüzü de ışıklı) ve onu kesen bakır bobinler
  ekle(torna([[.56, -.06], [.86, -.06], [.86, .06], [.56, .06], [.56, -.06]], 128), cam);
  const govde = pahliKutu(.17, .22, .3, .02), tel = new THREE.TorusGeometry(1, .15, 6, 4, TAU).rotateZ(Math.PI / 4);
  const sarim = 8, teller = new THREE.InstancedMesh(tel, bakir, SARGI * sarim), M = new THREE.Matrix4(), D = new THREE.Object3D();
  for (let i = 0; i < SARGI; i++) {
    const a = i / SARGI * TAU, s = Math.sin(a), c = Math.cos(a);
    const g = ekle(govde, siyah);
    g.position.set(s * .71, 0, c * .71); g.rotation.y = a;
    for (let k = 0; k < sarim; k++) {
      const r = .595 + k * .033;
      D.position.set(s * r, 0, c * r); D.rotation.set(0, a, 0); D.scale.set(.135, .17, .1);
      teller.setMatrixAt(i * sarim + k, (D.updateMatrix(), M.copy(D.matrix)));
    }
    // Bobini gövdeye bağlayan iletken
    const kol = ekle(pahliKutu(.05, .035, .16, .008), altin);
    kol.position.set(s * .88, .165, c * .88); kol.rotation.y = a;
  }
  ic.add(teller);

  // Dönen iç halka: çentikli çelik rotor
  const rotor = new THREE.Group();
  ic.add(rotor);
  ekle(torna([[.45, -.1], [.54, -.1], [.555, -.085], [.555, .085], [.54, .1], [.45, .1], [.435, .085], [.435, -.085], [.45, -.1]], 96), celik, rotor);
  const dis = pahliKutu(.05, .05, .07, .01);
  for (let i = 0; i < 18; i++) for (const y of [.11, -.11]) {
    const a = i / 18 * TAU, o = ekle(dis, i % 3 ? koyu : altin, rotor);
    o.position.set(Math.sin(a) * .495, y, Math.cos(a) * .495); o.rotation.y = a;
  }
  // İç ışık halkası, kollar, çekirdek
  ekle(torna([[.24, -.04], [.435, -.04], [.435, .04], [.24, .04], [.24, -.04]], 96), camSicak);
  for (let i = 0; i < 3; i++) for (const y of [.055, -.055]) {
    const a = i / 3 * TAU, o = ekle(pahliKutu(.055, .035, .24, .008), koyu, rotor);
    o.position.set(Math.sin(a) * .34, y, Math.cos(a) * .34); o.rotation.y = a;
  }
  for (const r of [.3, .36]) for (const y of [.047, -.047]) ekle(new THREE.TorusGeometry(r, .006, 6, 72).rotateX(Math.PI / 2).translate(0, y, 0), koyu);
  ekle(torna([[.2, -.11], [.245, -.11], [.26, -.09], [.26, .09], [.245, .11], [.2, .11], [.2, -.11]], 72), celik);
  ekle(new THREE.SphereGeometry(.2, 40, 24).scale(1, .55, 1), camSicak);

  // Parıltı: kameraya dönük yumuşak ışık lekesi, yüz yana döndükçe azalır
  const u = { guc: { value: 0 } };
  const hale = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 v;varying float yuz,egim;varying vec2 yon;
      void main(){v=position.xy*1.75;vec3 n=normalize(normalMatrix*vec3(0.,1.,0.));yuz=abs(n.z);yon=length(n.xy)>1e-3?normalize(n.xy):vec2(1.,0.);
      vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);gl_Position=projectionMatrix*vec4(m.xyz+vec3(position.xy*1.75,0.),1.);}`,
    fragmentShader: `uniform float guc;varying vec2 v;varying float yuz,egim;varying vec2 yon;
      void main(){
        float a=dot(v,yon)/max(yuz,.22), b=dot(v,vec2(-yon.y,yon.x)), r=length(vec2(a,b)), d=length(v);
        float halka=exp(-pow((r-.71)/.13,2.))*.34, orta=exp(-r*r*16.)*.75, genis=exp(-d*d*1.9)*.34;
        gl_FragColor=vec4(mix(vec3(.25,.72,1.),vec3(.9,1.,1.),orta),((halka+orta)*(.25+.75*yuz)+genis)*guc*smoothstep(1.75,1.1,d));
      }`,
  }));
  hale.frustumCulled = false;
  hale.renderOrder = 2;
  ic.add(hale);
  const isiklar = [.55, -.55].map(y => { const l = new THREE.PointLight('#8fe6ff', 0, 0, 1.6); l.position.y = y; ic.add(l); return l; });

  let acik = false, guc = 0, sure = 0, donus = 0, ugultu = null;
  function uygula() {
    cam.color.lerpColors(sonuk, yanik, guc);
    camSicak.color.lerpColors(sonuk, new THREE.Color(0.86, 1, 1), guc);
    u.guc.value = guc;
    for (const l of isiklar) l.intensity = 2.6 * guc;
    rotor.rotation.y = donus;
  }
  uygula();
  return {
    nesne,
    yaricap: 1.08,
    durus: [0.18, -0.5, 0.05],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7a6a58 0%,#443a33 48%,#1c1816 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 42%,#1d6578 0%,#0d2f3c 48%,#040f15 100%)',
    eylem: {
      ac: 'Çalıştır', kapat: 'Kapat', not: 'Zırhı besleyen, avuç içi kadar güç kaynağı.',
      degistir(d) { acik = d; sure = 0; if (azHareket) { guc = +d; uygula(); } },
    },
    sesVer(d) {
      if (d) {
        ses.cal('guc-ac', { guc: 0.6, hiz: 0.8 });
        ugultu = ses.ugultu({ teller: [['sine', 60, .5], ['triangle', 120, .4], ['sine', 240.7, .2], ['sine', 480, .05]], suz: 700, titre: [2.2, .14] });
        ugultu.hiz(0.4, 0.001); ugultu.hiz(1, 0.5); ugultu.guc(0.3, 0.5);
      } else { ses.cal('guc-kapat', { guc: 0.6, hiz: 0.8 }); ugultu?.hiz(0.3, 0.3); ugultu?.dur(0.25); ugultu = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket || (!acik && !guc)) return false;
      sure += sn;
      // Açılırken iki kez teklemeyle yükselir, sonra hafifçe nabız gibi atar
      const hedef = !acik ? 0 : sure < .16 ? .55 : sure < .3 ? .12 : sure < .48 ? .7 : sure < .6 ? .3 : 0.95 + 0.05 * Math.sin(gecen * 3.1);
      guc = THREE.MathUtils.damp(guc, hedef, acik ? (sure < .6 ? 30 : 5) : 4, sn);
      if (!acik && guc < 0.004) guc = 0;
      donus += guc * 1.1 * sn;
      uygula();
      return true;
    },
  };
}
