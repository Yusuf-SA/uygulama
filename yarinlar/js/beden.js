import * as THREE from 'three';
// veri/*.json dosyasını (bkz. araclar/yontu.mjs) iskeletli, derili bir bedene çevirir.

export async function bedenYukle(ad) {
  const r = await fetch(new URL(`../veri/${ad}.json`, import.meta.url));
  if (!r.ok) throw new Error(ad + ' ' + r.status);
  const s = atob((await r.json()).ag), b = new Uint8Array(s.length); // base64: ikili dosyalar herkese açık sayfada sunulmuyor
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b.buffer;
}

const GURULTU = `
  float ks(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float gr(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(ks(i),ks(i+vec3(1,0,0)),f.x),mix(ks(i+vec3(0,1,0)),ks(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(ks(i+vec3(0,0,1)),ks(i+vec3(1,0,1)),f.x),mix(ks(i+vec3(0,1,1)),ks(i+vec3(1,1,1)),f.x),f.y),f.z);}
  // Gürültü ve eğimi birlikte: kabartma, ekran çözünürlüğünden bağımsız pürüzsüz kalır
  vec4 gre(vec3 x){vec3 i=floor(x),w=fract(x),u=w*w*(3.-2.*w),du=6.*w*(1.-w);
    float a=ks(i),b=ks(i+vec3(1,0,0)),c=ks(i+vec3(0,1,0)),d=ks(i+vec3(1,1,0)),e=ks(i+vec3(0,0,1)),f=ks(i+vec3(1,0,1)),g=ks(i+vec3(0,1,1)),h=ks(i+vec3(1,1,1));
    float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+g,k6=a-b-e+f,k7=-a+b+c-d+e-f-g+h;
    return vec4(du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y),a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z);}`;

// Deri: gözenek kabartması, ortam gölgesi, ışığın deriden kızıl sızması
export function deri({ puruz = .55, gozenek = 60, kabart = .5, sizma = '#a02a18', sizmaGuc = .5, parlak = .3, isilti = null } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: puruz, metalness: 0, clearcoat: parlak, clearcoatRoughness: .45, envMapIntensity: .75 });
  const u = m.userData.u = { sizma: { value: new THREE.Color(sizma) }, sizmaGuc: { value: sizmaGuc }, guc: { value: 0 }, zaman: { value: 0 }, isik: { value: new THREE.Vector3(-.5, .65, .6).normalize() } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vAo;varying vec3 vIlk;varying mat3 vDon;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo=ao;vIlk=position;vDon=normalMatrix*mat3(skinMatrix);');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float vAo;varying vec3 vIlk;varying mat3 vDon;uniform vec3 sizma,isik;uniform float sizmaGuc,guc,zaman;${GURULTU}`)
      .replace('#include <color_fragment>', `vec4 g1=gre(vIlk*${gozenek.toFixed(1)}),g2=gre(vIlk.zxy*${(gozenek * 2.3).toFixed(1)});
        float uzak=smoothstep(.9,.15,length(fwidth(vIlk))*${gozenek.toFixed(1)}),gz=mix(.5,g1.w*.65+g2.w*.35,uzak);vec3 ge=g1.xyz*.65+g2.yzx*.35;
        diffuseColor.rgb*=pow(vColor.rgb,vec3(2.2))*(.86+.28*gr(vIlk*9.)) * (.95+.1*gz);
        diffuseColor.rgb*=mix(vec3(.62,.34,.28),vec3(1.),smoothstep(0.,.75,vAo));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(gz-.5)*.35,.08,1.);')
      .replace('#include <normal_fragment_maps>', `normal=normalize(normal-vDon*ge*${(kabart * .3).toFixed(4)}*uzak);`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=vAo;reflectedLight.indirectSpecular*=vAo*vAo;reflectedLight.directSpecular*=smoothstep(.1,.7,vAo);reflectedLight.directDiffuse*=mix(.45,1.,vAo);
        {float nl=dot(normal,isik);float w=smoothstep(-.55,.15,nl)*(1.-smoothstep(.1,.6,nl));
         reflectedLight.directDiffuse+=diffuseColor.rgb*sizma*w*sizmaGuc*(.3+.7*vAo);}
        ${isilti ? `totalEmissiveRadiance+=${isilti};` : ''}`);
  };
  return m;
}

export function bedenKur(tampon, malzeme) {
  const uz = new DataView(tampon).getUint32(0, true), b = JSON.parse(new TextDecoder().decode(new Uint8Array(tampon, 4, uz)));
  let o = 4 + uz; const al = (T, n) => { const a = new T(tampon, o, n); o += n * T.BYTES_PER_ELEMENT; return a; };
  const q = al(Uint16Array, b.n * 4), nor = al(Int8Array, b.n * 4), renk = al(Uint8Array, b.n * 4), ki = al(Uint8Array, b.n * 4), ka = al(Uint8Array, b.n * 4), yuz = al(b.genis ? Uint32Array : Uint16Array, b.m);
  const yer = new Float32Array(b.n * 3), ao = new Uint8Array(b.n);
  for (let i = 0; i < b.n; i++) { for (let e = 0; e < 3; e++) yer[i * 3 + e] = b.alt[e] + q[i * 4 + e] / 65535 * b.boy[e]; ao[i] = renk[i * 4 + 3]; }
  const g = new THREE.BufferGeometry();
  const ic = (a, n) => new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a, 4), n, 0, true);
  g.setAttribute('position', new THREE.BufferAttribute(yer, 3));
  g.setAttribute('normal', ic(nor, 3));
  g.setAttribute('color', ic(renk, 3));
  g.setAttribute('ao', new THREE.BufferAttribute(ao, 1, true));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(ki, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(ka, 4, true));
  g.setIndex(new THREE.BufferAttribute(yuz, 1));
  const k = {}, dizi = b.kemikler.map(x => { const e = new THREE.Bone(); e.name = x.ad; k[x.ad] = e; return e; });
  const ag = new THREE.SkinnedMesh(g, malzeme);
  b.kemikler.forEach((x, i) => {
    const u = x.ust < 0 ? [0, 0, 0] : b.kemikler[x.ust].konum;
    dizi[i].position.set(x.konum[0] - u[0], x.konum[1] - u[1], x.konum[2] - u[2]);
    dizi[i].userData.ev = dizi[i].position.clone();
    (x.ust < 0 ? ag : dizi[x.ust]).add(dizi[i]);
  });
  ag.updateMatrixWorld(true);
  ag.bind(new THREE.Skeleton(dizi));
  ag.castShadow = ag.receiveShadow = true;
  ag.frustumCulled = false;
  const grup = new THREE.Group(); grup.add(ag);
  const yerel = (i, p) => new THREE.Vector3(...p).sub(new THREE.Vector3(...b.kemikler[i].konum));
  const gozler = b.gozler.map(x => { const e = goz(x); e.kok.position.copy(yerel(x.kemik, x.konum)); dizi[x.kemik].add(e.kok); return e; });
  const nokta = Object.fromEntries(Object.entries(b.noktalar).map(([ad, n]) => { const e = new THREE.Object3D(); e.position.copy(yerel(n.kemik, n.konum)); dizi[n.kemik].add(e); return [ad, e]; }));
  return { nesne: grup, ag, k, gozler, nokta, alt: b.alt, boy: b.boy };
}

const irisler = new Map();
function irisDoku({ renk = '#7a5a2c', renk2 = '#2c1a0a', bebek = .34, ak = '#e9ddcf', yatik = 1 }) {
  const ad = [renk, renk2, bebek, ak, yatik].join();
  const t = document.createElement('canvas'), B = 256; t.width = t.height = B;
  const c = t.getContext('2d'), M = B / 2;
  c.fillStyle = ak; c.fillRect(0, 0, B, B);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  c.strokeStyle = 'rgba(170,40,30,.28)';
  for (let i = 0; i < 26; i++) { const a = r() * 6.28; c.lineWidth = .5 + r(); c.beginPath(); c.moveTo(M + cos(a) * M, M + sin(a) * M); c.lineTo(M + cos(a + r() * .3 - .15) * M * .62, M + sin(a + r() * .3 - .15) * M * .62); c.stroke(); }
  const R = B * .27, g = c.createRadialGradient(M, M, R * .2, M, M, R);
  g.addColorStop(0, renk); g.addColorStop(.75, renk); g.addColorStop(1, renk2);
  c.fillStyle = g; c.beginPath(); c.arc(M, M, R, 0, 7); c.fill();
  for (let i = 0; i < 90; i++) { const a = r() * 6.28; c.strokeStyle = r() > .5 ? 'rgba(255,240,200,.16)' : 'rgba(0,0,0,.2)'; c.lineWidth = 1 + r(); c.beginPath(); c.moveTo(M + cos(a) * R * .3, M + sin(a) * R * .3); c.lineTo(M + cos(a) * R * .93, M + sin(a) * R * .93); c.stroke(); }
  c.fillStyle = '#050303'; c.beginPath(); c.ellipse(M, M, R * bebek * yatik, R * bebek, 0, 0, 7); c.fill();
  const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.anisotropy = 4; d.name = ad;
  return d;
}
const { cos, sin } = Math;

// Bakan, kırpan göz. Doku küreye önden izdüşürülür.
export function goz(x) {
  const kok = new THREE.Group(), g = new THREE.SphereGeometry(x.r, 28, 20), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i) / x.r, a = Math.acos(THREE.MathUtils.clamp(z, -1, 1)) / 1.75, l = Math.hypot(p.getX(i), p.getY(i)) || 1; uv.setXY(i, .5 + p.getX(i) / l * a * .5, .5 + p.getY(i) / l * a * .5); }
  const kure = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: irisDoku(x), roughness: .22, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1 }));
  const on = new THREE.Vector3(...x.on), ust = new THREE.Vector3(...x.ust);
  const evM = new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(ust, on).normalize(), new THREE.Vector3().crossVectors(on, new THREE.Vector3().crossVectors(ust, on).normalize()), on);
  kok.quaternion.setFromRotationMatrix(evM);
  const kapakM = new THREE.MeshStandardMaterial({ color: x.kapak || '#8a5a48', roughness: .6 });
  const kap = b => { const m = new THREE.Mesh(new THREE.SphereGeometry(x.r * 1.03, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), kapakM); m.userData.b = b; kok.add(m); return m; };
  const ustK = kap(1), altK = kap(-1);
  kok.add(kure);
  const h = { kok, kure, r: x.r, acik: x.kapali ? 0 : 1, hedefAcik: x.kapali ? 0 : 1, bak: new THREE.Quaternion(), aci: x.aci || [1.05, .75] };
  h.kapakla = a => { ustK.rotation.x = THREE.MathUtils.lerp(.22, -h.aci[0], a); altK.rotation.x = Math.PI + THREE.MathUtils.lerp(.22, h.aci[1], a); };
  h.kapakla(h.acik);
  return h;
}

// Gözleri izleyene çevir, ara ara kırp
export function bakisKur(gozler, kamera, { sinir = .5, kirp = true, dikkat = 1 } = {}) {
  const v = new THREE.Vector3(), q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
  let sonraki = 2, kirpma = 0; const kay = new THREE.Vector2(), kayH = new THREE.Vector2(); let kayT = 0;
  return (sn, izle = dikkat) => {
    sonraki -= sn; if (kirp && sonraki < 0) { kirpma = 1; sonraki = 1.8 + Math.random() * 4; }
    kirpma = Math.max(0, kirpma - sn * 5.5);
    kayT -= sn; if (kayT < 0) { kayH.set((Math.random() - .5) * .5, (Math.random() - .5) * .22); kayT = .6 + Math.random() * 2; }
    kay.lerp(kayH, 1 - Math.exp(-18 * sn));
    const kapat = Math.sin(Math.min(1, kirpma) * Math.PI);
    for (const g of gozler) {
      g.kok.updateWorldMatrix(true, false);
      v.copy(kamera.position); g.kok.worldToLocal(v); v.normalize();
      const a = v.angleTo(Z), s = g.sinir || sinir;
      if (a > s * 2.6) v.set(kay.x, kay.y, 1).normalize(); else { if (a > s) v.lerp(Z, 1 - s / a).normalize(); v.x += kay.x * (1 - izle); v.y += kay.y * (1 - izle); v.normalize(); }
      q.setFromUnitVectors(Z, v); g.kure.quaternion.slerp(q, 1 - Math.exp(-14 * sn));
      g.acik += (g.hedefAcik - g.acik) * (1 - Math.exp(-(g.hizK || 7) * sn));
      g.kapakla(g.acik * (1 - kapat));
    }
  };
}

// Nokta sıraları arasına gerilen zar (kanat). kaburga(): her biri eşit uzunlukta Vector3 dizileri
export function zar(kaburga, malzeme, ince = 5) {
  const ilk = kaburga(), n = ilk.length, m = ilk[0].length, S = (n - 1) * ince + 1;
  const g = new THREE.BufferGeometry(), yer = new Float32Array(S * m * 3), uv = new Float32Array(S * m * 2), yuz = [];
  g.setAttribute('position', new THREE.BufferAttribute(yer, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  for (let i = 0; i < S; i++) for (let j = 0; j < m; j++) { uv.set([i / ince, j / (m - 1)], (i * m + j) * 2); if (i < S - 1 && j < m - 1) { const a = i * m + j; yuz.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); } }
  g.setIndex(yuz);
  const ag = new THREE.Mesh(g, malzeme); ag.frustumCulled = false; ag.castShadow = true;
  const v = new THREE.Vector3();
  ag.guncelle = () => {
    const K = kaburga();
    for (let i = 0; i < S; i++) { const a = Math.min(i / ince | 0, n - 2), t = i / ince - a; for (let j = 0; j < m; j++) { v.lerpVectors(K[a][j], K[a + 1][j], t); v.toArray(yer, (i * m + j) * 3); } }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  };
  ag.guncelle();
  return ag;
}
export const damp = THREE.MathUtils.damp;
