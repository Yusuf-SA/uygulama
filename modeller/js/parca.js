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

// Kısa yoldan parça ekleyici: ekle(geometri, malzeme, x, y, z, üst grup)
export const ekleyici = kok => (g, m, x = 0, y = 0, z = 0, ust = kok) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  ust.add(o);
  return o;
};

// Nokta listesinden ya da THREE.Shape'ten pahlı levha, z'de ortalı. `egri`: noktalardan yumuşak eğri geçer
export function levha(nokta, kalin, pah = 0.01, egri = false) {
  const v = nokta instanceof THREE.Shape ? null : nokta.map(([x, y]) => new THREE.Vector2(x, y));
  const s = !v ? nokta : egri ? new THREE.Shape(new THREE.SplineCurve([...v, v[0]]).getPoints(v.length * 8)) : new THREE.Shape(v);
  return new THREE.ExtrudeGeometry(s, { depth: kalin - 2 * pah, bevelSize: pah, bevelOffset: -pah, bevelThickness: pah, bevelSegments: 2 }).translate(0, 0, -kalin / 2 + pah);
}
// Yandan görünüşü ([z, y]) x boyunca uzatır
export const yandan = (nokta, en, pah = 0.025) => levha(nokta, en, pah).rotateY(-Math.PI / 2);

// İki nokta arasında çubuk
export function cubuk(a, b, r, r2 = r, kenar = 14) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), g = new THREE.CylinderGeometry(r2, r, d.length(), kenar).translate(0, d.length() / 2, 0);
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(A.x, A.y, A.z);
}
// Noktalardan geçen boru
export const boru = (nokta, r, parca = 40, kapali = false, kenar = 10) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nokta.map(p => new THREE.Vector3(...p)), kapali), parca, r, kenar, kapali);

// Gövde: z'si artan kesitlerin arasını doldurur. Her kesit aynı sayıda [x, y, z] noktasıdır, önden bakınca saat yönünün tersine.
export function kesitler(dilim, yumusak = false) {
  const n = dilim[0].length, yer = [], uv = [], yuz = [];
  dilim.forEach((d, i) => { for (let j = 0; j <= n; j++) { yer.push(...d[j % n]); uv.push(j / n, d[0][2]); if (i && j < n) { const a = (i - 1) * (n + 1) + j; yuz.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } } });
  for (const [i, ters] of [[0, 1], [dilim.length - 1, 0]]) {
    const m = yer.length / 3, d = dilim[i];
    yer.push(...[0, 1, 2].map(e => d.reduce((t, p) => t + p[e], 0) / n)); uv.push(.5, d[0][2]);
    for (const p of d) { yer.push(...p); uv.push(.5, p[2]); }
    for (let j = 0; j < n; j++) { const a = m + 1 + j, b = m + 1 + (j + 1) % n; yuz.push(m, ters ? b : a, ters ? a : b); }
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(yuz);
  if (!yumusak) g = g.toNonIndexed();
  g.computeVertexNormals();
  return g;
}
// Köşeleri kırık dikdörtgen kesit: w yarı genişlik, alt/üst y
export function okt(z, w, alt, ust, p = 0.35, x = 0) {
  const c = Math.min(w, (ust - alt) / 2) * p;
  return [[w, alt + c], [w, ust - c], [w - c, ust], [c - w, ust], [-w, ust - c], [-w, alt + c], [c - w, alt], [w - c, alt]].map(([a, b]) => [a + x, b, z]);
}

// Eğri boyunca zincir
export function zincir(nokta, adet, malzeme, r = 0.036) {
  const e = new THREE.CatmullRomCurve3(nokta.map(p => new THREE.Vector3(...p))), M = new THREE.Object3D(), Y = new THREE.Vector3(0, 1, 0);
  const z = new THREE.InstancedMesh(new THREE.TorusGeometry(r, r * .27, 6, 18).scale(1, 1.45, 1), malzeme, adet);
  for (let i = 0; i < adet; i++) { const t = (i + .5) / adet; e.getPointAt(t, M.position); M.quaternion.setFromUnitVectors(Y, e.getTangentAt(t)); M.rotateY(i % 2 * Math.PI / 2); M.updateMatrix(); z.setMatrixAt(i, M.matrix); }
  return z;
}

// Hep kameraya dönük yuvarlak ışık. hale.ayarla(güç, boy)
export function hale(renk, boy = 1, cekirdek = 0.35) {
  const m = new THREE.ShaderMaterial({
    uniforms: { guc: { value: 0 }, boy: { value: boy }, renk: { value: new THREE.Color().setStyle(renk, THREE.LinearSRGBColorSpace) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float boy;varying vec2 p;void main(){p=position.xy;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=p*boy;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform float guc;uniform vec3 renk;varying vec2 p;void main(){float r=length(p),d=exp(-r*r*5.)*.55+exp(-r*r*60.)*${cekirdek.toFixed(2)}*2.;gl_FragColor=vec4(mix(renk,vec3(1.),exp(-r*r*40.)*.85),min(d*guc*smoothstep(1.,.6,r),1.));}`,
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m);
  o.frustumCulled = false; o.renderOrder = 5; o.visible = false;
  o.ayarla = (guc, b = boy) => { m.uniforms.guc.value = guc; m.uniforms.boy.value = b; o.visible = guc > 0.01; };
  return o;
}

// Yerel +y yönünde yanan alev; y ekseni çevresinde kameraya döner. alev.ayarla(zaman, güç)
export function alev({ boy, en, dis = '#ff5a10', ic = '#ffd766', hiz = 1, sivri = 1 }) {
  const c = r => ({ value: new THREE.Color().setStyle(r, THREE.LinearSRGBColorSpace) });
  const m = new THREE.ShaderMaterial({
    uniforms: { zaman: { value: 0 }, guc: { value: 0 }, dis: c(dis), ic: c(ic) }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `uniform float guc;varying vec2 p;void main(){p=vec2(position.x,position.y+.5);
      vec3 a=(modelViewMatrix*vec4(0.,p.y*${boy.toFixed(3)}*(.35+.65*guc),0.,1.)).xyz,e=normalize((modelViewMatrix*vec4(0.,1.,0.,0.)).xyz);
      vec3 y=cross(e,normalize(-a));float l=length(y);y=l>.05?y/l:vec3(1.,0.,0.);
      gl_Position=projectionMatrix*vec4(a+y*p.x*${(en * 2).toFixed(3)}*length((modelMatrix*vec4(0.,1.,0.,0.)).xyz),1.);}`,
    fragmentShader: `uniform float zaman,guc;uniform vec3 dis,ic;varying vec2 p;
      float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}
      float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float z=zaman*${hiz.toFixed(2)};vec2 q=vec2(p.x*7.,p.y*3.5-z*3.);
      float k=n(q)*.6+n(q*2.3+5.)*.4, x=abs(p.x+(k-.5)*.28*p.y)*2.;
      float g=pow(max(1.-p.y,0.),${sivri.toFixed(2)})*.75*smoothstep(-.02,.1,p.y);
      float d=smoothstep(0.,.35,g-x+(k-.5)*.45);
      gl_FragColor=vec4(mix(dis,ic,smoothstep(.35,1.,d)),d*min(guc,1.)*(1.-p.y*.6));}`,
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 12), m);
  o.frustumCulled = false; o.renderOrder = 4; o.visible = false;
  o.ayarla = (z, guc) => { m.uniforms.zaman.value = z; m.uniforms.guc.value = guc; o.visible = guc > 0.01; };
  return o;
}

// Aç/kapa eylemi: uygula(p 0-1, zaman, sn, acik). `surekli`: kapalıyken de canlandırılır
export function acKapa({ azHareket, uygula, hiz = 3, surekli = false }) {
  let acik = false, p = 0;
  uygula(0, 1, 0, false);
  return {
    degistir(d) { acik = d; if (azHareket) uygula(p = +d, 1, 0, d); },
    guncelle(sn, z) {
      if (azHareket) return false;
      const eski = p;
      p = THREE.MathUtils.damp(p, +acik, hiz, sn);
      if (!acik && p < 0.002) p = 0;
      if (!surekli && !acik && !p && !eski) return false;
      uygula(p, z, sn, acik);
      return true;
    },
  };
}
// Bir kerelik eylem: uygula(t 0-1, sn, zaman) süre boyunca, sonunda uygula(0)
export function birKez({ sure, uygula, eylemKapat }) {
  let t = -1;
  uygula(0, 0, 0);
  return {
    degistir(d) { if (d && t < 0) t = 0; },
    guncelle(sn, z) {
      if (t < 0) return false;
      t += sn / sure;
      if (t >= 1) { t = -1; uygula(0, 0, z); eylemKapat(); } else uygula(t, sn, z);
      return true;
    },
  };
}
// a'dan b'ye 0'dan 1'e yumuşak geçiş; a > b ise azalan x'te artar
export const yumus = (a, b, x) => a < b ? THREE.MathUtils.smoothstep(x, a, b) : 1 - THREE.MathUtils.smoothstep(x, b, a);

// Kask ve maske başı: W(y), D(y) yarı genişlik ve derinlik; p kesitin köşeliliği. z(x, y) ön yüzeyin derinliği
export function kafa({ W, D, p = 2.2, alt, ust, en = 96, boy = 72 }) {
  const us = (t, k) => Math.sign(t) * Math.abs(t) ** k, g = new THREE.PlaneGeometry(1, 1, en, boy), yer = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < yer.count; i++) {
    const a = (u.getX(i) * 2 - 1) * Math.PI, y = alt + (ust - alt) * Math.sin(u.getY(i) * Math.PI / 2);
    yer.setXYZ(i, us(Math.sin(a), 2 / p) * W(y), y, us(Math.cos(a), 2 / p) * D(y));
  }
  g.computeVertexNormals();
  // Arkadaki ek yerinde normaller birleşsin
  const n = g.attributes.normal, s = en + 1;
  for (let j = 0; j <= boy; j++) { const a = j * s, b = a + en, v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  return { geo: g, z: (x, y) => D(y) * Math.max(0, 1 - Math.abs(x / W(y)) ** p) ** (1 / p) };
}
// Yüzeye oturan yama: `dis` kenar noktaları [x, y], z(x, y) altındaki yüzey, sis yüzeyden yükseklik, kubbe ortadaki şişkinlik
export function yama(dis, z, { sis = 0.01, kubbe = 0, halka = 10, egri = true } = {}) {
  let v = dis.map(([x, y]) => new THREE.Vector2(x, y));
  if (egri) v = new THREE.SplineCurve([...v, v[0]]).getPoints(v.length * 7).slice(0, -1);
  if (THREE.ShapeUtils.area(v) < 0) v.reverse();
  const n = v.length, m = v.reduce((t, a) => t.add(a), new THREE.Vector2()).divideScalar(n), kutu = new THREE.Box2().setFromPoints(v), b = kutu.getSize(new THREE.Vector2()), yer = [], uv = [], yuz = [];
  const nokta = (x, y, k) => { yer.push(x, y, z(x, y) + sis + kubbe * (1 - k * k)); uv.push((x - kutu.min.x) / b.x, (y - kutu.min.y) / b.y); };
  nokta(m.x, m.y, 0);
  for (let h = 1; h <= halka; h++) for (let i = 0; i < n; i++) {
    const k = h / halka; nokta(m.x + (v[i].x - m.x) * k, m.y + (v[i].y - m.y) * k, k);
    const a = 1 + (h - 1) * n + i, c = 1 + (h - 1) * n + (i + 1) % n;
    if (h === 1) yuz.push(0, a, c); else yuz.push(a - n, a, c, a - n, c, c - n);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(yuz);
  g.computeVertexNormals();
  return g;
}
// Yüzeye oturan çizgi (panel aralığı, çerçeve)
export const yuzeyBoru = (nokta, z, r, kapali = false, sis = 0) => {
  const e = new THREE.SplineCurve([...nokta, ...(kapali ? [nokta[0]] : [])].map(p => new THREE.Vector2(...p))).getPoints(nokta.length * 8);
  if (kapali) e.pop();
  return boru(e.map(v => [v.x, v.y, z(v.x, v.y) + sis]), r, e.length * 2, kapali, 8);
};
// Yumuşak torna: noktalardan eğri geçer
export const egriTorna = (nokta, cevre = 72, parca = 48) => new THREE.LatheGeometry(new THREE.SplineCurve(nokta.map(p => new THREE.Vector2(...p))).getPoints(parca), cevre);
