import * as THREE from 'three';
import { damp } from '../beden.js';

const R = 1;
// Kürenin yüzünü kaplayan eğri levha: üçgeni sık böl, küreye oturt, kenarlarını kır
function levha([A, B, C], N = 14) {
  const orta = A.clone().add(B).add(C).normalize(), yer = [], yuz = [], no = [], v = new THREE.Vector3();
  const ek = (i, j, ic) => { const a = 1 - (i + j) / N, b = i / N, c = j / N, m = Math.min(a, b, c);
    v.copy(A).multiplyScalar(a).addScaledVector(B, b).addScaledVector(C, c).normalize();
    v.lerp(orta, .035).normalize(); // levhalar arası derz
    const cizik = Math.abs(m - .16) < .022 ? -.014 : 0;
    return v.clone().multiplyScalar(ic ? R * .86 : R * (m < .001 ? .972 : m < .08 ? .992 : 1) + cizik); };
  for (const ic of [0, 1]) { no[ic] = {}; for (let i = 0; i <= N; i++) for (let j = 0; j <= N - i; j++) { no[ic][i + '_' + j] = yer.length / 3; yer.push(...ek(i, j, ic).toArray()); } }
  const n = (k, i, j) => no[k][i + '_' + j];
  for (let i = 0; i < N; i++) for (let j = 0; j < N - i; j++) for (const k of [0, 1]) { const f = (a, b, c) => k ? yuz.push(a, c, b) : yuz.push(a, b, c); f(n(k, i, j), n(k, i + 1, j), n(k, i, j + 1)); if (j < N - i - 1) f(n(k, i + 1, j), n(k, i + 1, j + 1), n(k, i, j + 1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3)); g.setIndex(yuz);
  const kenar = [], y2 = []; const ken = (p, q) => { const a = kenar.length / 3; for (const [k, h] of [[0, p], [0, q], [1, p], [1, q]]) kenar.push(...yer.slice(n(k, ...h) * 3, n(k, ...h) * 3 + 3)); y2.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); };
  for (let i = 0; i < N; i++) { ken([i, 0], [i + 1, 0]); ken([N - i, i], [N - i - 1, i + 1]); ken([0, N - i], [0, N - i - 1]); }
  const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(kenar, 3)); h.setIndex(y2);
  g.computeVertexNormals(); h.computeVertexNormals();
  return { g, h, orta };
}

export function kur({ ses }) {
  const nesne = new THREE.Group(), kure = new THREE.Group(); nesne.add(kure);
  const ico = new THREE.IcosahedronGeometry(1, 0).attributes.position, kose = i => new THREE.Vector3().fromBufferAttribute(ico, i);
  const metal = new THREE.MeshPhysicalMaterial({ color: '#2b2a30', metalness: 1, roughness: .34, clearcoat: .5, clearcoatRoughness: .3, side: THREE.DoubleSide });
  const bronz = new THREE.MeshStandardMaterial({ color: '#8a5a34', metalness: 1, roughness: .38, side: THREE.DoubleSide });
  const levhalar = [];
  for (let i = 0; i < ico.count; i += 3) {
    const { g, h, orta } = levha([kose(i), kose(i + 1), kose(i + 2)]), e = new THREE.Group();
    for (const [x, m] of [[g, metal], [h, bronz]]) { const a = new THREE.Mesh(x, m); a.castShadow = a.receiveShadow = true; e.add(a); }
    // her levhada küçük bir mercek
    const c = new THREE.Mesh(new THREE.TorusGeometry(.085, .016, 12, 40), bronz), l = new THREE.Mesh(new THREE.SphereGeometry(.07, 24, 12), new THREE.MeshPhysicalMaterial({ color: '#120506', roughness: .1, clearcoat: 1, emissive: '#ff2a12', emissiveIntensity: .25 }));
    for (const x of [c, l]) { x.position.copy(orta).multiplyScalar(R * .995); x.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), orta); e.add(x); }
    l.scale.z = .45; l.position.multiplyScalar(.985);
    kure.add(e); levhalar.push({ e, orta, l, f: i * 1.7 });
  }
  const u = { guc: { value: 0 }, zaman: { value: 0 } };
  const cekirdek = new THREE.Mesh(new THREE.SphereGeometry(.7, 64, 40), new THREE.ShaderMaterial({ uniforms: u,
    vertexShader: 'varying vec3 p,n,g;void main(){p=position;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);g=-q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: `uniform float guc,zaman;varying vec3 p,n,g;
      float h(vec3 q){return fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5);}
      float s(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){float a=s(p*5.+zaman*.4),b=s(p*11.-zaman*.7+a*3.),k=pow(1.-abs(b-.5)*2.,3.);float f=max(dot(normalize(n),normalize(g)),0.);
        vec3 c=mix(vec3(.12,.0,.0),vec3(1.,.16,.03),k)+vec3(1.,.55,.2)*pow(k,5.);gl_FragColor=vec4(c*(.25+guc*1.5)*(.35+.65*f)+vec3(1.,.12,.02)*pow(1.-f,3.)*guc,1.);
        #include <colorspace_fragment>
      }` }));
  kure.add(cekirdek);
  const lamba = new THREE.PointLight('#ff4a1c', 0, 4, 1.4); kure.add(lamba);
  // çekime kapılan kaya parçaları
  const tasG = [0, 1, 2].map(s => { const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = Math.sin(v.x * 3 + s * 5) * Math.sin(v.y * 4 + s) * Math.sin(v.z * 3.4 + s * 2); v.multiplyScalar(1 + f * .4 + Math.sin(v.x * 9 + v.y * 7) * .05); p.setXYZ(i, v.x * 1.2, v.y * .8, v.z); } g.computeVertexNormals(); return g; });
  const tasM = new THREE.MeshStandardMaterial({ color: '#75594c', roughness: .95, flatShading: true });
  const taslar = Array.from({ length: 34 }, (_, i) => { const m = new THREE.Mesh(tasG[i % 3], tasM), r = Math.random; m.castShadow = m.receiveShadow = true; nesne.add(m);
    return { m, u: 1.42 + r() * .6, a: r() * 6.28, h: .25 + r() * .35, y: (r() - .5) * .5, o: .022 + r() ** 3 * .085, d: new THREE.Vector3().randomDirection(), g: r() * .5 }; });
  const egik = new THREE.Quaternion().setFromEuler(new THREE.Euler(.35, 0, -.3));
  let ac = 0, hedef = 0, ug = null;
  return {
    nesne, yaricap: 1.6, durus: [.2, -.4, 0],
    zemin: 'radial-gradient(38vmax 38vmax at 82% 20%,#d9c3a8 0,#9a8478 24%,transparent 58%),linear-gradient(#5b5560,#7d6d68 50%,#40363c 80%,#1c171c)',
    zemin2: 'radial-gradient(60vmax 60vmax at 50% 44%,#a02c16 0,#4e1410 44%,transparent 78%),#1a0809',
    isik: { renk: '#fff0de', guc: 3.2, arka: '#ff7a4a', arkaGuc: 2.4 },
    eylem: { ac: 'Çekimi aç', kapat: 'Çekimi kes', not: 'Etten akrabalarını öldürürken kötülük ettiklerini düşünmediler. Onları canlı saymıyorlardı.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ug?.dur(.4); ug = null; ses.cal('metal', { guc: .7, hiz: .5 }); if (a) { ug = ses.ugultu({ teller: [['sawtooth', 41, .4], ['sawtooth', 41.7, .4], ['sine', 82, .4]], suz: 260, titre: [2.2, .25] }); ug.guc(.45, .8); } },
    guncelle(sn, t) {
      ac = damp(ac, hedef, 2.4, sn); u.guc.value = ac; u.zaman.value = t; lamba.intensity = ac * 9;
      kure.position.y = Math.sin(t * .8) * .025; kure.rotation.y = t * .12;
      for (const { e, orta, l, f } of levhalar) { e.position.copy(orta).multiplyScalar(ac * (.2 + .035 * Math.sin(t * 1.6 + f))); l.material.emissiveIntensity = .25 + ac * 2.6 + Math.max(0, Math.sin(t * .9 + f)) ** 8 * 1.5; }
      for (const s of taslar) { const k = THREE.MathUtils.smoothstep(ac, s.g, s.g + .45); s.a += sn * s.h * (1 + ac); s.m.visible = k > .01;
        s.m.position.set(Math.cos(s.a) * s.u, s.y * .4, Math.sin(s.a) * s.u).multiplyScalar(1 + (1 - k) * .5).applyQuaternion(egik); s.m.scale.setScalar(s.o * k); s.m.rotateOnAxis(s.d, sn * .8); }
      return true;
    },
  };
}
