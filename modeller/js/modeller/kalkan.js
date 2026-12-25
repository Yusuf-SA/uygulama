import * as THREE from 'three';
import { torna, pahliKutu, kivilcimlar } from '../parca.js';

const kubbe = r => 0.24 * (1 - r * r); // yüzeyin yüksekliği

export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), yuz = new THREE.Group();
  yuz.rotation.x = Math.PI / 2;
  yuz.position.z = -0.1;
  nesne.add(ic);
  ic.add(yuz);
  const ekle = (g, m) => { const o = new THREE.Mesh(g, m); yuz.add(o); return o; };

  // Fırçalanmış metal: iç içe ince çizgiler, ışığı kelebek gibi iki yana açar
  const px = new Uint8Array(512 * 4);
  for (let i = 0; i < 512; i++) { px.fill(150 + Math.random() * 105, i * 4, i * 4 + 3); px[i * 4 + 3] = 255; }
  const firca = new THREE.DataTexture(px, 1, 512);
  firca.wrapS = firca.wrapT = THREE.RepeatWrapping; firca.magFilter = THREE.LinearFilter; firca.minFilter = THREE.LinearMipmapLinearFilter;
  firca.generateMipmaps = true; firca.anisotropy = 8; firca.repeat.set(1, 2.4); firca.needsUpdate = true;
  const boya = color => new THREE.MeshPhysicalMaterial({
    color, metalness: 0.92, roughness: 0.36, roughnessMap: firca, bumpMap: firca, bumpScale: 0.25,
    anisotropy: 0.75, anisotropyRotation: 0, clearcoat: 0.55, clearcoatRoughness: 0.12,
  });
  const kirmizi = boya('#c01620'), gumus = boya('#dfe2e6'), mavi = boya('#1d4aa8');

  // Halkalar dıştan içe; aralarında ince bir oluk kalır
  for (const [r0, r1, m] of [[.79, 1, kirmizi], [.58, .785, gumus], [.375, .575, kirmizi], [0, .37, mavi]]) {
    const n = 14, p = [];
    for (let i = 0; i <= n; i++) { const r = r1 + (r0 - r1) * i / n; p.push([r, kubbe(r) + (i === 0 || (i === n && r0) ? -.006 : 0)]); }
    // Yumuşak yüzey için Lathe; uv.y yarıçap olur ki fırça izleri halka halka dönsün
    const g = new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), 160), uv = g.attributes.uv, k = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setY(i, Math.hypot(k.getX(i), k.getZ(i)));
    g.computeTangents?.call(g);
    ekle(g, m);
  }
  // Kenar ve arka yüz
  const celik = new THREE.MeshStandardMaterial({ color: '#8d939b', metalness: 1, roughness: 0.38 });
  ekle(torna([[.985, -.03], [1.012, -.02], [1.018, -.002], [1.006, .008], [.995, .004]], 160), kirmizi);
  const arka = new THREE.LatheGeometry(Array.from({ length: 21 }, (_, i) => { const r = i / 20 * .99; return new THREE.Vector2(r, kubbe(r) - .035); }), 128);
  ekle(arka, new THREE.MeshStandardMaterial({ color: '#8d939b', metalness: 1, roughness: 0.42, side: THREE.BackSide }));
  const deri = new THREE.MeshStandardMaterial({ color: '#5a3520', roughness: 0.65 });
  for (const x of [-.3, .3]) {
    const e = new THREE.CatmullRomCurve3([[-.42, .12], [-.36, -.02], [-.15, -.1], [.15, -.1], [.36, -.02], [.42, .12]].map(([z, y]) => new THREE.Vector3(x, y, z)));
    const g = new THREE.TubeGeometry(e, 40, .055, 10).translate(-x, 0, 0).scale(1, .35, 1);
    ekle(g.translate(x, .02, 0), deri);
    for (const z of [-.42, .42]) ekle(pahliKutu(.15, .05, .1, .012), celik).position.set(x, .11, z);
  }
  // Yıldız: kubbeye oturan hafif kabartma
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .128 : .335; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  s.closePath();
  const yg = new THREE.ExtrudeGeometry(s, { depth: .012, bevelSize: .008, bevelThickness: .01, bevelSegments: 2 }).rotateX(-Math.PI / 2), yp = yg.attributes.position;
  for (let i = 0; i < yp.count; i++) yp.setY(i, yp.getY(i) + kubbe(Math.hypot(yp.getX(i), yp.getZ(i))) - .002);
  yg.computeVertexNormals();
  ekle(yg, new THREE.MeshStandardMaterial({ color: '#eceef1', metalness: 0.95, roughness: 0.24 }));

  const sahne = kivilcimlar({ sayi: 50, renk: '#ffd890', genis: 2.2, boy: 2.2, tane: 3 });
  // Uçuş: iki yerden sekip geri döner. [x, y, z, süre]
  const YOL = [[0, 0, 0, 0], [-1.7, 1.25, -9, .5], [1.6, .5, -7.5, .4], [-.5, -1, -3, .42], [0, 0, 0, .34]];
  const V = new THREE.Vector3(), Q = new THREE.Quaternion(), T = new THREE.Quaternion(), B = new THREE.Quaternion(), YATIK = new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.15, 0.25, 0));
  let t = -1, adim = 0, don = 0, donHiz = 0, vurus = 0, sars = 0;
  return {
    nesne, sahne,
    yaricap: 1.08,
    durus: [0.12, -0.42, 0.06],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7787a0 0%,#3d495e 48%,#171c27 100%)',
    zemin2: 'radial-gradient(110% 70% at 50% 40%,#93a2b8 0%,#4a5870 48%,#1a202d 100%)',
    eylem: azHareket ? undefined : {
      ac: 'Fırlat', kapat: 'Geliyor…', not: 'Vibranyumdan yapıldı, çarptığı yerden sekip sahibine döner.',
      degistir(d) { if (d && t < 0) { t = 0; adim = 1; donHiz = 24; } },
    },
    sesVer(d) { if (d && t <= 0.02) { ses.onYukle('kalkan'); ses.cal('savrulma', { guc: 0.8, hiz: 0.8 }); } },
    guncelle(sn, gecen) {
      vurus *= Math.exp(-4 * sn); sars *= Math.exp(-6 * sn);
      sahne.ayarla(gecen * 7, vurus > 0.03 ? vurus : 0);
      if (t < 0 && donHiz < 0.02 && sars < 0.002 && vurus < 0.03) return false;
      nesne.getWorldQuaternion(Q); T.copy(Q).invert();
      let egil = 0;
      V.set(0, 0, 0);
      if (t >= 0) {
        t += sn;
        while (adim < YOL.length && t >= YOL[adim][3]) {
          t -= YOL[adim][3];
          const [x, y, z] = YOL[adim];
          vurus = 1;
          sahne.position.set(x, y, z);
          const son = ++adim >= YOL.length;
          ses.cal('kalkan', { guc: son ? 0.9 : 0.55, hiz: son ? 0.8 : 1.15 + adim * 0.12 });
          if (son) { t = -1; sars = 1; vurus = 0; donHiz = 3; eylemKapat(); break; }
        }
        if (t >= 0) {
          const a = YOL[adim - 1], b = YOL[adim], k = t / b[3];
          V.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
          egil = adim === 1 ? Math.min(1, k * 2.5) : adim === YOL.length - 1 ? 1 - k : 1;
        }
      } else donHiz *= Math.exp(-2.2 * sn);
      V.z -= sars * 0.7 * Math.cos(sars * 9); // yakalayınca geri teper
      don += donHiz * sn;
      ic.position.copy(V.applyQuaternion(T)); // uçuş yolu ekrana göre, modelin duruşundan bağımsız
      ic.quaternion.identity().slerp(B.copy(T).multiply(YATIK), egil);
      yuz.rotation.set(Math.PI / 2, 0, 0); yuz.rotateY(-don);
      return true;
    },
  };
}
