import * as THREE from 'three';
import { torna, pahliKutu, purus } from '../parca.js';
import { Simsek, kir } from '../simsek.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Yan yüzdeki oyma: üçlü düğüm (triquetra) ve çerçeve. Kırmızı: çizgi, yeşil: çevresindeki parıltı.
function oyma() {
  const t = document.createElement('canvas');
  t.width = 1024; t.height = 512;
  const c = t.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, 1024, 512);
  const ciz = kay => {
    c.save(); c.translate(512 + kay, 262);
    const R = 150, m = [0, 1, 2].map(i => { const a = Math.PI / 2 + i * Math.PI * 2 / 3; return [Math.cos(a) * R / Math.sqrt(3), Math.sin(a) * R / Math.sqrt(3)]; });
    c.lineWidth = 17; c.lineJoin = 'round';
    for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) {
      const [a, b] = [m[i], m[j]], y = Math.atan2(b[1] - a[1], b[0] - a[0]);
      c.beginPath(); c.arc(a[0], a[1], R, y - Math.PI / 3, y + Math.PI / 3); c.arc(b[0], b[1], R, y + Math.PI * 2 / 3, y + Math.PI * 4 / 3); c.closePath(); c.stroke();
    }
    c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke();
    // Yanlarda "Thor" adı, Viking çağındaki yazılışıyla: þ-u-r
    c.lineWidth = 11; c.lineCap = 'round';
    const run = { th: [[0, 0, 0, 100], [0, 24, 34, 50], [34, 50, 0, 76]], u: [[0, 0, 0, 100], [0, 0, 36, 30], [36, 30, 36, 100]], r: [[0, 0, 0, 100], [0, 0, 34, 24], [34, 24, 4, 50], [4, 50, 36, 100]] };
    for (const bas of [-400, 236]) ['th', 'u', 'r'].forEach((h, i) => run[h].forEach(([x, y, z, w]) => {
      const X = bas + i * 64; c.beginPath(); c.moveTo(X + x, y - 50); c.lineTo(X + z, w - 50); c.stroke();
    }));
    c.lineWidth = 7; c.strokeRect(-455, -205, 910, 410);
    c.restore();
  };
  c.globalCompositeOperation = 'lighter';
  c.shadowOffsetX = 3000;
  for (const [b, r] of [[14, '#0a0'], [46, '#0c0']]) { c.shadowBlur = b; c.shadowColor = r; c.strokeStyle = '#fff'; ciz(-3000); }
  c.shadowColor = 'transparent'; c.strokeStyle = '#f00'; ciz(0);
  const d = new THREE.CanvasTexture(t);
  d.anisotropy = 8;
  return d;
}

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.position.y = 0.72;
  nesne.add(ic);
  const ekle = (g, m, y = 0) => { const o = new THREE.Mesh(g, m); o.position.y = y; ic.add(o); return o; };

  const dovme = purus(256, 14, 3), deriDoku = purus(128, 16, 3);
  dovme.repeat.set(1.1, 1.1); deriDoku.repeat.set(60, 2);
  const celik = new THREE.MeshStandardMaterial({ color: '#83888f', metalness: 1, roughness: 0.36, bumpMap: dovme, bumpScale: 0.22 });
  const parlak = new THREE.MeshStandardMaterial({ color: '#c3c5c8', metalness: 1, roughness: 0.28 });
  const deri = new THREE.MeshStandardMaterial({ color: '#6b3d22', metalness: 0, roughness: 0.62, bumpMap: deriDoku, bumpScale: 1.5 });

  // Baş: kenarları ve uçları geniş pahlı blok
  const s = new THREE.Shape(), h = 0.32, p = 0.1;
  s.moveTo(-h + p, -h); s.lineTo(h - p, -h); s.lineTo(h, -h + p); s.lineTo(h, h - p); s.lineTo(h - p, h); s.lineTo(-h + p, h); s.lineTo(-h, h - p); s.lineTo(-h, -h + p); s.closePath();
  ekle(new THREE.ExtrudeGeometry(s, { depth: 1.44, bevelSize: 0.2, bevelThickness: 0.24, bevelSegments: 1 }).translate(0, 0, -0.72).rotateY(Math.PI / 2), celik);
  const u = { doku: { value: oyma() }, isi: { value: 0 } };
  const oymaMalzeme = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D doku;uniform float isi;varying vec2 v;
      void main(){vec2 y=texture2D(doku,v).rg;
      vec3 c=vec3(.05,.055,.065)*y.r*(1.-isi)+(vec3(.8,.93,1.)*y.r+vec3(.2,.48,1.)*y.g*.8)*isi;
      gl_FragColor=vec4(c,max(y.r*.88,y.g*.3*isi));}`,
  });
  for (const a of [0, Math.PI]) {
    const o = ekle(new THREE.PlaneGeometry(1.38, 0.69), oymaMalzeme);
    o.rotation.y = a; o.position.z = Math.cos(a) * 0.523;
  }

  // Sap: metal bilezikler arasında sarma deri, altta topuz ve askı
  ekle(torna([[.16, -.78], [.2, -.76], [.2, -.6], [.27, -.54], [.27, -.5]]), parlak);
  ekle(pahliKutu(.5, .06, .5, .015), parlak, .53);
  ekle(torna([[.1, -2.25], [.1, -.7]]), deri);
  const tur = 17, sarma = Array.from({ length: tur * 20 + 1 }, (_, i) => { const a = i / 20 * Math.PI * 2; return V(Math.sin(a) * .098, -2.24 + 1.48 * i / (tur * 20), Math.cos(a) * .098); });
  ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sarma), tur * 26, .05, 8), deri);
  ekle(torna([[0, -2.5], [.1, -2.5], [.17, -2.44], [.185, -2.38], [.185, -2.32], [.16, -2.27], [.16, -2.2], [.14, -2.19]]), parlak);
  const aski = new THREE.CatmullRomCurve3([V(0, -2.42, .0), V(.13, -2.62, .03), V(.17, -2.86, .02), V(.02, -3.0, 0), V(-.13, -2.85, -.02), V(-.1, -2.62, -.02)], true);
  ekle(new THREE.TubeGeometry(aski, 80, .026, 8, true), deri);
  ic.children.at(-1).scale.z = 1.6;

  const sahne = new THREE.Group(), gok = new Simsek(900), ark = new Simsek(300);
  const isik = new THREE.PointLight('#9cc4ff', 0, 0, 1.2);
  sahne.add(gok, ark, isik);
  gok.guc = ark.guc = 0;

  let acik = false, elektrik = null, vurus = 0, bekle = 0, arkBekle = 0;
  const yuzey = () => { // çekiç başının yüzeyinde rastgele nokta
    const n = V((Math.random() - .5) * 1.8, (Math.random() - .5) * 1.1, (Math.random() - .5) * 1.1), e = Math.random() < .5 ? 'y' : 'z';
    n[e] = Math.sign(n[e]) * .56;
    return n;
  };
  const dunyaya = n => ic.localToWorld(n);
  function cak() {
    gok.temizle();
    const hedef = dunyaya(V((Math.random() - .5) * .8, .54, 0)), bas = V(hedef.x + (Math.random() - .5) * 2.4, 5.2, hedef.z);
    const ana = kir(bas, hedef, 1.5, 6);
    gok.cizgi(ana, .26);
    for (let i = 0; i < 4; i++) {
      const o = ana[8 + (Math.random() * 40 | 0)];
      gok.cizgi(kir(o.clone(), V(o.x + (Math.random() - .5) * 2.6, o.y - .5 - Math.random() * 1.3, o.z), .5, 4), .12);
    }
    isik.position.set(hedef.x, hedef.y + .8, hedef.z + 1.2);
    vurus = 1.9; // 1'in üstü: sönmeden önce kısa bir an tam parlak kalır
    ses.cal('gok-gurultusu', { guc: 0.65 + Math.random() * 0.35, hiz: 0.85 + Math.random() * 0.35 });
    bekle = 0.9 + Math.random() * 1.5; // saniyede en çok bir çakma: göz yormasın
  }
  return {
    nesne, sahne,
    yaricap: 1.98,
    durus: [0.28, -0.55, -0.42],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#77807f 0%,#454d50 48%,#1f2527 100%)',
    zemin2: 'radial-gradient(100% 65% at 50% 32%,#40588c 0%,#1d2949 48%,#090d1a 100%)',
    eylem: {
      ac: 'Şimşek çağır', kapat: 'Fırtınayı dindir', not: 'Onu yalnızca layık olan kaldırabilir.',
      degistir(d) { acik = d; bekle = 0.35; if (azHareket) u.isi.value = +d; },
    },
    sesVer(d) {
      if (d) { ses.onYukle('gok-gurultusu'); elektrik = ses.dongu('elektrik', 0.8); elektrik.guc(0.13, 0.4); if (azHareket) ses.cal('gok-gurultusu'); } else { elektrik?.dur(0.3); elektrik = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      const once = u.isi.value;
      u.isi.value = THREE.MathUtils.damp(once, +acik, 3.5, sn);
      if (!acik && u.isi.value < 0.004) u.isi.value = 0;
      if (!acik && !once && vurus < 0.01) return false;
      bekle -= sn; arkBekle -= sn;
      if (acik && bekle < 0) cak();
      vurus *= Math.exp(-5.5 * sn);
      gok.guc = Math.min(1, vurus);
      if (arkBekle < 0) {
        arkBekle = 0.09;
        ark.temizle();
        for (let i = 0; i < 5; i++) {
          const a = yuzey(), b = a.clone().add(V((Math.random() - .5) * 1.1, (Math.random() - .5) * .5, (Math.random() - .5) * .5));
          ark.cizgi(kir(a, b, .28, 4).map(dunyaya), .075);
        }
      }
      ark.guc = u.isi.value * (0.45 + 0.55 * Math.min(1, vurus));
      isik.intensity = u.isi.value * (3 + 1 * Math.sin(gecen * 9)) + 22 * Math.min(1, vurus);
      return true;
    },
  };
}
