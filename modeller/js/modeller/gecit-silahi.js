import * as THREE from 'three';
import { ekleyici, kesitler, torna, pahliKutu, boru, cizimDoku, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), sil = new THREE.Group(), ekle = ekleyici(sil);
  nesne.add(sil);
  const beyaz = new THREE.MeshPhysicalMaterial({ color: '#e4e7ea', roughness: .22, clearcoat: .9 }), siyah = new THREE.MeshPhysicalMaterial({ color: '#1b1d21', roughness: .4, clearcoat: .4 }), gri = new THREE.MeshStandardMaterial({ color: '#70767e', metalness: .8, roughness: .35 }), camM = new THREE.MeshPhysicalMaterial({ color: '#cfe6f2', transparent: true, opacity: .25, roughness: .04, clearcoat: 1, depthWrite: false }), oz = new THREE.MeshBasicMaterial({ color: '#4aa8ff' });
  // Kabuk: yumurta gövde, arkası beyaz iki parça, arada siyah hat
  const se = (z, w, h, y = 0) => Array.from({ length: 36 }, (_, i) => { const a = i / 36 * 6.283; return [Math.cos(a) * w, Math.sin(a) * h + y, z]; });
  ekle(kesitler([se(-.98, .04, .04, -.04), se(-.94, .18, .16, -.03), se(-.8, .31, .28, -.01), se(-.55, .4, .37), se(-.3, .42, .4), se(-.12, .4, .38), se(-.08, .36, .34)], true), beyaz); ekle(kesitler([se(-.12, .33, .31), se(.1, .3, .28), se(.32, .24, .22)], true), siyah); ekle(kesitler([se(-.02, .37, .35), se(.02, .39, .37), se(.18, .36, .34), se(.3, .3, .28), se(.32, .27, .25)], true), beyaz);
  for (const s of [-1, 1]) { ekle(boru([[s * .2, .355, -.3], [s * .16, .3, -.65], [s * .09, .14, -.93]], .011, 24), siyah); ekle(pahliKutu(.02, .1, .22, .006), siyah, s * .415, -.03, -.34); }
  // Cam tüp ve içindeki ışık, çelik namlu
  ekle(new THREE.CylinderGeometry(.13, .13, .46, 40, 1, true).rotateX(Math.PI / 2), camM, 0, 0, .54).renderOrder = 2; ekle(new THREE.CylinderGeometry(.035, .035, .46, 20).rotateX(Math.PI / 2), oz, 0, 0, .54); for (const z of [.36, .54, .72]) ekle(new THREE.TorusGeometry(.13, .012, 8, 40), gri, 0, 0, z); ekle(torna([[.06, .76], [.17, .76], [.18, .8], [.18, .88], [.14, .92], [.1, .92], [.09, .86], [.06, .86]], 48).rotateX(Math.PI / 2), siyah); const uc = ekle(new THREE.SphereGeometry(.085, 24, 16).scale(1, 1, .5), oz, 0, 0, .89);
  // Üç kıskaç
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.rotation.z = i / 3 * 6.283 + Math.PI / 2; sil.add(g); ekle(boru([[.24, 0, .22], [.4, 0, .42], [.4, 0, .7], [.3, 0, .92]], .032, 28), siyah, 0, 0, 0, g); ekle(pahliKutu(.09, .09, .16, .02), beyaz, .4, 0, .56, g); ekle(torna([[0, 0], [.03, 0], [.012, .16], [0, .17]], 16).rotateX(Math.PI / 2), gri, .3, 0, .9, g).rotation.y = -.45; ekle(new THREE.SphereGeometry(.045, 18, 12), gri, .4, 0, .42, g); }
  ekle(boru([[.0, -.36, -.4], [.0, -.5, -.3], [.0, -.52, -.05], [.0, -.36, .1]], .045, 30), siyah); ekle(boru([[.3, .2, -.5], [.46, .3, -.1], [.34, .24, .25]], .018, 24), siyah); ekle(boru([[-.3, .2, -.5], [-.46, .3, -.1], [-.34, .24, .25]], .018, 24), siyah);

  // Yerde mavi, tavanda turuncu geçit; küp ikisi arasında sonsuza dek düşer
  const gec = (r1, r2) => new THREE.ShaderMaterial({ uniforms: { guc: { value: 0 }, zaman: { value: 0 }, a: { value: new THREE.Color().setStyle(r1, THREE.LinearSRGBColorSpace) }, b: { value: new THREE.Color().setStyle(r2, THREE.LinearSRGBColorSpace) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float guc,zaman;uniform vec3 a,b;varying vec2 p;void main(){float r=length(p)/.62,q=atan(p.y,p.x),d=.9+.025*sin(q*7.+zaman*6.)+.02*sin(q*11.-zaman*8.),k=smoothstep(.17,.0,abs(r-d)),i=smoothstep(d,d-.12,r),s=.5+.5*sin(q*4.+r*9.-zaman*5.);vec3 c=mix(a*.16,a*.5,s*r)*i+mix(b,vec3(1.),k*.55)*k*1.3;gl_FragColor=vec4(c,max(i*.9,k)*guc*smoothstep(1.25,1.,r));}' });
  const gm = [gec('#1f7bff', '#5ab4ff'), gec('#ff7a10', '#ffb04a')], X = .5, Yk = 1.42, g2 = gm.map((m, i) => { const o = new THREE.Mesh(new THREE.CircleGeometry(.8, 72).rotateX(-Math.PI / 2), m); o.position.set(X, i ? Yk : -Yk, 0); o.renderOrder = 1; nesne.add(o); return o; }), hl = ['#3a92ff', '#ff8a2a'].map((r, i) => { const h = hale(r, 1.05, 0), l = new THREE.PointLight(r, 0, 0, 1.2); h.position.copy(g2[i].position); l.position.set(X, (i ? 1 : -1) * (Yk - .3), .5); nesne.add(h, l); return [h, l]; });
  const yuz = cizimDoku(256, 256, (c, w) => { c.fillStyle = '#c3c8cd'; c.fillRect(0, 0, w, w); c.fillStyle = '#8b9299'; c.fillRect(0, w * .44, w, w * .12); c.fillRect(w * .44, 0, w * .12, w); c.fillStyle = '#e7eaec'; c.beginPath(); c.arc(w / 2, w / 2, w * .27, 0, 7); c.fill(); c.strokeStyle = '#6d747b'; c.lineWidth = 8; c.stroke(); c.fillStyle = '#ff86b4'; c.beginPath(); const x = w / 2, y = w * .56, s = w * .15; c.moveTo(x, y + s * .75); c.bezierCurveTo(x - s * 1.8, y - s * .4, x - s * .8, y - s * 1.5, x, y - s * .6); c.bezierCurveTo(x + s * .8, y - s * 1.5, x + s * 1.8, y - s * .4, x, y + s * .75); c.fill(); }), kupM = new THREE.MeshStandardMaterial({ map: yuz, roughness: .5 });
  const kup = [0, 1].map(() => { const g = new THREE.Group(); nesne.add(g); ekle(new THREE.BoxGeometry(.46, .46, .46), kupM, 0, 0, 0, g); for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) ekle(pahliKutu(.17, .17, .17, .025), gri, a * .175, b * .175, c * .175, g); return g; });
  const model = { nesne, yaricap: 1.14, durus: [0.16, -0.85, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#8b949c 0%,#4a525a 48%,#181c20 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#4a5566 0%,#232b38 48%,#0a0d13 100%)' };
  const MAVI = new THREE.Color('#4aa8ff'), TUR = new THREE.Color('#ff9a3a'); let yol = 0, eski = 0;
  const a = acKapa({
    azHareket, hiz: 3, surekli: true,
    uygula(p, z, sn, acik) {
      oz.color.lerpColors(MAVI, TUR, p * (.5 + .5 * Math.sin(z * 2.2))); uc.scale.setScalar(1 + .06 * Math.sin(z * 5));
      sil.position.set(-.62 * p, -.05 * p, .2 * p); sil.scale.setScalar(1 - .3 * p); sil.rotation.y = 1.1 * p; model.yaricap = 1.14 + .66 * p;
      gm.forEach((m, i) => { m.uniforms.guc.value = Math.min(1, p * 1.4); m.uniforms.zaman.value = z * (i ? -1 : 1); g2[i].visible = p > .02; g2[i].scale.setScalar(Math.max(.01, p)); hl[i][0].ayarla(p * .45); hl[i][1].intensity = 2.2 * p; });
      // Küp geçide girerken küçülür, öbüründen büyüyerek çıkar
      yol += sn * p * .85; const f = azHareket ? .5 : yol % 1; if (acik && sn && f < eski) ses.cal('portal', { guc: .22, hiz: 1.6 }); eski = f;
      kup.forEach((g, i) => { const t = i ? f - 1 : f; g.visible = !i && p > .4; if (!g.visible) return; const u = t * t * .55 + t * .45, k = Math.min(1, t * 9, (1 - t) * 9); g.position.set(X, Yk - .06 - u * (2 * Yk - .12), 0); g.scale.set(.3 + .7 * k, Math.max(.02, k), .3 + .7 * k); g.rotation.set(0, yol * 1.7, 0); });
    },
  });
  let ug = null;
  model.eylem = { ac: 'Geçit aç', kapat: 'Geçitleri kapat', not: 'Hızlı giren, hızlı çıkar. Pasta ise bir yalan.', degistir: a.degistir };
  model.sesVer = d => { ug?.dur(.3); ug = null; ses.cal('lazer', { guc: .5, hiz: d ? .8 : .6 }); if (d) { ses.onYukle('portal'); ses.cal('lazer', { guc: .5, hiz: 1, gecikme: .28 }); ug = ses.ugultu({ teller: [['sine', 110, .4], ['sine', 165, .3], ['triangle', 55, .3]], suz: 500, titre: [1.6, .3] }); ug.guc(.24, .6); } };
  model.guncelle = a.guncelle;
  return model;
}
