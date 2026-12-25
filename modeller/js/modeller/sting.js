import * as THREE from 'three';
import { torna, boyHalesi } from '../parca.js';
import { KUTU, YOL } from './sting-yazisi.js';

const BOY = 2.95; // namlu boyu; y=0 siperin üstü
// Yaprak biçimli elf namlusu: dibi dar, ortadan sonra genişler, uca sivrilir
const genislik = s => {
  const govde = 0.135 + 0.075 * Math.sin(Math.PI * Math.min(1, s / 1.16)) ** 2, uc = Math.min(1, (1 - s) / 0.42);
  return govde * Math.sqrt(1 - (1 - uc) ** 2.1);
};

function namlu() {
  const n = 90, yer = [], uv = [], nor = [];
  const nokta = (s, yan, on) => {
    const w = genislik(s), y = s * BOY, k = (0.06 * (1 - 0.55 * s)) * Math.min(1, w / 0.1);
    return yan === 0 ? [0, y, on * k] : [yan * w, y, 0];
  };
  const egim = (s, yan, on) => { // yüzey boyunca pürüzsüz, sırtta keskin
    const w = Math.max(genislik(s), 0.004), k = 0.06 * (1 - 0.55 * s) * Math.min(1, w / 0.1), u = Math.hypot(k, w);
    return [yan * k / u, 0, on * w / u];
  };
  let yon = [1, 1];
  const ucgen = (...p) => p.forEach(([q, u, s]) => { yer.push(...q); uv.push(u, s); nor.push(...egim(s, ...yon)); });
  for (let i = 0; i < n; i++) for (const on of [1, -1]) for (const yan of [1, -1]) {
    yon = [yan, on];
    const a = i / n, b = (i + 1) / n, t = on * yan > 0; // iki yüz, sırtın iki yanı
    const A = [nokta(a, 0, on), .5, a], B = [nokta(a, yan, on), .5 + .5 * yan * on, a], C = [nokta(b, yan, on), .5 + .5 * yan * on, b], E = [nokta(b, 0, on), .5, b];
    t ? (ucgen(A, B, C), ucgen(A, C, E)) : (ucgen(A, C, B), ucgen(A, E, C));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(yer, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}

// Namlu oyması. Kırmızı: yazı ve sarmaşık, yeşil: parıltısı. Doku namlu boyunca uzanır.
function oyma() {
  const t = document.createElement('canvas');
  t.width = 256; t.height = 2048;
  const c = t.getContext('2d'), yol = new Path2D(YOL);
  c.fillStyle = '#000'; c.fillRect(0, 0, 256, 2048);
  c.globalCompositeOperation = 'lighter';
  // Namlu 2.95 boyunda ama ~0.42 eninde: dokudaki yatay ölçek ona göre gerilir
  const ger = (2048 / BOY) / 256 * 0.4, uzun = 1330, k = uzun / KUTU.en;
  const ciz = kay => {
    c.setTransform(1 / ger, 0, 0, 1, 128 + kay, 0);
    c.save(); c.translate(0, 1570); c.rotate(-Math.PI / 2); // yazı kabzadan uca okunur
    c.scale(k, k); c.translate(-KUTU.x, -KUTU.y - KUTU.boy / 2); c.lineWidth = 170; c.lineJoin = 'round'; c.fill(yol); c.stroke(yol); c.restore();
    // Dipteki sarmaşık
    c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 2030);
    for (let i = 0; i < 5; i++) { const y = 2030 - i * 90, s = i % 2 ? 1 : -1; c.bezierCurveTo(s * 42, y - 25, s * 42, y - 65, 0, y - 90); }
    c.stroke();
    for (let i = 0; i < 5; i++) { const y = 1985 - i * 90, s = i % 2 ? -1 : 1; c.beginPath(); c.moveTo(-s * 4, y + 8); c.quadraticCurveTo(s * 32, y + 14, s * 36, y - 26); c.quadraticCurveTo(s * 4, y - 22, -s * 4, y + 8); c.fill(); }
  };
  c.shadowOffsetX = 3000;
  for (const [b, r] of [[16, '#0b0'], [40, '#0a0']]) { c.shadowBlur = b; c.shadowColor = r; c.strokeStyle = c.fillStyle = '#fff'; ciz(-3000); }
  c.shadowColor = 'transparent'; c.strokeStyle = c.fillStyle = '#f00'; ciz(0);
  const d = new THREE.CanvasTexture(t);
  d.anisotropy = 8;
  return d;
}

// Kabza: koyu ahşap üzerine gümüş sarmaşık kakma
function kakma() {
  const ciz = (zemin, cizgi) => {
    const t = document.createElement('canvas');
    t.width = 512; t.height = 512;
    const c = t.getContext('2d');
    c.fillStyle = zemin; c.fillRect(0, 0, 512, 512);
    if (zemin !== '#000') for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(${i % 2 ? '20,8,2' : '140,84,44'},.22)`; c.lineWidth = 1 + i % 3; const x = i * 4.3; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 9, 170, x - 9, 340, x, 512); c.stroke(); }
    c.strokeStyle = c.fillStyle = cizgi; c.lineWidth = 9; c.lineCap = 'round';
    for (const x of [0, 256, 512]) {
      c.beginPath(); c.moveTo(x, 0);
      for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1; c.bezierCurveTo(x + s * 80, i * 128 + 35, x + s * 80, i * 128 + 93, x, i * 128 + 128); }
      c.stroke();
      for (let i = 0; i < 4; i++) { const s = i % 2 ? -1 : 1, y = i * 128 + 64; c.beginPath(); c.moveTo(x - s * 40, y + 20); c.quadraticCurveTo(x + s * 34, y + 34, x + s * 58, y - 26); c.quadraticCurveTo(x - s * 10, y - 26, x - s * 40, y + 20); c.fill(); }
    }
    const d = new THREE.CanvasTexture(t);
    d.wrapS = d.wrapT = THREE.RepeatWrapping; d.anisotropy = 4;
    return d;
  };
  const renk = ciz('#4d2a16', '#dfe2e6'), metal = ciz('#000', '#fff');
  renk.colorSpace = THREE.SRGBColorSpace;
  return { renk, metal };
}

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.position.y = -0.94;
  nesne.add(ic);
  const ekle = (g, m) => { const o = new THREE.Mesh(g, m); ic.add(o); return o; };

  const u = { isi: { value: 0 } };
  const celik = new THREE.MeshStandardMaterial({ color: '#d3d8de', metalness: 1, roughness: 0.19, emissive: '#fff', emissiveMap: oyma() });
  celik.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = 'uniform float isi;\n' + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= 1. - .72 * texture2D(emissiveMap, vEmissiveMapUv).r;')
      .replace('#include <emissivemap_fragment>', `
        vec2 oy = texture2D(emissiveMap, vEmissiveMapUv).rg;
        float kenar = pow(abs(vEmissiveMapUv.x * 2. - 1.), 2.5);
        totalEmissiveRadiance = (vec3(.02, .15, .55) * (.45 + 1.9 * kenar) + vec3(.9, 1.9, 3.2) * oy.r + vec3(.02, .16, .5) * oy.g) * isi;`);
  };
  ekle(namlu(), celik);

  // Siper: uçları namluya doğru kıvrılan hilal
  const gumus = new THREE.MeshStandardMaterial({ color: '#c9ccd1', metalness: 1, roughness: 0.23 });
  const s = new THREE.Shape();
  s.moveTo(0, -.075);
  s.bezierCurveTo(.2, -.075, .38, -.03, .5, .16); s.bezierCurveTo(.4, .1, .3, .085, .2, .08); s.bezierCurveTo(.15, .08, .12, .1, .1, .15);
  s.lineTo(-.1, .15); s.bezierCurveTo(-.12, .1, -.15, .08, -.2, .08); s.bezierCurveTo(-.3, .085, -.4, .1, -.5, .16); s.bezierCurveTo(-.38, -.03, -.2, -.075, 0, -.075);
  ekle(new THREE.ExtrudeGeometry(s, { depth: .07, bevelSize: .022, bevelThickness: .035, bevelSegments: 4, curveSegments: 20 }).translate(0, -.03, -.035), gumus);

  // Kabza ve topuz, önden arkaya yassı
  const { renk, metal } = kakma(), kabza = new THREE.Group();
  renk.repeat.set(1, 1.4); metal.repeat.set(1, 1.4);
  kabza.scale.z = 0.74;
  ic.add(kabza);
  const kap = (g, m) => kabza.add(new THREE.Mesh(g, m));
  const profil = Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [0.088 + 0.034 * Math.sin(Math.PI * t) + 0.012 * (1 - t), -.93 + .81 * t]; });
  const govde = new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(r, y)), 48);
  kap(govde, new THREE.MeshStandardMaterial({ color: '#fff', map: renk, metalnessMap: metal, metalness: 1, roughness: 0.36 }));
  kap(torna([[.09, -.15], [.118, -.14], [.122, -.11], [.105, -.085], [.09, -.08]]), gumus);
  kap(torna([[0, -1.13], [.05, -1.125], [.1, -1.1], [.135, -1.055], [.145, -1.01], [.13, -.965], [.105, -.94], [.112, -.92], [.1, -.9], [.085, -.9]]), gumus);

  const hale = boyHalesi({ bas: 0.18, kalin: 0.1, ic: 0.5, dis: 0.7, arkada: true });
  hale.material.uniforms.boy.value = BOY - 0.34;
  hale.material.uniforms.renk.value.setRGB(0.2, 0.52, 1);
  ic.add(hale);
  const isik = new THREE.PointLight('#5aa2ff', 0, 0, 1.6);
  isik.position.set(0, .5, .6);
  ic.add(isik);

  const gumusi = celik.color.clone(), mavi = new THREE.Color('#3d5c94');
  let acik = false, tini = null;
  function uygula(nabiz = 1) {
    const i = u.isi.value;
    hale.visible = i > 0;
    hale.material.uniforms.guc.value = i * nabiz;
    isik.intensity = 0.7 * i * nabiz;
    celik.color.lerpColors(gumusi, mavi, i);
  }
  uygula();
  return {
    nesne,
    yaricap: 1.86,
    durus: [0.25, -0.4, -0.6],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#8d7f58 0%,#4d4733 48%,#1e1c15 100%)',
    zemin2: 'radial-gradient(90% 65% at 50% 45%,#2b5a80 0%,#12283b 48%,#050c14 100%)',
    eylem: {
      ac: 'Orklar yaklaşıyor', kapat: 'Tehlike geçti', not: 'Üzerindeki elfçe yazı onu “örümceklerin belası” diye tanıtır.',
      degistir(d) { acik = d; if (azHareket) { u.isi.value = +d; uygula(); } },
    },
    sesVer(d) {
      if (d) {
        ses.cal('kilic-cek', { guc: 0.8 }); ses.cal('parilti', { guc: 0.5, hiz: 0.75, gecikme: 0.2 });
        tini = ses.ugultu({ teller: [['sine', 392, .3], ['sine', 394.2, .3], ['sine', 588, .16], ['sine', 1177, .05]], suz: 2400, titre: [0.7, .35] });
        tini.guc(0.09, 0.8);
      } else { ses.cal('metal', { guc: 0.35, hiz: 1.2 }); tini?.dur(0.35); tini = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      const once = u.isi.value;
      u.isi.value = THREE.MathUtils.damp(once, +acik, acik ? 2.8 : 2, sn);
      if (!acik && u.isi.value < 0.004) u.isi.value = 0;
      if (!acik && !once) return false;
      uygula(0.92 + 0.08 * Math.sin(gecen * 2.4));
      return true;
    },
  };
}
