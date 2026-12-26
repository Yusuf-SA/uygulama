import * as THREE from 'three';
import { ekleyici, kesitler, torna, hale, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), kun = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  kun.add(ic); nesne.add(kun); ic.position.y = -.12;
  // Kunai: baklava kesitli kara çelik, bez sargılı kabza, halka
  const celik = new THREE.MeshPhysicalMaterial({ color: '#4c525c', metalness: .95, roughness: .28, clearcoat: .4 }), bile = new THREE.MeshStandardMaterial({ color: '#aeb6c0', metalness: 1, roughness: .2 }), bez = new THREE.MeshStandardMaterial({ color: '#d8d0bd', roughness: .95 });
  const nam = (k, d) => [[-.02, .06, .05], [.12, .1, .055], [.34, .235, .07], [.42, .245, .07], [.8, .16, .055], [1.2, .07, .03], [1.42, .004, .003]].map(([y, w, q]) => [[w * k, 0], [0, q * d], [-w * k, 0], [0, -q * d]].map(([x, z]) => [x, z, y]));
  ekle(kesitler(nam(1, .82)).rotateX(-Math.PI / 2), bile); ekle(kesitler(nam(.86, 1)).rotateX(-Math.PI / 2), celik);
  ekle(new THREE.CylinderGeometry(.06, .055, .66, 24), celik, 0, -.33, 0); for (const s of [-1, 1]) { const n = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 9 * s; n.push(new THREE.Vector3(Math.cos(a) * .062, -.08 - i / 120 * .5, Math.sin(a) * .062)); } ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n), 240, .02, 6), bez).scale.set(1, 1, 1); }
  ekle(new THREE.TorusGeometry(.13, .032, 16, 56), celik, 0, -.79, 0); ekle(torna([[0, -.68], [.065, -.68], [.075, -.63], [.065, -.6], [0, -.6]], 24), celik);

  // Rasengan: dönen iplikçiklerden enerji küresi
  const ras = new THREE.Group(); nesne.add(ras);
  const kure = new THREE.Mesh(new THREE.SphereGeometry(.62, 72, 48), new THREE.ShaderMaterial({ uniforms: { zaman: { value: 0 }, guc: { value: 0 } }, transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,p;varying float k;void main(){p=normalize(position);n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);k=max(dot(n,normalize(-m.xyz)),0.);gl_Position=projectionMatrix*m;}', fragmentShader: `uniform float zaman,guc;varying vec3 n,p;varying float k;
    float h(vec3 v){return fract(sin(dot(v,vec3(127.1,311.7,74.7)))*43758.5);}float g(vec3 v){vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
    vec3 don(vec3 v,vec3 e,float a){e=normalize(e);return v*cos(a)+cross(e,v)*sin(a)+e*dot(e,v)*(1.-cos(a));}
    void main(){float c=0.;for(int i=0;i<3;i++){float f=float(i);vec3 e=vec3(sin(f*2.1),cos(f*1.7),sin(f*4.+1.)),q=don(p,e,zaman*(5.+f*1.6)+dot(p,normalize(e))*3.5);float s=g(q*vec3(2.2,7.,2.2)+f*9.);c+=pow(1.-abs(s*2.-1.),6.)*.65;}
      float r=pow(1.-k,2.2),m=pow(k,5.);vec3 d=mix(vec3(.08,.38,.95),vec3(.45,.82,1.),clamp(c,0.,1.));d+=vec3(.75,.95,1.)*pow(min(c,1.3),2.)*.55+vec3(.8,.95,1.)*m*.75+vec3(.35,.7,1.)*r;
      gl_FragColor=vec4(d,clamp(.42+c*.5+r*.7+m*.6,0.,1.)*guc);}` })); kure.renderOrder = 3; ras.add(kure);
  const tm = new THREE.MeshBasicMaterial({ color: '#c8f0ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), hal = Array.from({ length: 5 }, (_, i) => { const o = new THREE.Mesh(new THREE.TorusGeometry(.66 + i * .035, .007, 6, 90, 3.4 + i * .3), tm); o.rotation.set(i * 1.3, i * 2.1, 0); o.renderOrder = 4; ras.add(o); return o; });
  const h1 = hale('#3fa8ff', 1.7, .3), isik = new THREE.PointLight('#6fc4ff', 0, 0, 1.2), kiv = kivilcimlar({ sayi: 110, renk: '#9fdcff', genis: 3, boy: 3.4, tane: 1.3 }); ras.add(h1, isik);
  let hizli = 0;
  const a = acKapa({
    azHareket, hiz: 3,
    uygula(p, z, sn) {
      hizli += sn * p * 2.6; ras.visible = p > .01; const n = 1 + .02 * Math.sin(z * 31) * p; ras.scale.setScalar(Math.max(.001, p * n)); ras.position.y = -.05; kure.material.uniforms.zaman.value = z; kure.material.uniforms.guc.value = p; tm.opacity = .8 * p; hal.forEach((o, i) => { o.rotation.z = z * (9 + i * 2) * (i % 2 ? 1 : -1); o.rotation.x = i * 1.3 + z * .9; });
      h1.ayarla(p * .7 * n); isik.intensity = 9 * p; kiv.ayarla(z * 5, p);
      // Kunai kürenin çevresinde döner
      const s = 1 - .42 * p, r = 1.12 * p; kun.scale.setScalar(s); kun.position.set(Math.sin(hizli) * r, .18 * p * Math.sin(hizli * .7), Math.cos(hizli) * r); kun.rotation.set(.35 * p, hizli * 1.0, -.42 * (1 - p) - 1.35 * p);
    },
  });
  let ug = null, ug2 = null;
  return {
    nesne, sahne: kiv, yaricap: 1.36, durus: [0.12, -0.35, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#a86a35 0%,#5f3a20 48%,#22130b 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#1f5a9c 0%,#0f2c58 48%,#040d1f 100%)',
    eylem: { ac: 'Rasengan!', kapat: 'Çakrayı bırak', not: 'Çakrayı avucunda döndür, sıkıştır, sakın bırakma.', degistir: a.degistir },
    sesVer(d) { ug?.dur(.3); ug2?.dur(.3); ug = ug2 = null; if (d) { ses.cal('itis', { guc: .5, hiz: .8 }); ug = ses.vizilti({ orta: 900, vurus: 13 }); ug.guc(.4, .5); ug2 = ses.ugultu({ teller: [['sine', 180, .4], ['triangle', 271, .25]], suz: 900, titre: [11, .35] }); ug2.guc(.2, .5); } else ses.cal('savrulma', { guc: .6 }); },
    guncelle: a.guncelle,
  };
}
