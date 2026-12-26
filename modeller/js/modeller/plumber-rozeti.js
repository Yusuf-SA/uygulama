import * as THREE from 'three';
import { ekleyici, torna, levha, pahliKutu, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.rotation.x = 0; nesne.add(ic);
  const gri = new THREE.MeshPhysicalMaterial({ color: '#aeb4b8', metalness: .9, roughness: .25, clearcoat: .4 }), siyah = new THREE.MeshPhysicalMaterial({ color: '#15191a', roughness: .3, clearcoat: .8 }), yesil = new THREE.MeshPhysicalMaterial({ color: '#4be02f', emissive: '#3cff1c', emissiveIntensity: .35, roughness: .15, clearcoat: 1 });
  const t = (p, m) => ekle(torna(p, 96).rotateX(Math.PI / 2), m);
  t([[0, -.12], [.82, -.12], [.92, -.05], [.95, .03], [.9, .1], [.8, .13], [.72, .1], [.72, .05], [0, .05]], gri); t([[0, .052], [.715, .052], [.715, .06], [0, .062]], siyah);
  // Kum saati
  const R = .69, u = [], alt = []; for (let i = 0; i <= 16; i++) { const a = Math.PI / 2 - .74 + i / 16 * 1.48; u.push([Math.cos(a) * R, Math.sin(a) * R]); alt.push([-Math.cos(a) * R, -Math.sin(a) * R]); }
  ekle(levha([...u, [-.13, .0], ...alt, [.13, .0]], .06, .014), yesil, 0, 0, .085);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + .26, o = ekle(pahliKutu(.05, .1, .03, .01), i % 3 ? siyah : yesil, Math.cos(a) * .86, Math.sin(a) * .86, .11); o.rotation.z = a; }
  t([[.955, -.02], [.985, -.02], [.985, .02], [.955, .02]], siyah); ekle(pahliKutu(.5, .16, .06, .02), siyah, 0, 0, -.14); t([[.5, -.121], [.54, -.121], [.54, -.128], [.5, -.128]], siyah);

  // Hologram: ışık huzmesi içinde dönen gezegen ve yörüngeler
  const holo = new THREE.Group(); ic.add(holo);
  const m = new THREE.ShaderMaterial({ uniforms: { zaman: { value: 0 }, guc: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float y;void main(){y=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float zaman,guc;varying float y;void main(){float s=.6+.4*sin(y*70.-zaman*9.);gl_FragColor=vec4(.3,1.,.2,guc*.16*s*smoothstep(1.15,.1,y));}' });
  ekle(new THREE.CylinderGeometry(.66, .3, 1.1, 64, 1, true).rotateX(Math.PI / 2).translate(0, 0, .6), m, 0, 0, 0, holo).renderOrder = 3;
  const tel = new THREE.LineBasicMaterial({ color: '#7dff5a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), kure = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.36, 2)), tel); kure.position.z = .95; holo.add(kure);
  const dolu = ekle(new THREE.SphereGeometry(.33, 32, 24), new THREE.MeshBasicMaterial({ color: '#2aff10', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, .95, holo);
  const yor = [0, 1, 2].map(i => { const g = new THREE.Group(); g.position.z = .95; g.rotation.set(1.1 + i * .6, i * 1.1, 0); holo.add(g); const e = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 80 }, (_, k) => new THREE.Vector3(Math.cos(k / 80 * 6.283) * (.47 + i * .07), Math.sin(k / 80 * 6.283) * (.47 + i * .07), 0))), tel); g.add(e); const n = ekle(new THREE.SphereGeometry(.028, 14, 10), new THREE.MeshBasicMaterial({ color: '#d8ffcc' }), 0, 0, 0, g); g.userData = { n, r: .47 + i * .07, h: 1.4 - i * .35 }; return g; });
  const isik = new THREE.PointLight('#5dff3a', 0, 0, 1.2), zerre = kivilcimlar({ sayi: 60, renk: '#8dff6a', genis: 2.6, boy: 2.8, tane: 1 }); isik.position.z = .9; ic.add(isik);
  let vin = null;
  const model = {
    nesne, sahne: zerre, yaricap: 1.12, durus: [0.1, -0.45, 0.04],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7a8a6a 0%,#414c38 48%,#171c13 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#1f6b4a 0%,#0d3529 48%,#03120e 100%)',
  };
  const a = acKapa({
    azHareket, hiz: 3,
    uygula(p, z) {
      holo.visible = p > .01; holo.scale.set(p, p, Math.max(.01, p)); m.uniforms.zaman.value = z; m.uniforms.guc.value = p * (.9 + .1 * Math.sin(z * 31));
      tel.opacity = p * .7; dolu.material.opacity = p * .14; kure.rotation.set(.4, z * .8, 0); for (const g of yor) { const b = z * g.userData.h; g.userData.n.position.set(Math.cos(b) * g.userData.r, Math.sin(b) * g.userData.r, 0); }
      yesil.emissiveIntensity = .35 + p * .7; isik.intensity = .7 * p; zerre.ayarla(z * 1.5, p * .6); ic.position.z = -.3 * p; ic.rotation.x = -.75 * p; ic.position.y = -.28 * p; model.yaricap = 1.12 + .22 * p;
    },
  });
  model.eylem = { ac: 'Hologramı aç', kapat: 'Kapat', not: 'Tesisatçıyım diyen herkes boru tamir etmez.', degistir: a.degistir };
  model.sesVer = d => { vin?.dur(.3); vin = null; ses.cal(d ? 'guc-ac' : 'guc-kapat', { guc: .5, hiz: 1.3 }); if (d) { vin = ses.ugultu({ teller: [['sine', 330, .4], ['sine', 495, .25], ['triangle', 110, .3]], suz: 1500, titre: [4, .25] }); vin.guc(.13, .5); } };
  model.guncelle = a.guncelle;
  return model;
}
