import { fbm, gur, yum, kis, boyaKat, hex } from '../yontu.mjs';
// Koloni: tarladan kesilmiş gibi duran, gözlü ağızlı et parçası
export default s => {
  s.hucre = .024; s.esneme = .22;
  s.kemik('kok', null, [0, 0, 0]);
  const N = [-1, 0, 1]; for (const i of N) for (const j of N) s.kemik(`b${i + 1}${j + 1}`, 'kok', [i * .62, j * .62, 0]);
  const kem = (x, y) => `b${kis(Math.round(x / .62), -1, 1) + 1}${kis(Math.round(y / .62), -1, 1) + 1}`;
  const r = (n => () => (n = n * 16807 % 2147483647) / 2147483647)(29), et = ['#c98472', '#b96f63', '#d19a83', '#a95d58'];
  const yz = (x, y) => .2 + .1 * gur(x * 1.7 + 5, y * 1.7, 0);
  for (const i of [-2, -1, 0, 1, 2]) for (const j of [-2, -1, 0, 1, 2]) { const x = i * .4 + (r() - .5) * .14, y = j * .4 + (r() - .5) * .14; if (Math.hypot(x, y) > 1.08) continue;
    s.elips([x, y, 0], [.3 + r() * .08, .28 + r() * .08, yz(x, y)], { kemik: kem(x, y), renk: et[r() * 4 | 0], k: .13 }); }
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, u = r() * .95, x = Math.cos(a) * u, y = Math.sin(a) * u, b = r() * 6.28, L = .14 + r() * .2, o = r() > .25 ? 1 : -1, z = yz(x, y) * .95 * o; // et kıvrımları
    s.zincir([[x, y, z, .06], [x + Math.cos(b) * L, y + Math.sin(b) * L, z + .05 * o, .08], [x + Math.cos(b + .7) * L * 2, y + Math.sin(b + .7) * L * 2, z - .02 * o, .05]], { kemikler: [kem(x, y)], renk: et[r() * 4 | 0], k: .06 }); }
  // gözler: [x, y, yarıçap, yüz (1 ön, -1 arka)]
  const G = [[-.18, .28, .17, 1], [.42, .52, .12, 1], [.2, -.05, .1, 1], [-.62, .02, .13, 1], [-.52, .62, .1, 1], [.72, .08, .15, 1], [.02, .8, .085, 1], [-.34, -.3, .085, 1], [.5, -.38, .1, 1], [-.78, -.42, .09, 1], [.12, -.86, .1, 1], [.86, .5, .07, 1], [-.88, .36, .07, 1], [.8, -.58, .075, 1],
    [.3, .3, .15, -1], [-.45, .1, .11, -1], [.1, -.4, .12, -1], [-.3, .66, .09, -1], [.68, -.2, .09, -1], [-.5, -.52, .1, -1]];
  G.forEach(([x, y, R, o], i) => { const e = (r() - .5) * 1.1, zz = (yz(x, y) + .07) * o, c = [x, y, zz], u = [x * .25, y * .25, o], m = Math.hypot(...u), K = kem(x, y); const on = u.map(q => q / m);
    s.varsay({ kemik: K, renk: '#c07a6a' }, () => { s.kure(c, R * 1.24, { k: .09 });
      const cs = Math.cos(e), sn = Math.sin(e);
      for (const q of [-1, 1]) s.zincir([-1, -.5, 0, .5, 1].map(t => { const lx = t * R * 1.12, ly = q * R * .72 * (1 - t * t) + .001; return [x + (lx * cs - ly * sn), y + (lx * sn + ly * cs), zz + o * R * (1.02 - .55 * t * t), R * .27]; }), { k: R * .25, renk: '#b0635a', ara: 3 });
      s.elips([c[0] + on[0] * R, c[1] + on[1] * R, c[2] + on[2] * R], [R * .95, R * .56, R * .85], { oy: true, k: .012, donme: [0, 0, e] }); });
    s.gozler.push({ konum: c, r: R, on, ust: [-Math.sin(e), Math.cos(e), 0], kemik: s.kemikNo(K), kapali: true, kapak: ['#8f4a44', '#9c564c', '#84423f'][i % 3], sinir: .42, aci: [.95, .85], ...[{ renk: '#6f8f9e', renk2: '#22323a' }, { renk: '#7a5530', renk2: '#2a1608' }, { renk: '#76834a', renk2: '#2a2f12' }][i % 3] }); });
  // ağızlar
  for (const [x, y, w, e, o] of [[-.12, -.58, .2, .15, 1], [.28, .24, .1, -.8, 1], [-.36, .36, .1, 1.1, -1], [.36, -.66, .16, -.3, -1]]) { const z = (yz(x, y) + .1) * o, C = Math.cos(e), S = Math.sin(e), K = kem(x, y), d = (a, b, c) => [x + a * C - b * S, y + a * S + b * C, z + c * o];
    s.varsay({ kemik: K }, () => {
      s.elips(d(0, 0, -.02), [w * 1.35, w * .8, .1], { k: .1, renk: '#b86a60', donme: [0, 0, e] });
      for (const q of [-1, 1]) s.zincir([-1, -.5, 0, .5, 1].map(t => [...d(t * w, q * w * .4 * (1 - t * t), .07 - .04 * t * t), .034 * (1 - .4 * t * t) * (w / .2 + .4)]), { k: .03, renk: '#94423f', ara: 3 });
      s.elips(d(0, 0, .09), [w * .82, w * .27, .13], { oy: true, k: .015, donme: [0, 0, e] });
      if (w > .12) for (let i = -3; i <= 3; i++) for (const q of [-1, 1]) s.elips(d(i * w * .19, q * w * .24 * (1 - (i / 4.5) ** 2), .0), [w * .085, w * .12, .035], { k: .004, renk: '#e8dcc0', donme: [0, 0, e] }); });
  }
  s.purus = (x, y, z) => { const v = fbm(x * 2, y * 2, z * 2, 2) * 2; return .011 * Math.abs(gur(x * 8 + v, y * 8 - v, z * 8)) + .003 * gur(x * 26, y * 26, z * 26) - .004; };
  s.boya = (p, n, c, ao) => {
    const [x, y, z] = p; if (c[1] > .72) return;
    boyaKat(c, hex('#8c3f45'), .55 * yum(-.05, .5, fbm(x * 3, y * 3, z * 3 + 8)));
    boyaKat(c, hex('#e2b59a'), .5 * yum(0, .5, fbm(x * 4 + 9, y * 4, z * 4)));
    boyaKat(c, hex('#6b4a68'), .65 * yum(.045, .0, Math.abs(fbm(x * 2.6, y * 2.6, z * 2.6 + 3, 3))));
    boyaKat(c, hex('#7a2a30'), .7 * yum(.65, .3, ao));
  };
};
