import * as THREE from 'three';
import { torna, pahliKutu } from '../parca.js';

const AGIZ = 0.8, BOY = 4, KALIN = 0.052; // namlu ağzı, bıçak boyu, bıçak yarıçapı

function kabza() {
  const k = new THREE.Group();
  const celik = new THREE.MeshStandardMaterial({ color: '#d5d8dc', metalness: 1, roughness: 0.2 });
  const koyu = new THREE.MeshStandardMaterial({ color: '#4c4f55', metalness: 1, roughness: 0.34 });
  const siyah = new THREE.MeshStandardMaterial({ color: '#141416', metalness: 0.1, roughness: 0.5 });
  const pirinc = new THREE.MeshStandardMaterial({ color: '#e0aa4e', metalness: 1, roughness: 0.22 });
  const kirmizi = new THREE.MeshStandardMaterial({ color: '#c4140f', metalness: 0, roughness: 0.25 });
  const ekle = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); k.add(o); return o; };

  ekle(torna([[0, -.9], [.105, -.9], [.13, -.875], [.13, -.82], [.112, -.8], [.112, -.77], [.135, -.755], [.15, -.74], [.15, -.3],
    [.166, -.285], [.166, -.235], [.15, -.22], [.15, .335], [.14, .35], [.108, .385], [.092, .4], [.092, .535], [.11, .55],
    [.168, .585], [.176, .6], [.176, .64], [.16, .655], [.16, .8], [.176, .815], [.176, .87], [.162, .9], [.115, .9], [.1, .87], [.085, .78], [0, .78]]), celik);
  // Kavrama şeritleri
  const serit = pahliKutu(.05, .4, .036, .01);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    ekle(serit, siyah, Math.sin(a) * .16, -.52, Math.cos(a) * .16).rotation.y = a;
  }
  // Boyundaki pirinç halkalar ve namlu olukları
  for (const y of [.425, .467, .509]) ekle(torna([[.09, y - .013], [.106, y - .011], [.11, y], [.106, y + .011], [.09, y + .013]]), pirinc);
  const oluk = pahliKutu(.03, .1, .02, .006);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2;
    ekle(oluk, siyah, Math.sin(a) * .157, .727, Math.cos(a) * .157).rotation.y = a;
  }
  // Kelepçe, düğmeler, askı halkası
  ekle(torna([[.15, -.1], [.17, -.09], [.17, .15], [.15, .16]]), koyu);
  ekle(pahliKutu(.12, .26, .08, .016), celik, 0, .03, .185);
  ekle(pahliKutu(.075, .17, .02, .006), siyah, 0, .03, .228);
  const dugme = torna([[0, .018], [.02, .016], [.026, .008], [.026, -.01]].reverse()).rotateX(Math.PI / 2);
  ekle(dugme, kirmizi, 0, .07, .24);
  ekle(dugme, pirinc, 0, -.005, .24);
  ekle(dugme, kirmizi, 0, .25, .148);
  ekle(new THREE.TorusGeometry(.055, .011, 10, 32), celik, 0, -.94, 0);
  return k;
}

const RENKLER = [
  { ad: 'Mavi', renk: '#2f8bff', zemin: '#17386e 0%,#0b1833 48%,#04070f 100%' },
  { ad: 'Yeşil', renk: '#35e052', zemin: '#1a5230 0%,#0c2917 48%,#040b06 100%' },
  { ad: 'Kırmızı', renk: '#ff2a1c', zemin: '#661713 0%,#300b0b 48%,#0e0303 100%' },
  { ad: 'Mor', renk: '#a545ff', zemin: '#48216e 0%,#221034 48%,#0a0410 100%' },
];
const arka = z => `radial-gradient(90% 65% at 50% 45%,${z})`;

export function kur({ azHareket }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  nesne.add(ic);
  ic.add(kabza());

  const cekirdek = new THREE.Mesh(new THREE.CylinderGeometry(KALIN * .92, KALIN, 1, 24, 1, true).translate(0, .5, 0), new THREE.MeshBasicMaterial({ toneMapped: false }));
  const uc = new THREE.Mesh(new THREE.SphereGeometry(KALIN * .92, 24, 12), cekirdek.material); // yuvarlak uç
  cekirdek.position.y = AGIZ;
  // Parıltı: her pikselin bıçağa en yakın uzaklığından hesaplanır, hangi açıdan bakılırsa bakılsın yumuşak kalır
  const u = { boy: { value: 0 }, guc: { value: 1 }, renk: { value: new THREE.Color() } };
  const hale = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `uniform float boy;varying vec3 a,b,p;
      void main(){
        a=(modelViewMatrix*vec4(0.,${AGIZ.toFixed(2)},0.,1.)).xyz; b=(modelViewMatrix*vec4(0.,${AGIZ.toFixed(2)}+boy,0.,1.)).xyz;
        vec3 uc=position.y>0.?b:a, bak=normalize(uc), d=b-a;
        d-=dot(d,bak)*bak;
        vec3 boyca=length(d)>1e-3?normalize(d):vec3(0.,1.,0.);
        p=uc+(boyca*position.y+cross(bak,boyca)*position.x)*.8;
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,
    fragmentShader: `uniform float guc;uniform vec3 renk;varying vec3 a,b,p;
      void main(){
        vec3 d=normalize(p), v=b-a;
        float vv=dot(v,v), vd=dot(v,d), t=clamp((vd*dot(a,d)-dot(a,v))/max(vv-vd*vd,1e-5),0.,1.);
        vec3 q=a+v*t;
        float u=max(length(q-dot(q,d)*d)-${KALIN.toFixed(3)},0.);
        float ic=exp(-u*20.), dis=exp(-u*5.)*.55*smoothstep(.78,.2,u);
        gl_FragColor=vec4(mix(renk,vec3(1.),ic*.45),min((ic+dis)*guc,1.));
      }`,
  }));
  hale.frustumCulled = false;
  hale.renderOrder = 2;
  ic.add(cekirdek, uc, hale);
  const isik = new THREE.PointLight('#fff', 0, 0, 1.6);
  isik.position.y = 1.25;
  ic.add(isik);

  let acik = false, p = 0;
  const model = {
    nesne,
    yaricap: 1.06,
    durus: [0.3, -0.45, -0.55],
    zemin: arka('#a8704e 0%,#5c3532 50%,#241519 100%'),
    zemin2: '',
    eylem: {
      ac: 'Kılıcı aç', kapat: 'Kılıcı kapat', not: 'Kabzadaki kristal, kılıcın rengini belirler.',
      degistir(d) { acik = d; if (azHareket) { p = +d; uygula(1); } },
    },
    renkler: {
      ad: 'Kılıcın rengi', liste: RENKLER, secili: 0,
      sec(i) {
        this.secili = i;
        const { renk, zemin } = RENKLER[i];
        u.renk.value.setStyle(renk, THREE.LinearSRGBColorSpace); // gölgelendirici doğrudan ekran rengi yazar
        cekirdek.material.color.setStyle(renk).lerp(new THREE.Color('#fff'), 0.86);
        isik.color.set(renk);
        model.zemin2 = arka(zemin);
      },
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      const once = p;
      p = acik ? Math.min(1, p + sn / 0.45) : Math.max(0, p - sn / 0.35);
      if (!p && !once) return false;
      uygula(0.94 + 0.04 * Math.sin(gecen * 47) + 0.03 * Math.sin(gecen * 23.7));
      return true;
    },
  };
  function uygula(titre) {
    const y = 1 - (1 - p) ** 2, boy = Math.max(BOY * y, 0.001);
    uc.position.y = AGIZ + boy;
    cekirdek.visible = uc.visible = hale.visible = p > 0;
    cekirdek.scale.y = boy;
    u.boy.value = boy;
    u.guc.value = titre * Math.min(1, p * 4);
    isik.intensity = 3.2 * titre * y;
    // Bıçak uzadıkça kadraj açılır, kılıç ortada kalır
    const k = p * p * (3 - 2 * p);
    ic.position.y = -1.95 * k;
    model.yaricap = 1.06 + 1.6 * k;
  }
  model.renkler.sec(0);
  uygula(0);
  return model;
}
