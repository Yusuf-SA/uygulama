import * as THREE from 'three';
import { cizimDoku, purus, KALEM, kalemYukle } from '../parca.js';

await kalemYukle();
const EN = 1.3, BOY = 1.8, SAYFA = 0.24, KAPAK = 0.045;

// Altı parmaklı el; aynı çizim hem altın rengi hem kabartma için kullanılır
function el(c, en, boy) {
  const o = en / 1000 * 1.32;
  c.save();
  c.translate(en / 2, boy * 0.56); c.scale(o, o);
  c.lineCap = c.lineJoin = 'round';
  const parmak = (x, y, a, uz, k) => { c.lineWidth = k; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * uz, y - Math.cos(a) * uz); c.stroke(); };
  c.beginPath(); c.roundRect(-150, -130, 300, 330, 110); c.fill();
  parmak(-112, -60, -.36, 235, 66); parmak(-58, -90, -.15, 290, 70); parmak(0, -95, 0, 310, 70); parmak(58, -90, .15, 290, 70); parmak(112, -60, .36, 235, 66);
  parmak(105, 105, 1.0, 190, 76); // baş parmak
  c.restore();
}
// Kapalı üçgen gözlü yaratık, ağaçlar, simgeler: sayfa süsleri
function goz(c, x, y, r) {
  c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r, y + r * .75); c.lineTo(x - r, y + r * .75); c.closePath(); c.stroke();
  c.beginPath(); c.ellipse(x, y + r * .15, r * .36, r * .22, 0, 0, 7); c.stroke();
  c.beginPath(); c.ellipse(x, y + r * .15, r * .06, r * .19, 0, 0, 7); c.fill();
}
function cam(c, x, y, b) {
  for (let i = 0; i < 3; i++) { const g = b * (.24 + i * .1), Y = y - b + i * b * .28; c.beginPath(); c.moveTo(x, Y); c.lineTo(x + g, Y + b * .36); c.lineTo(x - g, Y + b * .36); c.closePath(); c.stroke(); }
  c.beginPath(); c.moveTo(x, y - b * .06); c.lineTo(x, y + b * .12); c.stroke();
}
const kagit = (c, w, h) => {
  c.fillStyle = '#dcc695'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { // yaşlılık lekeleri, kenarda yoğun
    const x = Math.random() * w, y = Math.random() * h, r = 20 + Math.random() * 90, g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(140,95,40,${.03 + .1 * Math.abs(x / w - .5)})`); g.addColorStop(1, 'rgba(140,95,40,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  c.fillStyle = c.strokeStyle = '#3d2716'; c.lineWidth = 5; c.lineJoin = 'round'; c.textAlign = 'center';
};
const solSayfa = (c, w, h) => {
  kagit(c, w, h);
  c.font = `74px ${KALEM}`; c.fillText('Esrarengiz Kasaba', w / 2, 130);
  c.lineWidth = 4; c.beginPath(); c.moveTo(90, 160); c.lineTo(w - 90, 152); c.stroke(); c.lineWidth = 5;
  [[150, 480, 210], [270, 520, 250], [420, 470, 190], [560, 530, 270], [650, 490, 200]].forEach(a => cam(c, ...a));
  c.beginPath(); c.moveTo(70, 548); c.quadraticCurveTo(w / 2, 590, w - 60, 545); c.stroke();
  c.font = `50px ${KALEM}`;
  ['Ormanda tuhaf bir şeyler', 'dolaşıyor. Altı yıldır', 'izlerini sürüyorum.', 'Ama artık beni de', 'izliyorlar...'].forEach((s, i) => c.fillText(s, w / 2, 680 + i * 66));
};
const sagSayfa = (c, w, h) => {
  kagit(c, w, h);
  c.font = `118px ${KALEM}`; c.fillText('KİMSEYE', w / 2, 210); c.fillText('GÜVENME!', w / 2, 330);
  c.lineWidth = 9; c.beginPath(); c.moveTo(110, 370); c.quadraticCurveTo(w / 2, 350, w - 100, 376); c.stroke(); c.lineWidth = 5;
  c.save(); c.translate(-w * .02, h * .1); c.scale(.8, .8); c.translate(w * .125, h * .16); c.globalAlpha = .82; el(c, w, h * .98); c.restore();
  c.fillStyle = '#dcc695'; c.font = `150px ${KALEM}`; c.fillText('?', w / 2, h * .7);
};
// Yalnız kara ışıkta görünen yazılar
const gizli = sag => (c, w, h) => {
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 9; c.lineJoin = 'round'; c.textAlign = 'center';
  c.shadowColor = '#fff'; c.shadowBlur = 22;
  if (sag) {
    c.beginPath(); c.arc(w / 2, h * .6, 330, 0, 7); c.stroke(); c.beginPath(); c.arc(w / 2, h * .6, 272, 0, 7); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.save(); c.translate(w / 2 + Math.cos(a) * 301, h * .6 + Math.sin(a) * 301); c.rotate(a + 1.57); c.font = `46px ${KALEM}`; c.fillText('△☽✶○⌖Ψ'[i % 6], 0, 16); c.restore(); }
    goz(c, w / 2, h * .6, 190);
    c.font = `58px ${KALEM}`; c.fillText('Uyuyan göz görür', w / 2, h * .955);
  } else {
    c.font = `84px ${KALEM}`; c.save(); c.translate(w / 2, h * .36); c.rotate(-.16); c.fillText('O GELİYOR', 0, 0); c.restore();
    goz(c, w * .5, h * .19, 74);
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(70 + i * 118, h - 90); c.lineTo(110 + i * 118, h - 50); c.lineTo(70 + i * 118, h - 50); c.closePath(); c[i % 2 ? 'fill' : 'stroke'](); }
  }
};

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), kitap = new THREE.Group();
  nesne.add(kitap);
  const W = 700, H = 970;
  const deriPuruz = purus(256, 14, 4); deriPuruz.repeat.set(3, 3);
  const deri = new THREE.MeshStandardMaterial({ color: '#7a1a20', roughness: 0.62, bumpMap: deriPuruz, bumpScale: 1.6 });
  const altin = new THREE.MeshStandardMaterial({ color: '#d9a441', metalness: 1, roughness: 0.34 });

  // Ön kapak dokusu: bordo deri, altın el, siyah 3
  const CW = 1000, CH = Math.round(1000 * BOY / EN);
  const kapakRenk = cizimDoku(CW, CH, (c, w, h) => {
    c.fillStyle = '#7a1a20'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { // yıpranma çizikleri
      c.strokeStyle = `rgba(${Math.random() < .5 ? '40,6,8' : '170,80,66'},${Math.random() * .28})`; c.lineWidth = 1 + Math.random() * 2.5;
      const x = Math.random() * w, y = Math.random() * h, a = Math.random() * 6.3, l = 10 + Math.random() * 60;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    c.fillStyle = c.strokeStyle = '#dca745'; el(c, w, h);
    c.fillStyle = '#1b0d08'; c.textAlign = 'center'; c.font = `300px ${KALEM}`; c.fillText('3', w / 2, h * .56 + 130);
  });
  const kapakMetal = cizimDoku(CW, CH, (c, w, h) => { // G: pürüz, B: metallik
    c.fillStyle = 'rgb(0,165,0)'; c.fillRect(0, 0, w, h);
    c.fillStyle = c.strokeStyle = 'rgb(0,88,255)'; el(c, w, h);
    c.fillStyle = 'rgb(0,150,0)'; c.textAlign = 'center'; c.font = `300px ${KALEM}`; c.fillText('3', w / 2, h * .56 + 130);
  }, false);
  const kapakKabart = cizimDoku(CW / 2, CH / 2, (c, w, h) => {
    c.fillStyle = '#555'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${Math.random() < .5 ? 0 : 160},0,0,.16)`; c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 7); c.fill(); }
    c.fillStyle = c.strokeStyle = '#fff'; c.shadowColor = '#fff'; c.shadowBlur = 6; el(c, w, h);
  }, false);
  const onKapak = new THREE.MeshStandardMaterial({ map: kapakRenk, metalnessMap: kapakMetal, roughnessMap: kapakMetal, bumpMap: kapakKabart, bumpScale: 3, metalness: 1, roughness: 1 });

  // Yuvarlak köşeli levha; doku tüm ön yüze yayılır
  function levha(en, boy, kalin, r) {
    const s = new THREE.Shape(), x = en / 2, y = boy / 2;
    s.moveTo(-x, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x, y); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: kalin - .012, bevelSize: .006, bevelThickness: .006, bevelSegments: 2, curveSegments: 8 }).translate(0, 0, .006), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / en + .5, p.getY(i) / boy + .5);
    return g;
  }
  const koseler = (g, z) => { // kapağı kavrayan altın üçgenler
    for (const y of [1, -1]) {
      const s = new THREE.Shape(), x = EN / 2 + .012, Y = BOY / 2 + .012;
      s.moveTo(x - .27, Y * y); s.lineTo(x - .05, Y * y); s.quadraticCurveTo(x, Y * y, x, (Y - .05) * y); s.lineTo(x, (Y - .27) * y); s.quadraticCurveTo(x - .1, (Y - .1) * y, x - .27, Y * y);
      g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: KAPAK + .008, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }).translate(0, 0, z - .004), altin));
    }
  };
  // Sırt x=0'da; arka kapak ve sayfalar sağda sabit, ön kapak sırttan açılır
  const arka = new THREE.Group(); arka.position.set(EN / 2, 0, -SAYFA / 2 - KAPAK); kitap.add(arka);
  arka.add(new THREE.Mesh(levha(EN, BOY, KAPAK, .07), deri)); koseler(arka, 0);
  const kenar = cizimDoku(4, 128, (c, w, h) => { for (let y = 0; y < h; y++) { c.fillStyle = `hsl(40,42%,${58 + Math.random() * 22}%)`; c.fillRect(0, y, w, 1); } });
  const yaprakKenar = new THREE.MeshStandardMaterial({ map: kenar, roughness: 0.95 }), kenarYan = yaprakKenar.clone();
  kenarYan.map = kenar.clone(); kenarYan.map.rotation = Math.PI / 2;
  const sayfaMal = sag => new THREE.MeshStandardMaterial({
    map: cizimDoku(W, H, sag ? sagSayfa : solSayfa), roughness: 0.92,
    emissiveMap: cizimDoku(W, H, gizli(sag)), emissive: '#37c8ff', emissiveIntensity: 0,
  });
  const sag = sayfaMal(true), sol = sayfaMal(false);
  const blok = new THREE.Mesh(new THREE.BoxGeometry(EN - .07, BOY - .09, SAYFA), [kenarYan, kenarYan, yaprakKenar, yaprakKenar, sag, sag]);
  blok.position.x = EN / 2 - .02; kitap.add(blok);
  const sirtG = new THREE.CylinderGeometry(SAYFA / 2 + KAPAK, SAYFA / 2 + KAPAK, BOY, 28, 1, false, Math.PI, Math.PI).scale(.55, 1, 1);
  const sirt = new THREE.Mesh(sirtG, deri); kitap.add(sirt);
  for (const y of [-.62, -.3, .3, .62]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(SAYFA / 2 + KAPAK + .012, SAYFA / 2 + KAPAK + .012, .035, 28, 1, false, Math.PI, Math.PI).scale(.58, 1, 1), altin); b.position.y = y; kitap.add(b); }
  const mentese = new THREE.Group(), on = new THREE.Group();
  mentese.position.z = SAYFA / 2 + .002; on.position.x = EN / 2; mentese.add(on); kitap.add(mentese);
  on.add(new THREE.Mesh(levha(EN, BOY, KAPAK, .07), onKapak)); koseler(on, 0);
  const icYuz = new THREE.Mesh(new THREE.PlaneGeometry(EN - .07, BOY - .09).rotateY(Math.PI), sol); icYuz.position.set(-.01, 0, -.004); on.add(icYuz);
  // Kurdele ayraç
  const kurdele = new THREE.Mesh(new THREE.PlaneGeometry(.07, .34, 1, 8), new THREE.MeshStandardMaterial({ color: '#b3202c', roughness: .6, side: THREE.DoubleSide }));
  const kp = kurdele.geometry.attributes.position; for (let i = 0; i < kp.count; i++) kp.setZ(i, .02 * Math.sin(kp.getY(i) * 14));
  kurdele.position.set(.3, -BOY / 2 - .08, .06); kitap.add(kurdele);

  const isik = new THREE.PointLight('#6a35ff', 0, 0, 1.4); isik.position.set(0, .3, 2.2);
  const sahne = new THREE.Group(); sahne.add(isik);
  const AK = new THREE.Color('#fff'), KARA = new THREE.Color('#241a63');
  let acik = false, a = 0, uv = 0, bekle = 0, ugultu = null;
  const model = {
    nesne, sahne, yaricap: 1.12, durus: [0.1, -0.42, 0.04],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#6d7a4e 0%,#36422c 48%,#141a12 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#35206e 0%,#180f38 48%,#080514 100%)',
    eylem: {
      ac: 'Kara ışıkta aç', kapat: 'Kapat', not: 'Görünmez mürekkep yalnızca kara ışığın altında okunur.',
      degistir(d) { acik = d; bekle = 0.9; if (azHareket) { a = uv = +d; uygula(); } },
    },
    sesVer(d) {
      if (d) {
        ses.cal('sayfa', { guc: 0.9, hiz: 0.8 }); ses.cal('guc-ac', { guc: 0.25, hiz: 1.4, gecikme: 0.9 });
        ugultu = ses.ugultu({ teller: [['sine', 100, .5], ['sawtooth', 200, .12], ['sine', 300, .14]], suz: 700, titre: [6, .1] }); ugultu.guc(0.1, 1.6);
      } else { ugultu?.dur(0.25); ugultu = null; ses.cal('sayfa', { guc: 0.7, hiz: 1.1 }); ses.cal('kalkan', { guc: 0.12, hiz: 0.5, gecikme: 0.45 }); }
    },
    guncelle(sn) {
      if (azHareket) return false;
      bekle -= sn;
      const e = [a, uv];
      a = THREE.MathUtils.damp(a, +acik, 4.2, sn);
      uv = THREE.MathUtils.damp(uv, +(acik && bekle < 0), acik ? 3 : 8, sn);
      uygula();
      return Math.abs(e[0] - a) + Math.abs(e[1] - uv) > 1e-5;
    },
  };
  function uygula() {
    mentese.rotation.y = -a * 2.95;
    kitap.position.x = -EN / 2 * (1 - a);
    model.yaricap = 1.12 + 0.38 * a;
    for (const m of [sag, sol]) { m.emissiveIntensity = 2.6 * uv; m.color.lerpColors(AK, KARA, uv); }
    isik.intensity = 9 * uv;
  }
  uygula();
  return model;
}
