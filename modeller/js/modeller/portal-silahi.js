import * as THREE from 'three';
import { ekleyici, yandan, torna, pahliKutu, cizimDoku, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const beyaz = new THREE.MeshPhysicalMaterial({ color: '#d9dde0', roughness: .4, clearcoat: .4 }), gri = new THREE.MeshPhysicalMaterial({ color: '#8b9299', roughness: .4, metalness: .4 }), koyu = new THREE.MeshStandardMaterial({ color: '#30343a', roughness: .55, metalness: .3 }), yesil = new THREE.MeshPhysicalMaterial({ color: '#54ff3c', emissive: '#3cff24', emissiveIntensity: .45, roughness: .1, transparent: true, opacity: .85 }), cam = new THREE.MeshPhysicalMaterial({ color: '#d8ffd8', transparent: true, opacity: .22, roughness: .03, clearcoat: 1, depthWrite: false });
  // Kutu gövde, namlu burnu, kabza, tetik
  ekle(yandan([[-.75, -.18], [.62, -.18], [.74, -.08], [.74, .14], [.6, .24], [-.68, .24], [-.78, .12]], .46, .035), beyaz);
  ekle(yandan([[-.62, -.95], [-.3, -.95], [-.16, -.18], [-.6, -.18]], .3, .04), beyaz); ekle(yandan([[-.6, -.86], [-.34, -.86], [-.24, -.3], [-.55, -.3]], .325, .03), koyu);
  for (let i = 0; i < 5; i++) ekle(pahliKutu(.335, .02, .22, .006), gri, 0, -.38 - i * .1, -.42 - i * .018);
  ekle(yandan([[-.12, -.18], [.06, -.18], [.0, -.36], [-.05, -.36]], .07, .012), koyu); const kg = new THREE.TorusGeometry(.17, .022, 10, 32, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2); ekle(kg, gri, 0, -.2, .02);
  ekle(torna([[0, .72], [.2, .72], [.215, .76], [.215, .9], [.18, .95], [.13, .95], [.12, .88], [0, .88]], 56).rotateX(Math.PI / 2), gri, 0, .03, 0); const uc = ekle(new THREE.SphereGeometry(.115, 28, 18).scale(1, 1, .5), yesil, 0, .03, .92);
  for (const [x, y] of [[-.15, .15], [.15, .15], [0, -.13]]) ekle(torna([[0, .7], [.035, .7], [.035, .77], [0, .79]], 20).rotateX(Math.PI / 2), yesil, x, y, 0);
  // Yanlarda çizgiler ve vidalar; üstte kırmızı rakamlı ekran
  for (const x of [-1, 1]) { ekle(pahliKutu(.012, .03, 1.1, .003), koyu, x * .231, .05, 0); ekle(pahliKutu(.012, .1, .3, .003), gri, x * .231, -.07, -.4); for (const z of [-.62, .55]) ekle(new THREE.CylinderGeometry(.022, .022, .02, 16).rotateZ(Math.PI / 2), gri, x * .23, .16, z); }
  const ekran = cizimDoku(512, 220, (c, w, h) => { c.fillStyle = '#190404'; c.fillRect(0, 0, w, h); c.font = '700 160px "Courier New", monospace'; c.textAlign = 'center'; c.fillStyle = '#ff3b28'; c.shadowColor = '#ff2010'; c.shadowBlur = 18; c.fillText('C137', w / 2, 162, w - 40); });
  const eg = new THREE.Group(); eg.position.set(0, .27, -.48); eg.rotation.x = .28; ic.add(eg); ekle(pahliKutu(.36, .07, .24, .02), koyu, 0, 0, 0, eg); const ek = ekle(new THREE.PlaneGeometry(.31, .16).rotateX(-Math.PI / 2).rotateY(Math.PI), new THREE.MeshStandardMaterial({ map: ekran, emissiveMap: ekran, emissive: '#fff', emissiveIntensity: .9, roughness: .3 }), 0, .0365, 0, eg); ek.rotation.y = Math.PI;
  ekle(torna([[0, 0], [.05, 0], [.05, .05], [.04, .06], [0, .06]], 28), gri, 0, .24, -.2);
  // Portal sıvısı: cam tüp içinde köpüren yeşil
  const tup = new THREE.Group(); tup.position.set(0, .24, .25); ic.add(tup);
  ekle(torna([[0, 0], [.19, 0], [.2, .03], [.18, .08], [0, .08]], 48), gri, 0, 0, 0, tup); ekle(new THREE.CylinderGeometry(.145, .145, .44, 44), yesil, 0, .28, 0, tup).renderOrder = 1; ekle(new THREE.CapsuleGeometry(.165, .42, 12, 48).translate(0, .3, 0), cam, 0, 0, 0, tup).renderOrder = 3; ekle(torna([[0, 0], [.09, 0], [.1, .04], [.06, .08], [0, .08]], 32), gri, 0, .655, 0, tup);
  const bm = new THREE.MeshBasicMaterial({ color: '#e6ffdc' }), bal = Array.from({ length: 9 }, (_, i) => ekle(new THREE.SphereGeometry(.012 + (i % 3) * .006, 10, 8), bm, 0, 0, 0, tup));

  // Portal: burgulu yeşil girdap
  const pm = new THREE.ShaderMaterial({ uniforms: { zaman: { value: 0 }, guc: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float zaman,guc;varying vec2 p;
    float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
    void main(){float r=length(p),a=atan(p.y,p.x);float kenar=.86+.07*sin(a*5.+zaman*3.)+.05*sin(a*9.-zaman*4.);
      float b=a+3.2*(1.-r)*(1.-r)+zaman*1.4;vec2 q=vec2(cos(b),sin(b))*r;float k=n(q*4.+9.)*.6+n(q*9.-zaman*.6)*.4,s=.5+.5*sin(a*3.+log(r+.08)*7.+zaman*5.+k*4.);
      vec3 c=mix(vec3(.05,.42,.05),vec3(.32,.95,.16),s);c=mix(c,vec3(.9,1.,.55),smoothstep(.62,.95,s*k*1.7));c=mix(c,vec3(.95,1.,.75),smoothstep(.22,.0,r));
      float d=smoothstep(kenar,kenar-.06,r);c+=vec3(.5,1.,.3)*smoothstep(.12,.0,abs(r-kenar+.04))*.8;float ha=exp(-max(r-kenar,0.)*9.)*.55*smoothstep(1.3,1.05,r);
      gl_FragColor=vec4(d>.5?c:vec3(.3,1.,.2),max(d,ha*step(d,.99))*guc);}` });
  const portal = ekle(new THREE.CircleGeometry(1.32, 72), pm, 0, .1, 2.05); portal.renderOrder = 2;
  const h = hale('#5cff3a', .5, .6), isik = new THREE.PointLight('#6bff4a', 0, 0, 1.2); h.position.set(0, .03, .98); isik.position.set(0, .2, 1.7); ic.add(h, isik);
  const model = { nesne, yaricap: 1.12, durus: [0.14, -0.95, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#5a7f9a 0%,#2c4459 48%,#0f1a26 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#2a5a6a 0%,#122c3a 48%,#050f17 100%)' };
  let vin = null;
  const a = acKapa({
    azHareket, hiz: 3, surekli: true,
    uygula(p, z) {
      portal.visible = p > .01; portal.scale.set(.75 * p, p, 1); pm.uniforms.zaman.value = z; pm.uniforms.guc.value = Math.min(1, p * 1.5);
      ic.position.z = -.95 * p; model.yaricap = 1.12 + .42 * p; h.ayarla(p * (.7 + .2 * Math.sin(z * 21))); isik.intensity = 5 * p; yesil.emissiveIntensity = .45 + p * .7 + .08 * Math.sin(z * 5);
      bal.forEach((o, i) => { const t = (z * (.35 + .1 * (i % 3) + p * .8) + i * .618) % 1; o.position.set(.09 * Math.sin(i * 2.4 + z), .08 + t * .4, .09 * Math.cos(i * 2.4 + z)); });
    },
  });
  model.eylem = { ac: 'Portal aç', kapat: 'Portalı kapat', not: 'Boyut C-137’den çıkış. Dönüş garantisi yoktur, Morty.', degistir: a.degistir };
  model.sesVer = d => { vin?.dur(.3); vin = null; ses.cal('portal', { guc: .7, hiz: d ? 1 : 1.3 }); if (d) { vin = ses.ugultu({ teller: [['sine', 92, .5], ['triangle', 139, .3], ['sine', 278, .15]], suz: 700, titre: [3.2, .35] }); vin.guc(.28, .5); } };
  model.guncelle = a.guncelle;
  return model;
}
