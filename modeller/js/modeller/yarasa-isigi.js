import * as THREE from 'three';
import { ekleyici, torna, egriTorna, pahliKutu, levha, cubuk, cizimDoku, hale, acKapa } from '../parca.js';
import { yarasa } from './batarang.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const boya = new THREE.MeshPhysicalMaterial({ color: '#4a5360', metalness: .6, roughness: .4, clearcoat: .4 }), koyu = new THREE.MeshStandardMaterial({ color: '#262a30', metalness: .6, roughness: .5 }), krom = new THREE.MeshStandardMaterial({ color: '#b9c0c8', metalness: 1, roughness: .2 }), camM = new THREE.MeshPhysicalMaterial({ color: '#fff0b8', emissive: '#ffe27a', emissiveIntensity: .08, roughness: .1, clearcoat: 1 }), kara = new THREE.MeshStandardMaterial({ color: '#0b0c0e', roughness: .5 });
  // Taban, çatal ayak
  ekle(torna([[0, -1.06], [.62, -1.06], [.66, -1.02], [.66, -.95], [.58, -.9], [.2, -.86], [.2, -.76], [0, -.76]], 64), koyu); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; ekle(new THREE.CylinderGeometry(.025, .025, .03, 12), krom, Math.sin(a) * .56, -.9, Math.cos(a) * .56); }
  for (const s of [-1, 1]) { ekle(cubuk([s * .1, -.78, 0], [s * .74, -.62, 0], .06, .055, 18), boya); ekle(cubuk([s * .74, -.64, 0], [s * .74, .0, 0], .055, .05, 18), boya); ekle(new THREE.SphereGeometry(.06, 20, 14), boya, s * .74, -.625, 0); ekle(torna([[0, 0], [.12, 0], [.12, .06], [.08, .09], [0, .09]], 32).rotateZ(-s * Math.PI / 2), krom, s * .7, 0, 0); }
  // Fener başı
  const bas = new THREE.Group(); ic.add(bas); const B = (g, m, x, y, z) => ekle(g, m, x, y, z, bas);
  B(egriTorna([[0, -.52], [.2, -.5], [.42, -.4], [.55, -.2], [.6, .05], [.6, .3]]).rotateX(Math.PI / 2), boya); B(torna([[.6, .24], [.67, .24], [.67, .38], [.6, .4], [.55, .4], [.55, .3]], 72).rotateX(Math.PI / 2), krom); for (const z of [-.1, .05, .18]) B(new THREE.TorusGeometry(.6, .014, 8, 72), koyu, 0, 0, z);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; B(pahliKutu(.05, .16, .22, .01), koyu, Math.cos(a) * .42, Math.sin(a) * .42, -.32).rotation.z = a - Math.PI / 2; }
  B(new THREE.SphereGeometry(1.2, 48, 12, 0, 6.283, 0, .48).rotateX(Math.PI / 2).translate(0, 0, -1.064), camM, 0, 0, .34); B(levha(yarasa(.44), .02, .004), kara, 0, .02, .485);
  // Işık huzmesi ve gökteki işaret
  const BOY = 2.5, huz = B(new THREE.CylinderGeometry(.82, .55, BOY, 64, 1, true).rotateX(Math.PI / 2).translate(0, 0, BOY / 2 + .42), new THREE.ShaderMaterial({ uniforms: { guc: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float k,v;void main(){v=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz)));gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform float guc;varying float k,v;void main(){gl_FragColor=vec4(1.,.9,.55,pow(k,1.6)*(.34-.2*v)*guc);}' })); huz.renderOrder = 3;
  const isaret = cizimDoku(1024, 1024, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, '#fff3b0'); g.addColorStop(.74, '#ffdf6e'); g.addColorStop(.8, 'rgb(255 214 90/.45)'); g.addColorStop(1, 'rgb(255 200 80/0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2 + 10); c.scale(290, -290); c.beginPath(); const s = yarasa().getPoints(16); s.forEach(p => c.lineTo(p.x, p.y)); c.closePath(); c.fillStyle = '#0a0d14'; c.fill(); });
  const gok = B(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { harita: { value: isaret }, guc: { value: 0 }, zaman: { value: 0 } }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*vec2(1.12,.98);gl_Position=projectionMatrix*m;}', fragmentShader: `uniform sampler2D harita;uniform float guc,zaman;varying vec2 u;
    float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
    void main(){vec4 t=texture2D(harita,u);float b=n(u*4.+vec2(zaman*.12,0.))*.6+n(u*9.-vec2(zaman*.2,0.))*.4;gl_FragColor=vec4(t.rgb*(.78+.35*b),t.a*guc*(.75+.35*b));}` }), 0, 0, BOY + .5); gok.frustumCulled = false; gok.renderOrder = 4;
  const h = hale('#ffe08a', 1.3, .5), isik = new THREE.PointLight('#ffe9a8', 0, 0, 1.2); h.position.z = .5; isik.position.z = 1.3; bas.add(h, isik);
  const model = { nesne, yaricap: 1.24, durus: [0.08, -0.45, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#7a6a4a 0%,#403726 48%,#17130c 100%)', zemin2: 'radial-gradient(100% 70% at 50% 25%,#3d4a66 0%,#1a2338 48%,#05080f 100%)' };
  let ug = null;
  const a = acKapa({ azHareket, hiz: 2.6, uygula(p, z) { const n = 1 - .05 * Math.max(0, Math.sin(z * 23) * Math.sin(z * 7)); bas.rotation.x = -.12 - 1.2 * p; bas.rotation.y = .1 * p * Math.sin(z * .6); huz.visible = gok.visible = p > .02; huz.material.uniforms.guc.value = p * p * n; gok.material.uniforms.guc.value = Math.max(0, p * 1.6 - .6) * n; gok.material.uniforms.zaman.value = z; camM.emissiveIntensity = .08 + 1.2 * p * n; h.ayarla(p * .5 * n); isik.intensity = 4 * p; model.yaricap = 1.24 + .92 * p; ic.position.y = -1.12 * p; } });
  model.eylem = { ac: 'İşareti yak', kapat: 'Söndür', not: 'Gotham’ın yardıma ihtiyacı var.', degistir: a.degistir };
  model.sesVer = d => { ug?.dur(.3); ug = null; ses.cal(d ? 'metal' : 'guc-kapat', { guc: .6, hiz: .7 }); if (d) { ses.cal('guc-ac', { guc: .5, hiz: .7, gecikme: .1 }); ug = ses.ugultu({ teller: [['sawtooth', 60, .35], ['triangle', 120, .3]], suz: 420, titre: [8, .1] }); ug.guc(.22, .6); } };
  model.guncelle = a.guncelle;
  return model;
}
