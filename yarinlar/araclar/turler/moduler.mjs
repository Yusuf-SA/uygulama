import { rasgele } from '../insan.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Modüler Halk: Kolonilerin torunu; her biri ayrı canlı olan parçaların kurduğu ortak beden
export default s => { s.hucre = .026; s.esneme = .04; const r = rasgele(77), R = ['#c98a72', '#b56a6a', '#d4a77e', '#9a6a80', '#c27a5a'];
  s.kemik('kok', null, [0, -.6, 0]); s.kemik('govde', 'kok', [0, -.2, 0]); s.kemik('ust', 'govde', [0, .35, 0]);
  s.varsay({ k: .08 }, () => { s.zincir([[0, -.85, 0, .2], [.05, -.5, .02, .15], [-.04, -.1, 0, .17], [.03, .3, 0, .14], [0, .62, .02, .1]], { renk: R[1], kemikler: ['kok', 'govde', 'govde', 'ust'] }); });
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; s.zincir([[Math.sin(a) * .1, -.82, Math.cos(a) * .1, .09], [Math.sin(a) * .32, -.9, Math.cos(a) * .32, .06], [Math.sin(a) * .56, -.97, Math.cos(a) * .56, .03]], { renk: R[i % 5], k: .04, kemikler: ['kok'] }); }
  const M = 17; for (let i = 0; i < M; i++) { const t = i / (M - 1), a = i * 2.4, y = -.62 + t * 1.42, u = .3 - .12 * t + .07 * (i % 3), D = [Math.sin(a), .12, Math.cos(a)], c = [D[0] * u, y, D[2] * u], b = .11 + r() * .05, K = 'm' + i, ust = y < -.3 ? 'kok' : y < .3 ? 'govde' : 'ust', renk = R[i % 5]; s.kemik(K, ust, [D[0] * .12, y - .03, D[2] * .12]);
    s.varsay({ kemik: K, renk, k: .03 }, () => { s.kapsul([D[0] * .08, y - .04, D[2] * .08], c, .05, .07); const T = i % 4, g = b * .75, on = D.map(q => q / Math.hypot(...D)), W = q => c.map((v, j) => v + on[j] * q), yan = [on[2], 0, -on[0]];
      s.elips(c, [b, b * 1.1, b], { k: .04 });
      if (T === 0 || T === 2) { const e = W(b * .45); s.kure(e, g * 1.18, { k: .03 }); s.elips(W(b * .45 + g), [g * .9, g * .62, g * .9], { oy: true, k: .012, donme: [0, Math.atan2(on[0], on[2]), 0] }); s.gozler.push({ konum: e, r: g, on, ust: [0, 1, 0], kemik: s.kemikNo(K), sinir: .5, kapak: '#8a5450', ...[{ renk: '#4a8a8a', renk2: '#123030' }, { renk: '#b8742a', renk2: '#3a1c06' }][T / 2] }); }
      else if (T === 1) { const L = q => c.map((v, j) => v + on[j] * b * 1.02 + yan[j] * q[0] * b + (j === 1 ? q[1] * b : 0)); for (const q of [-1, 1]) s.zincir([[-.7, 0], [-.35, .3 * q], [0, .38 * q], [.35, .3 * q], [.7, 0]].map(p => [...L(p), b * .15]), { renk: '#8a3a40', k: .015, ara: 2 }); s.elips(W(b), [b * .55, b * .2, b * .55], { oy: true, k: .015, donme: [0, Math.atan2(on[0], on[2]), 0] }); }
      else for (let j = 0; j < 5; j++) { const q = (j - 2) * .5, P = (t2, w) => c.map((v, h) => v + on[h] * (b * .7 + t2) + yan[h] * Math.sin(q) * w + (h === 1 ? Math.cos(q) * w - .02 : 0)); s.zincir([[...P(0, .04), .028], [...P(.1, .09), .02], [...P(.2, .12), .018], [...P(.28, .07), .006]], { k: .015, ara: 2 }); } }); }
  s.purus = (x, y, z) => .005 * gur(x * 15, y * 15, z * 15);
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#6a2a34'), .6 * yum(.6, .25, ao)); boyaKat(c, hex('#ecc8a8'), .35 * yum(.05, .5, fbm(x * 7, y * 7, z * 7))); };
};
