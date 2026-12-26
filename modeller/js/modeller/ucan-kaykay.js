import * as THREE from 'three';
import { ekleyici, levha, boru, pahliKutu, torna, cizimDoku, hale, KALEM, kalemYukle, acKapa } from '../parca.js';

await kalemYukle();
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  // Üstten görünüş: burun sivri, arka küt
  const dis = [[0, 1.42], [.24, 1.34], [.39, 1.05], [.43, .5], [.4, 0], [.43, -.55], [.42, -1.08], [.3, -1.34], [0, -1.4], [-.3, -1.34], [-.42, -1.08], [-.43, -.55], [-.4, 0], [-.43, .5], [-.39, 1.05], [-.24, 1.34]];
  const egri = new THREE.SplineCurve([...dis, dis[0]].map(p => new THREE.Vector2(...p))).getPoints(160).map(p => [p.x, p.y]);
  const W = 1000, H = 3000;
  const resim = cizimDoku(W / 1.5, H / 1.5, (c, w, h) => {
    const o = w / 1000; c.scale(o, o);
    c.fillStyle = '#f0388c'; c.fillRect(0, 0, W, H);
    // Açılı renk şeritleri ve dalgalar
    const serit = (renk, y, k, e) => { c.fillStyle = renk; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y - e); c.lineTo(W, y - e + k); c.lineTo(0, y + k); c.fill(); };
    serit('#ffd92e', 430, 90, 260); serit('#35c98c', 545, 60, 260); serit('#ffd92e', 2560, 90, -260); serit('#35c98c', 2470, 60, -260);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 10; for (let i = 0; i < 9; i++) { c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, 850 + i * 160 + 26 * Math.sin(x / 90 + i)); c.stroke(); }
    c.fillStyle = '#2b2350'; c.beginPath(); c.arc(W / 2, 760, 205, 0, 7); c.arc(W / 2, 2260, 205, 0, 7); c.fill(); // ayak yerleri
    c.strokeStyle = '#ffd92e'; c.lineWidth = 16; for (const y of [760, 2260]) { c.beginPath(); c.arc(W / 2, y, 228, 0, 7); c.stroke(); }
    c.save(); c.translate(W / 2, 1520); c.rotate(Math.PI / 2); c.textAlign = 'center'; c.font = `255px ${KALEM}`; c.lineJoin = 'round';
    for (const [t, y] of [['HOVER', -40], ['BOARD', 205]]) { c.lineWidth = 46; c.strokeStyle = '#2b2350'; c.strokeText(t, 0, y); c.fillStyle = y < 0 ? '#ffd92e' : '#5ff0b4'; c.fillText(t, 0, y); }
    c.restore();
  });
  const g = levha(egri, .085, .022), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 1 + .5, p.getY(i) / 3 + .5);
  g.rotateX(-Math.PI / 2);
  // Burun ve kuyruk hafif kalkık
  for (let i = 0; i < p.count; i++) { const z = Math.abs(p.getZ(i)); p.setY(i, p.getY(i) + .32 * Math.max(0, z - .95) ** 1.7); } g.computeVertexNormals();
  const plastik = new THREE.MeshPhysicalMaterial({ map: resim, roughness: .32, clearcoat: .7, clearcoatRoughness: .2 }), yan = new THREE.MeshPhysicalMaterial({ color: '#c91f6c', roughness: .35, clearcoat: .6 }), koyu = new THREE.MeshStandardMaterial({ color: '#2b2350', roughness: .7 }), gri = new THREE.MeshStandardMaterial({ color: '#c9ccd4', metalness: .8, roughness: .3 });
  ekle(g, [plastik, yan]);
  // Ayak kayışı, tutamak
  ekle(boru([[-.41, .03, .62], [-.32, .2, .62], [0, .27, .62], [.32, .2, .62], [.41, .03, .62]], .03, 50).scale(1, 1, 1), koyu); ekle(boru([[-.41, .03, .7], [-.32, .2, .7], [0, .27, .7], [.32, .2, .7], [.41, .03, .7]], .03, 50), new THREE.MeshStandardMaterial({ color: '#5ff0b4', roughness: .6 }));
  for (const x of [-1, 1]) ekle(pahliKutu(.05, .06, .2, .014), gri, x * .415, .04, .66);
  // Altta iki mıknatıs diski
  const parlak = new THREE.MeshStandardMaterial({ color: '#8ff4ff', emissive: '#3fe0ff', emissiveIntensity: .15, roughness: .2 }), haleler = [];
  for (const z of [.76, -.76]) {
    ekle(torna([[0, -.16], [.2, -.16], [.27, -.13], [.3, -.08], [.3, -.04], [0, -.04]], 56), gri, 0, 0, z); ekle(new THREE.TorusGeometry(.225, .022, 10, 56).rotateX(Math.PI / 2), parlak, 0, -.158, z); ekle(new THREE.CylinderGeometry(.1, .1, .02, 32), parlak, 0, -.163, z);
    const h = hale('#38d8ff', .75, .4); h.position.set(0, -.24, z); ic.add(h); haleler.push(h);
  }
  // Yerde yayılan mavi halkalar
  const dalga = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { zaman: { value: 0 }, guc: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float zaman,guc;varying vec2 p;float h(vec2 c){float r=length(p-c);return pow(.5+.5*sin(r*16.-zaman*8.),6.)*exp(-r*1.7)*smoothstep(2.1,1.2,length(p*vec2(1.,.85)));}void main(){float d=h(vec2(0.,.76))+h(vec2(0.,-.76));gl_FragColor=vec4(.3,.85,1.,min(d*guc,.8));}',
  }));
  dalga.position.y = -.62; dalga.renderOrder = 1; nesne.add(dalga);
  const isik = new THREE.PointLight('#38d8ff', 0, 0, 1.3); isik.position.y = -.5; nesne.add(isik);
  let vin = null;
  const a = acKapa({
    azHareket, hiz: 2.4,
    uygula(q, z) {
      ic.position.y = -.3 + q * (.42 + .05 * Math.sin(z * 2.1)); ic.rotation.set(.05 * Math.sin(z * 1.5) * q, 0, .09 * Math.sin(z * 1.9 + 1) * q);
      parlak.emissiveIntensity = .15 + 1.8 * q; haleler.forEach((h, i) => h.ayarla(q * (.7 + .08 * Math.sin(z * 19 + i))));
      isik.intensity = 3 * q; dalga.material.uniforms.zaman.value = z; dalga.material.uniforms.guc.value = q; dalga.visible = q > .01;
    },
  });
  return {
    nesne, yaricap: 1.5, durus: [0.72, 0.62, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#c48f3a 0%,#7c5524 48%,#352210 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#6a48a8 0%,#33225f 48%,#120b28 100%)',
    eylem: { ac: 'Havalan', kapat: 'Yere indir', not: 'Suyun üstünde çalışmaz. Marty bunu zor yoldan öğrendi.', degistir: a.degistir },
    sesVer(d) {
      vin?.dur(.3); vin = null; ses.cal('guc-alani', { guc: .35, hiz: d ? 1.2 : .8 });
      if (d) { vin = ses.ugultu({ teller: [['sine', 180, .5], ['triangle', 271, .3], ['sine', 542, .12]], suz: 1200, titre: [2.1, .25] }); vin.hiz(.6, .001); vin.hiz(1, .7); vin.guc(.22, .5); }
    },
    guncelle: a.guncelle,
  };
}
