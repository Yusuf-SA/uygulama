import * as THREE from 'three';
import { KUTU, YOL } from './yuzuk-yazisi.js';

// Ölçüler: halkanın orta yarıçapı 1 birim
const KALIN = 0.105, GENIS = 0.33;      // kesitin yarı kalınlığı ve yarı genişliği
const DIS = 1 + KALIN, IC = 1 - KALIN;
const TAU = Math.PI * 2;

// Halkanın dış ya da iç yarısı. Kesit yumuşak köşeli bir süperelips; iki yarı kenarda pürüzsüz birleşir.
function yariHalka(dis, cevre = 320, kesit = 56) {
  const n = 2.5, us = 2 / n, nokta = [];
  for (let i = 0; i <= kesit; i++) {
    const t = (i / kesit - 0.5) * Math.PI, c = Math.max(Math.cos(t), 0), s = Math.sin(t);
    const r = KALIN * c ** us, y = GENIS * Math.sign(s) * Math.abs(s) ** us;
    // Normal, kesit denkleminin gradyanı
    let nr = (r / KALIN) ** (n - 1) / KALIN, ny = Math.sign(y) * Math.abs(y / GENIS) ** (n - 1) / GENIS;
    const u = Math.hypot(nr, ny);
    nokta.push({ r: dis ? 1 + r : 1 - r, y, nr: (dis ? nr : -nr) / u, ny: ny / u, yay: 0 });
  }
  for (let i = 1; i <= kesit; i++) nokta[i].yay = nokta[i - 1].yay + Math.hypot(nokta[i].r - nokta[i - 1].r, nokta[i].y - nokta[i - 1].y);
  const orta = nokta[kesit].yay / 2, dokuBoy = TAU * (dis ? DIS : IC) / 8; // yazı dokusu 8:1

  const yer = [], nor = [], uv = [], yuz = [];
  for (let j = 0; j <= cevre; j++) {
    const a = j / cevre * TAU, sa = Math.sin(a), ca = Math.cos(a);
    for (const p of nokta) {
      yer.push(p.r * sa, p.y, p.r * ca);
      nor.push(p.nr * sa, p.ny, p.nr * ca);
      uv.push(dis ? j / cevre : 1 - j / cevre, 0.5 + (p.yay - orta) / dokuBoy); // içte yazı ters dönmesin
    }
  }
  const sira = kesit + 1;
  for (let j = 0; j < cevre; j++) for (let i = 0; i < kesit; i++) {
    const a = j * sira + i, b = a + sira;
    dis ? yuz.push(a, b, a + 1, b, b + 1, a + 1) : yuz.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(yuz);
  return g;
}

// Kırmızı kanal: harflerin kendisi. Yeşil kanal: çevresine yayılan parıltı.
function yaziDokusu(renderer) {
  const en = Math.min(8192, renderer.capabilities.maxTextureSize), boy = en / 8;
  const tuval = document.createElement('canvas');
  tuval.width = en; tuval.height = boy;
  const c = tuval.getContext('2d'), yol = new Path2D(YOL);
  c.fillStyle = '#000';
  c.fillRect(0, 0, en, boy);
  const k = en * 0.972 / KUTU.en;
  const yerlestir = kayma => c.setTransform(k, 0, 0, k,
    (en - KUTU.en * k) / 2 - KUTU.x * k + kayma, (boy - KUTU.boy * k) / 2 - KUTU.y * k);
  c.globalCompositeOperation = 'lighter';
  c.shadowOffsetX = en * 2; // harf tuvalin dışında kalır, yalnız gölgesi düşer
  for (const [bulanik, renk] of [[0.012, '#0a0'], [0.045, '#0c0'], [0.13, '#0a0']]) {
    c.shadowBlur = boy * bulanik * 2;
    c.shadowColor = renk;
    yerlestir(-en * 2);
    c.fill(yol);
  }
  c.shadowColor = 'transparent';
  c.fillStyle = '#f00';
  yerlestir(0);
  c.fill(yol);

  const d = new THREE.CanvasTexture(tuval);
  d.wrapS = THREE.RepeatWrapping;
  d.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  d.onUpdate = () => { tuval.width = tuval.height = 0; d.onUpdate = null; }; // karta gitti, tuvali bırak
  return d;
}

function kivilcimlar(sayi = 70) {
  const yer = new Float32Array(sayi * 3).map(() => Math.random());
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(yer, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { zaman: { value: 0 }, guc: { value: 0 }, olcek: { value: 1 } },
    vertexShader: `uniform float zaman,olcek;varying float omur;
      void main(){
        float h=.05+.09*position.z, t=fract(position.y+zaman*h);
        vec3 p=vec3((position.x-.5)*3.6+sin(zaman*.7+position.z*40.)*.14, t*5.-2.5, (position.z-.5)*2.6);
        omur=sin(t*3.1416)*(.6+.4*sin(zaman*6.+position.x*90.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=olcek*(.018+.03*fract(position.x*7.3))/gl_Position.w;
      }`,
    fragmentShader: `uniform float guc;varying float omur;
      void main(){
        float d=length(gl_PointCoord-.5)*2., a=pow(max(1.-d,0.),2.)*omur*guc;
        gl_FragColor=vec4(1.,.5,.14,a);
      }`,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  p.visible = false;
  p.onBeforeRender = r => { m.uniforms.olcek.value = r.domElement.height * 2; };
  return p;
}

export function kur({ renderer, azHareket }) {
  const u = { isi: { value: 0 }, cephe: { value: 0 }, zaman: { value: 0 } };
  const altin = new THREE.Color('#ffc65c'), kor = new THREE.Color('#d9772b');
  const m = new THREE.MeshStandardMaterial({
    color: altin.clone(), metalness: 1, roughness: 0.11,
    emissive: '#fff', emissiveMap: yaziDokusu(renderer),
  });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = 'uniform float isi,cephe,zaman;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `
      {
        vec2 yazi = texture2D(emissiveMap, vEmissiveMapUv).rg;
        float x = vEmissiveMapUv.x;
        // Ateş yazının başından sonuna yürür; öndeki uç en sıcak yeri
        float on = cephe * 1.12 - x;
        float yandi = smoothstep(0., .08, on) * isi;
        float uc = smoothstep(0., .03, on) * (1. - smoothstep(.03, .14, on)) * isi;
        float titre = .88 + .07 * sin(x * 75. - zaman * 2.1) + .05 * sin(x * 201. + zaman * 3.7);
        totalEmissiveRadiance = (vec3(3.6, 1.35, .22) * yazi.r + vec3(1.05, .17, .012) * yazi.g) * yandi * titre
          + vec3(4., 2.4, .9) * yazi.r * uc;
      }`);
  };
  const nesne = new THREE.Group();
  nesne.add(new THREE.Mesh(yariHalka(true), m), new THREE.Mesh(yariHalka(false), m));
  const sahne = kivilcimlar();

  let acik = false;
  return {
    nesne, sahne,
    yaricap: 1.17,
    durus: [0.62, 0.35, -0.36],
    zemin: 'radial-gradient(90% 60% at 50% 46%,#5d7350 0%,#33472f 45%,#17231a 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 50%,#8a2a0c 0%,#48110a 46%,#1b0605 100%)',
    eylem: {
      ac: 'Ateşe at', kapat: 'Ateşten çıkar',
      not: 'Hepsine hükmeden, hepsini bulup karanlıkta birbirine bağlayan tek yüzük.',
      degistir(d) {
        acik = d;
        if (d && u.isi.value < 0.05) u.cephe.value = 0;
        if (azHareket) { u.isi.value = +d; u.cephe.value = 1; this.uygula(); }
      },
      uygula() {
        const i = u.isi.value;
        m.color.lerpColors(altin, kor, i);
        m.envMapIntensity = 1.15 - 0.9 * i;
        sahne.visible = !azHareket && i > 0.01;
        sahne.material.uniforms.guc.value = i;
      },
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      u.zaman.value = sahne.material.uniforms.zaman.value = gecen;
      const once = u.isi.value;
      u.isi.value = THREE.MathUtils.damp(once, +acik, acik ? 2.6 : 1.7, sn);
      if (!acik && u.isi.value < 0.004) u.isi.value = 0;
      if (acik) u.cephe.value = Math.min(1, u.cephe.value + sn / 3.2);
      this.eylem.uygula();
      return acik || once > 0;
    },
  };
}
