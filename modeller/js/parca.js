import * as THREE from 'three';
// Modellerin ortak kullandığı küçük parçalar.

// Torna: [yarıçap, yükseklik] noktalarından dönel parça. Kenarlar keskin kalır, çevre pürüzsüzdür.
export function torna(profil, cevre = 64) {
  const yer = [], nor = [], uv = [], yuz = [];
  for (let i = 1; i < profil.length; i++) {
    const [r0, y0] = profil[i - 1], [r1, y1] = profil[i];
    const u = Math.hypot(r1 - r0, y1 - y0) || 1, nr = (y1 - y0) / u, ny = (r0 - r1) / u, bas = yer.length / 3;
    for (let j = 0; j <= cevre; j++) {
      const a = j / cevre * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
      yer.push(r0 * s, y0, r0 * c, r1 * s, y1, r1 * c);
      nor.push(nr * s, ny, nr * c, nr * s, ny, nr * c);
      uv.push(j / cevre, y0, j / cevre, y1);
      if (j < cevre) { const k = bas + j * 2; yuz.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(yuz);
  return g;
}

// Kenarları pahlı kutu
export function pahliKutu(en, boy, derin, pah) {
  const x = en / 2 - pah, y = boy / 2 - pah, s = new THREE.Shape();
  s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: derin - pah * 2, bevelSize: pah, bevelThickness: pah, bevelSegments: 2 });
  return g.translate(0, 0, -(derin / 2 - pah));
}

// Döşenebilir gürültü dokusu: dövme metal, deri gibi yüzeylerin pürüzü
export function purus(boy = 256, izgara = 8, kat = 4) {
  const veri = new Float32Array(boy * boy);
  for (let k = 0, g = izgara, guc = 0.5; k < kat; k++, g *= 2, guc /= 2) {
    const n = Float32Array.from({ length: g * g }, Math.random), yum = t => t * t * (3 - 2 * t);
    for (let y = 0; y < boy; y++) for (let x = 0; x < boy; x++) {
      const fx = x / boy * g, fy = y / boy * g, ix = fx | 0, iy = fy | 0, u = yum(fx - ix), v = yum(fy - iy);
      const al = (a, b) => n[(b % g) * g + a % g];
      veri[y * boy + x] += guc * ((al(ix, iy) * (1 - u) + al(ix + 1, iy) * u) * (1 - v) + (al(ix, iy + 1) * (1 - u) + al(ix + 1, iy + 1) * u) * v);
    }
  }
  const px = new Uint8Array(boy * boy * 4);
  veri.forEach((d, i) => { px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = d * 255; px[i * 4 + 3] = 255; });
  const t = new THREE.DataTexture(px, boy, boy);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

// Yukarı süzülen ışıklı zerreler. `ayarla(zaman, guc)` ile sürülür.
export function kivilcimlar({ sayi = 70, renk = '#ff8024', genis = 3.6, boy = 5, tane = 1 } = {}) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sayi * 3).map(() => Math.random()), 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {
      zaman: { value: 0 }, guc: { value: 0 }, olcek: { value: 1 }, tane: { value: tane },
      alan: { value: new THREE.Vector3(genis, boy, genis * 0.72) },
      renk: { value: new THREE.Color().setStyle(renk, THREE.LinearSRGBColorSpace) },
    },
    vertexShader: `uniform float zaman,olcek,tane;uniform vec3 alan;varying float omur;
      void main(){
        float h=.05+.09*position.z, t=fract(position.y+zaman*h);
        vec3 p=vec3((position.x-.5)*alan.x+sin(zaman*.7+position.z*40.)*.14, (t-.5)*alan.y, (position.z-.5)*alan.z);
        omur=sin(t*3.1416)*(.6+.4*sin(zaman*6.+position.x*90.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=olcek*tane*(.018+.03*fract(position.x*7.3))/gl_Position.w;
      }`,
    fragmentShader: `uniform float guc;uniform vec3 renk;varying float omur;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(renk,pow(max(1.-d,0.),2.)*omur*guc);
      }`,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  p.visible = false;
  p.onBeforeRender = r => { m.uniforms.olcek.value = r.domElement.height * 2; };
  p.ayarla = (zaman, guc) => { m.uniforms.zaman.value = zaman; m.uniforms.guc.value = guc; p.visible = guc > 0.01; };
  return p;
}

// Uzun ışıklı cisimlerin parıltısı: y ekseninde `bas`tan başlayıp u.boy kadar süren çizginin çevresi.
// `arkada`: ışık cismin üstünü örtmez, yalnız çevresinden taşar.
// Her pikselin çizgiye en yakın uzaklığından hesaplanır; hangi açıdan bakılırsa bakılsın yumuşak kalır.
export function boyHalesi({ bas, kalin, ic = 1, dis = 0.55, arkada = false }) {
  const f = x => x.toFixed(3);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { boy: { value: 0 }, guc: { value: 1 }, renk: { value: new THREE.Color() } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `uniform float boy;varying vec3 a,b,p;
      void main(){
        a=(modelViewMatrix*vec4(0.,${f(bas)},0.,1.)).xyz; b=(modelViewMatrix*vec4(0.,${f(bas)}+boy,0.,1.)).xyz;
        vec3 uc=position.y>0.?b:a, bak=normalize(uc), d=b-a;
        d-=dot(d,bak)*bak;
        vec3 boyca=length(d)>1e-3?normalize(d):vec3(0.,1.,0.);
        p=uc+(boyca*position.y+cross(bak,boyca)*position.x)*${f(kalin + 0.76)};
        gl_Position=projectionMatrix*vec4(p,1.);${arkada ? 'gl_Position.z=gl_Position.w*.9999;' : ''}
      }`,
    fragmentShader: `uniform float guc;uniform vec3 renk;varying vec3 a,b,p;
      void main(){
        vec3 d=normalize(p), v=b-a;
        float vv=dot(v,v), vd=dot(v,d), t=clamp((vd*dot(a,d)-dot(a,v))/max(vv-vd*vd,1e-5),0.,1.);
        vec3 q=a+v*t;
        float u=max(length(q-dot(q,d)*d)-${f(kalin)},0.);
        float ic=exp(-u*20.)*${f(ic)}, dis=exp(-u*5.)*${f(dis)}*smoothstep(.76,.2,u);
        gl_FragColor=vec4(mix(renk,vec3(1.),ic*.45),min((ic+dis)*guc,1.));
      }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 2;
  return m;
}

// Tuvale çizilen doku: `ciz(c, en, boy)` 2B çizim yapar. `renk: false` pürüz ya da maske içindir.
export function cizimDoku(en, boy, ciz, renk = true) {
  const t = document.createElement('canvas'), d = new THREE.CanvasTexture(t);
  t.width = en; t.height = boy;
  ciz(t.getContext('2d'), en, boy);
  if (renk) d.colorSpace = THREE.SRGBColorSpace;
  d.anisotropy = 8;
  return d;
}

// Kalem yazısı fontu; gelmezse tarayıcının el yazısıyla devam eder
export const KALEM = '"Caveat Brush", "Comic Sans MS", cursive';
export const kalemYukle = () => Promise.race([
  document.fonts.load(`40px ${KALEM}`, 'ABCĞİŞğışöü').catch(() => {}),
  new Promise(r => setTimeout(r, 2000)),
]);
