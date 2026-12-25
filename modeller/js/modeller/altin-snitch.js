import * as THREE from 'three';
import { torna, kivilcimlar } from '../parca.js';

const TUY = 11, BOYUNA = 18, ENINE = 4; // kanat başına tüy, tüy ağının sıklığı

// Topun işlemesi: kabartma ve oyuk koyuluğu aynı çizimden çıkar. Kutuplar kanat dipleridir.
function isleme() {
  const en = 2048, boy = 1024;
  const cizim = (zemin, renk, kalin) => {
    const t = document.createElement('canvas');
    t.width = en; t.height = boy;
    const c = t.getContext('2d');
    c.fillStyle = zemin; c.fillRect(0, 0, en, boy);
    c.strokeStyle = renk; c.lineCap = 'round';
    const cizgi = (w, f) => { c.lineWidth = w * kalin; c.beginPath(); f(); c.stroke(); };
    for (const [y, w] of [[205, 9], [232, 4], [792, 4], [819, 9], [512, 10]]) cizgi(w, () => { c.moveTo(0, y); c.lineTo(en, y); });
    const n = 6, a = en / n;
    for (let i = -1; i <= n; i++) for (const yon of [1, -1]) {
      c.save();
      c.translate(i * a + (yon < 0 ? a / 2 : 0), 512); c.scale(1, yon);
      // Kuşaktan çıkıp kıvrılan dal ve içindeki sarmal
      cizgi(8, () => { c.moveTo(0, 0); c.bezierCurveTo(40, 120, 210, 90, 250, 270); });
      cizgi(6, () => { c.moveTo(60, 92); c.bezierCurveTo(10, 150, 20, 235, 95, 240); c.bezierCurveTo(160, 240, 165, 160, 112, 158); c.bezierCurveTo(75, 160, 80, 205, 108, 202); });
      cizgi(5, () => { c.moveTo(205, 150); c.bezierCurveTo(270, 130, 320, 170, 300, 215); c.bezierCurveTo(285, 245, 250, 225, 268, 200); });
      cizgi(4, () => { c.moveTo(150, 60); c.bezierCurveTo(200, 30, 270, 30, 330, 70); });
      c.restore();
    }
    // Kutup çevresinde ışınlar
    for (let i = 0; i < 24; i++) for (const [y0, y1] of [[110, 180], [844, 914]]) cizgi(5, () => { c.moveTo((i + .5) * en / 24, y0); c.lineTo((i + .5) * en / 24, y1); });
    const d = new THREE.CanvasTexture(t);
    d.wrapS = THREE.RepeatWrapping; d.anisotropy = 8;
    return d;
  };
  const renk = cizim('#ffffff', '#6b4210', 1), kabart = cizim('#ffffff', '#000000', 1.5);
  renk.colorSpace = THREE.SRGBColorSpace;
  return { renk, kabart };
}

function kanatYap(yon, malzeme) {
  const sat = BOYUNA + 1, sut = ENINE + 1, sayi = TUY * sat * sut, yuz = [];
  const g = new THREE.BufferGeometry(), yer = new Float32Array(sayi * 3), renk = new Float32Array(sayi * 3);
  for (let k = 0; k < TUY; k++) for (let i = 0; i < sat; i++) for (let j = 0; j < sut; j++) {
    const v = (k * sat + i) * sut + j, damar = j === ENINE / 2 ? 1.15 : 0.86, c = damar * (0.82 + 0.18 * i / BOYUNA);
    renk.set([c, c, c], v * 3);
    if (i < BOYUNA && j < ENINE) yuz.push(v, v + 1, v + sut, v + 1, v + sut + 1, v + sut);
  }
  g.setAttribute('position', new THREE.BufferAttribute(yer, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  g.setIndex(yuz);
  const ag = new THREE.Mesh(g, malzeme);
  ag.frustumCulled = false;

  // Açık hâl havaya uzanan yelpaze, kapalı hâl topun yüzeyine sarılı tüyler; arası karıştırılır
  ag.bicim = (acilim, cirp) => {
    let v = 0;
    for (let k = 0; k < TUY; k++) {
      const f = k / (TUY - 1), gec = THREE.MathUtils.smoothstep(acilim, f * 0.35, 0.65 + f * 0.35);
      const aci = 0.72 - 1.0 * f, boy = 1.95 - 1.05 * f ** 1.2, en = 0.105 - 0.02 * f;
      const kokX = 1.0 + 0.3 * (1 - f) * (1 - f), kokY = 0.24 * (1 - f) - 0.05;
      const sarim = 0.75 + (f - 0.5) * 0.95;
      for (let i = 0; i <= BOYUNA; i++) {
        const s = i / BOYUNA, dolgun = Math.min(1, s * 7) * Math.sqrt(Math.max(0, 1 - s ** 3.2));
        // Açık
        const a = aci - 0.42 * s * s, ox = kokX + Math.cos(a) * boy * s, oy = kokY + Math.sin(a) * boy * s;
        const vur = cirp * (0.35 + 0.65 * s) * (ox - 0.95);
        // Kapalı: kanat dibinden arkaya doğru büyük çember boyunca
        const w = 0.12 + s * (1.75 - 0.55 * f), r = 1.03 + 0.007 * (TUY - k);
        const sw = Math.sin(w), cw = Math.cos(w);
        for (let j = 0; j <= ENINE; j++, v++) {
          const t = (j / ENINE - 0.5) * 2, gen = t * en * dolgun, sirt = (1 - Math.abs(t)) * 0.022;
          const x1 = ox - Math.sin(a) * gen, y1 = oy + Math.cos(a) * gen + 0, z1 = sirt - f * 0.03 - 0.22 * s * s - 0.05;
          const ac = sarim + gen / Math.max(sw, 0.35);
          const x0 = r * cw, y0 = r * sw * Math.sin(ac), z0 = -r * sw * Math.cos(ac);
          yer[v * 3] = yon * (x0 + (x1 - x0) * gec);
          yer[v * 3 + 1] = y0 + (y1 + vur * 0.55 - y0) * gec;
          yer[v * 3 + 2] = z0 + (z1 + vur * 0.45 - z0) * gec;
        }
      }
    }
    g.attributes.position.needsUpdate = true;
    g.computeVertexNormals();
  };
  return ag;
}

// Top ve kanatlar; kanat(açıklık 0-1, çırpma) her karede çağrılır
export function snitchYap() {
  const ic = new THREE.Group();
  const { renk, kabart } = isleme();
  const altin = new THREE.MeshStandardMaterial({ color: '#ffc558', metalness: 1, roughness: 0.17, map: renk, bumpMap: kabart, bumpScale: 2.2 });
  const duz = new THREE.MeshStandardMaterial({ color: '#f0b040', metalness: 1, roughness: 0.2 });
  const tuy = new THREE.MeshStandardMaterial({ color: '#ffefc4', metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide, vertexColors: true });
  ic.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64).rotateZ(Math.PI / 2), altin));
  for (const yon of [1, -1]) {
    const yuva = new THREE.Mesh(torna([[.24, .955], [.235, .99], [.2, 1.012], [.15, 1.01], [.13, .98], [0, .97]], 40), duz);
    yuva.rotation.z = -yon * Math.PI / 2;
    ic.add(yuva);
  }
  const kanatlar = [kanatYap(1, tuy), kanatYap(-1, tuy)];
  ic.add(...kanatlar);
  return { ic, kanat: (p, cirp) => { for (const k of kanatlar) k.bicim(p, cirp); } };
}

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), { ic, kanat } = snitchYap();
  nesne.add(ic);
  const sahne = kivilcimlar({ sayi: 60, renk: '#ffe08a', genis: 7, boy: 8, tane: 1.5 });

  let acik = false, p = 0, viz = null;
  const model = {
    nesne, sahne,
    yaricap: 1.24,
    durus: [0.22, -0.5, 0.12],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#3f7196 0%,#234766 48%,#12273b 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 40%,#5fa3cf 0%,#2d6c9c 46%,#143c60 100%)',
    eylem: {
      ac: 'Uçur', kapat: 'Yakala', not: 'Yakalayan arayıcı takımına 150 puan kazandırır ve maç biter.',
      degistir(d) { acik = d; if (azHareket) { p = +d; uygula(0); } },
    },
    sesVer(d) {
      if (d) {
        ses.cal('parilti', { guc: 0.45 }); ses.cal('kanat', { guc: 0.8, hiz: 1.5 });
        viz = ses.vizilti(); viz.hiz(0.5, 0.001); viz.hiz(1, 0.35); viz.guc(0.32, 0.3);
      } else { ses.cal('metal', { guc: 0.4, hiz: 1.5, gecikme: 0.45 }); viz?.hiz(0.5, 0.2); viz?.dur(0.15); viz = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      const once = p;
      p = acik ? Math.min(1, p + sn / 0.9) : Math.max(0, p - sn / 0.7);
      sahne.ayarla(gecen, p * 0.8);
      if (!p && !once) return false;
      viz?.hiz(1 + 0.16 * Math.sin(gecen * 2.3) + 0.08 * Math.sin(gecen * 4.3)); // süzülürken tizleşip pesleşir
      uygula(gecen);
      return true;
    },
  };
  function uygula(z) {
    const cirp = azHareket ? 0.1 : p * (0.12 + 0.62 * Math.sin(z * 34));
    kanat(p, cirp);
    // Yerinde duramaz: küçük, düzensiz süzülmeler
    const g = azHareket ? 0 : p;
    ic.position.set(0.16 * Math.sin(z * 1.7) + 0.07 * Math.sin(z * 4.3), 0.2 * Math.sin(z * 2.3) - 0.03 * Math.sin(z * 34), 0.15 * Math.sin(z * 1.1)).multiplyScalar(g);
    ic.rotation.set(0.12 * Math.sin(z * 1.9) * g, 0, 0.14 * Math.sin(z * 1.4) * g);
    model.yaricap = 1.24 + 1.16 * p * p * (3 - 2 * p);
  }
  uygula(0);
  return model;
}
