import * as THREE from 'three';
import { torna } from '../parca.js';

// Kesme taş: çokgen torna, her yüzey düz
function tas(kenar, en, boy, derin) {
  const g = torna([[0, -1], [.62, -.62], [1, -.08], [1, .06], [.72, .42], [.34, .52], [0, .52]], kenar).toNonIndexed();
  g.rotateX(Math.PI / 2).scale(en, boy, derin);
  g.computeVertexNormals();
  return g;
}
// Yaprak biçimli tel: dipten uca iki yay
function yaprak(boy, en, kiv = 0) {
  const n = [], K = 14;
  for (let i = 0; i <= K; i++) { const t = i / K; n.push([Math.sin(Math.PI * t ** .85) * en + kiv * t * t, t * boy]); }
  for (let i = K - 1; i > 0; i--) { const t = i / K; n.push([-Math.sin(Math.PI * t ** .85) * en + kiv * t * t, t * boy]); }
  return new THREE.CatmullRomCurve3(n.map(([x, y]) => new THREE.Vector3(x, y, 0.05 * Math.sin(Math.PI * y / boy))), true, 'catmullrom', 0.4);
}

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.position.y = -0.1;
  nesne.add(ic);
  const gumus = new THREE.MeshStandardMaterial({ color: '#dcdfe6', metalness: 1, roughness: 0.17 });
  // Kristal: arka yüzeyler ayna gibi, ön yüzeyler yarı saydam; ikisi arasında ışık kırılıyormuş gibi görünür
  const kristal = yon => new THREE.MeshPhysicalMaterial({
    color: yon ? '#f4f8ff' : '#cfdcf5', metalness: yon ? 0.85 : 1, roughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 420],
    flatShading: true, side: yon ? THREE.FrontSide : THREE.BackSide, transparent: !!yon, opacity: yon ? 0.42 : 1, emissive: '#9fc4ff', emissiveIntensity: 0,
  });
  const arka = kristal(0), on = kristal(1), taslar = [];
  const ekle = (g, m, x = 0, y = 0, z = 0, a = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.z = a; ic.add(o); return o; };
  const tasKoy = (g, x, y, z, a, b) => { ekle(g, arka, x, y, z, a); ekle(g, on, x, y, z, a).renderOrder = 1; taslar.push([x, y, z + .03, b]); };

  // Ortadaki büyük taş ve yuvası
  tasKoy(tas(10, .27, .31, .2), 0, 0, .1, 0, 1);
  ekle(new THREE.TorusGeometry(.285, .022, 10, 64).scale(1, 1.13, 1), gumus, 0, 0, .07);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; ekle(new THREE.SphereGeometry(.026, 12, 8), gumus, Math.sin(a) * .272, Math.cos(a) * .308, .1); }

  // Yıldız yaprakları: uzunlar arasında kısalar, alttaki en uzun
  const tel = (e, r) => new THREE.TubeGeometry(e, 90, r, 8, true);
  const N = 7, kucuk = tas(6, .052, .125, .06), minik = tas(8, .04, .04, .035);
  for (let i = 0; i < N; i++) {
    const a = Math.PI + i / N * Math.PI * 2, boy = .8 + .34 * Math.max(0, Math.cos(i / N * Math.PI * 2)) ** 2, s = Math.sin(a), c = Math.cos(a);
    const d = ekle(tel(yaprak(boy, .155), .019), gumus, s * .27, c * .3, .02, -a);
    ekle(tel(yaprak(boy * .66, .085), .011), gumus, s * .3, c * .33, .045, -a);
    const r = .3 + boy * .37;
    tasKoy(kucuk, s * r, c * (r + .02), .06, -a, .55);
    ekle(new THREE.SphereGeometry(.032, 14, 10), gumus, s * (.27 + boy), c * (.3 + boy), .02);
    // Aradaki ince dal: yana kıvrılan iki yaprakçık ve ucunda minik taş
    const b = a + Math.PI / N, S = Math.sin(b), C = Math.cos(b);
    for (const y of [1, -1]) ekle(tel(yaprak(.5, .055, y * .13), .0105), gumus, S * .28, C * .31, .01, -b);
    tasKoy(minik, S * .62, C * .64, .05, 0, .4);
    ekle(new THREE.TorusGeometry(.046, .009, 8, 24), gumus, S * .62, C * .64, .045);
    d.updateMatrix();
  }
  // Askı ve zincir
  ekle(torna([[.03, 0], [.05, .02], [.05, .1], [.03, .12]], 24), gumus, 0, 1.0, .02);
  ekle(new THREE.TorusGeometry(.075, .017, 10, 32), gumus, 0, 1.17, .02);
  const halka = new THREE.TorusGeometry(.036, .0095, 6, 18).scale(1, 1.45, 1), M = new THREE.Object3D(), adet = 2 * 52;
  const zincir = new THREE.InstancedMesh(halka, gumus, adet);
  for (const y of [1, -1]) {
    const e = new THREE.CatmullRomCurve3([[.03, 1.22, .02], [.26, 1.33, .0], [.62, 1.45, -.08], [1.15, 1.7, -.3], [1.8, 2.1, -.6], [2.7, 2.9, -.9]].map(([x, h, z]) => new THREE.Vector3(x * y, h, z)));
    for (let i = 0; i < 52; i++) {
      const t = (i + .3) / 52, yonu = e.getTangentAt(t);
      M.position.copy(e.getPointAt(t));
      M.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), yonu);
      M.rotateY(i % 2 * Math.PI / 2);
      M.updateMatrix();
      zincir.setMatrixAt((y > 0 ? 0 : 52) + i, M.matrix);
    }
  }
  ic.add(zincir);

  // Taşlardan çıkan yıldız ışıltıları: hep kameraya dönük, her biri kendi ritminde
  const isilti = new THREE.BufferGeometry();
  isilti.setAttribute('position', new THREE.Float32BufferAttribute(taslar.flatMap(([x, y, z]) => [x, y, z]), 3));
  isilti.setAttribute('buyuk', new THREE.Float32BufferAttribute(taslar.map(t => t[3]), 1));
  const u = { guc: { value: 0 }, zaman: { value: 0 }, olcek: { value: 1 } };
  const yildiz = new THREE.Points(isilti, new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float olcek,zaman,guc;attribute float buyuk;varying float s;varying float b;
      void main(){b=buyuk;s=buyuk>.9?.92+.08*sin(zaman*1.7):pow(.5+.5*sin(zaman*(1.1+fract(position.x*7.7))+position.y*31.),3.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=min(olcek*(buyuk>.9?1.9:.55)*(.5+.5*guc)/gl_Position.w,1000.);}`,
    fragmentShader: `uniform float guc;varying float s,b;
      void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=length(p);
      float isin=1.5*(exp(-abs(p.x)*30.)*exp(-abs(p.y)*3.)+exp(-abs(p.y)*30.)*exp(-abs(p.x)*3.));
      vec2 q=mat2(.7071,-.7071,.7071,.7071)*p;isin+=.45*(exp(-abs(q.x)*52.)*exp(-abs(q.y)*6.)+exp(-abs(q.y)*52.)*exp(-abs(q.x)*6.));
      float h=exp(-r*r*(b>.9?6.:16.))*.5+exp(-r*r*60.)*.6;
      gl_FragColor=vec4(mix(vec3(.62,.78,1.),vec3(1.),clamp(isin+h*.5,0.,1.)),min((isin*.9+h)*s*guc*smoothstep(1.,.7,r),1.));}`,
  }));
  yildiz.frustumCulled = false;
  yildiz.renderOrder = 4;
  yildiz.onBeforeRender = r => { u.olcek.value = r.domElement.height * 2; };
  ic.add(yildiz);
  const isik = new THREE.PointLight('#cfe0ff', 0, 0, 1.5);
  isik.position.set(0, 0, .75);
  ic.add(isik);

  let acik = false, p = 0, ezgi = null;
  function uygula(z) {
    u.zaman.value = z;
    u.guc.value = 0.16 + 0.84 * p; // sönükken de taşlar arada ışıldar
    arka.emissiveIntensity = 0.32 * p; on.emissiveIntensity = 0.28 * p;
    isik.intensity = 1.5 * p;
  }
  uygula(1);
  return {
    nesne,
    yaricap: 1.42,
    durus: [0.06, -0.38, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#77718f 0%,#3f3b54 48%,#181622 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#6f86b4 0%,#2c3d62 48%,#0d1424 100%)',
    eylem: {
      ac: 'Işıldat', kapat: 'Işığı söndür', not: 'Arwen, ölümsüzlüğünden vazgeçip Aragorn’a verdi.',
      degistir(d) { acik = d; if (azHareket) { p = +d; uygula(1); } },
    },
    sesVer(d) {
      if (d) {
        ses.cal('parilti', { guc: 0.7, hiz: 0.8 });
        ezgi = ses.ugultu({ teller: [['sine', 261.6, .3], ['sine', 392, .26], ['sine', 523.6, .2], ['sine', 659.6, .14], ['sine', 987.8, .06]], suz: 2600, titre: [0.23, .35] });
        ezgi.guc(0.11, 1.1);
      } else { ezgi?.dur(0.6); ezgi = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      p = THREE.MathUtils.damp(p, +acik, 2.6, sn);
      uygula(gecen);
      return true;
    },
  };
}
