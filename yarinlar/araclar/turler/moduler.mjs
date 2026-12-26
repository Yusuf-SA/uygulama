import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Modüler Halk: kule gibi üst üste kenetlenmiş bedenler; fil ayaklı taban, dokunaç kollar, soluk yastıklar, göz taşıyan yaprak taç, sivri başlık
export default s => { s.hucre = .026; s.esneme = .05; s.sik = [{ konum: [0, .56, .14], r: .34, hucre: .019 }]; const ten = '#9a6a96', acik = '#d8c4d2', koyu = '#7a3f5c', ayak = '#6a4246';
  s.kemik('govde', null, [0, -.6, 0]); s.kemik('ust', 'govde', [0, .1, 0]);
  let n = 0; const parca = (ust, c, f) => { const ad = 'm' + n++; s.kemik(ad, ust, c); s.varsay({ kemik: ad }, () => f(ad)); return ad; };
  s.zincir([[0, -.7, 0, .24], [0, -.2, 0, .22], [0, .2, 0, .17], [0, .6, -.02, .16]], { renk: koyu, k: .08, kemikler: ['govde', 'govde', 'ust'] });
  for (let i = 0; i < 6; i++) { const a = .52 + i * 1.047, x = Math.sin(a), z = Math.cos(a); parca('govde', [x * .26, -.66, z * .24], () => { s.zincir([[x * .2, -.52, z * .18, .13], [x * .3, -.74, z * .28, .115], [x * .35, -.92, z * .33, .15]], { renk: ayak, k: .025, ara: 4 }); for (let j = -1; j <= 1; j++) s.elips([(x * .35) + Math.cos(a) * j * .075 + x * .12, -.96, z * .33 - Math.sin(a) * j * .075 + z * .12], [.04, .035, .04], { renk: '#8a6660', k: .02 }); }); }
  s.elips([0, -1.35, 0], [1, .36, 1], { oy: true, k: .02 });
  // üst üste binen gövde halkaları, önde V biçimli bindirme
  [[-.44, .31], [-.22, .3], [0, .275]].forEach(([y, R], j) => parca(j < 2 ? 'govde' : 'ust', [0, y, 0], () => { const N = 18; for (let i = 0; i < N; i++) { const a = i / N * 6.283, d = -.09 * Math.max(0, Math.cos(a)) ** 2 * (1 + .3 * Math.sin(j)); s.kapsul([Math.sin(a) * R * .8, y + .1 + d, Math.cos(a) * R * .72], [Math.sin(a) * R, y - .08 + d, Math.cos(a) * R * .9], .07, .062, { renk: j === 1 ? '#a87aa0' : ten, k: .05 }); } }));
  // dokunaç kollar
  const kol = (ust, P, u) => { const ad = parca(ust, P[0].slice(0, 3), () => {}); s.kemik('t' + u, ad, P[2].slice(0, 3)); s.zincir(P, { renk: ten, k: .035, ara: 5, kemikler: [ad, ad, 't' + u] }); };
  kol('ust', [[.2, .02, .08, .085], [.42, -.06, .14, .072], [.62, .02, .16, .056], [.68, .22, .14, .042], [.58, .38, .12, .028], [.5, .4, .12, .008]], 0);
  kol('govde', [[.22, -.24, .1, .08], [.42, -.34, .2, .066], [.62, -.34, .26, .048], [.78, -.38, .24, .03], [.86, -.34, .22, .008]], 1);
  kol('ust', [[-.2, .02, .1, .085], [-.4, -.1, .2, .07], [-.56, -.04, .3, .052], [-.6, .08, .34, .034], [-.56, .14, .36, .01]], 2);
  kol('govde', [[-.22, -.24, .1, .08], [-.42, -.38, .2, .062], [-.58, -.3, .3, .044], [-.62, -.16, .34, .028], [-.58, -.1, .36, .01]], 3);
  // elinde tuttuğu küçük birim: ağızlı bir yastık
  s.varsay({ renk: acik, k: .03, kemik: 't2' }, () => { s.elips([-.62, .2, .36], [.1, .13, .09]); s.elips([-.62, .33, .36], [.06, .06, .055], { renk: koyu }); s.kapsul([-.62, .36, .36], [-.62, .44, .36], .03, .004, { renk: koyu }); s.elips([-.62, .17, .46], [.028, .055, .05], { oy: true, k: .02 }); });
  // soluk yastıklar, ortalarında birer dudak
  for (const [y, w, r] of [[.15, .165, .165], [.39, .15, .15]]) s.ayna(x => parca('ust', [w * x, y, .1], () => { s.elips([w * x, y, .1], [r, r * .82, .175], { renk: acik, k: .035 }); s.elips([w * 1.15 * x, y, -.08], [r * .9, r * .8, .13], { renk: acik, k: .06 }); s.elips([w * x * .95, y, .27], [.038, .06, .04], { renk: '#b07c96', k: .02 }); s.elips([w * x * .95, y, .305], [.013, .035, .035], { oy: true, k: .012 }); }));
  // göz taşıyan taç yaprakları
  [[0, .72, .24, .09, .15, 0], [.18, .64, .2, .08, .125, .5], [-.18, .64, .2, .08, .125, -.5], [.31, .56, .08, .07, .105, 1.05], [-.31, .56, .08, .07, .105, -1.05]].forEach(([x, y, z, a, b, d], i) => parca('ust', [x * .6, y - .08, z * .5], () => {
    s.zincir([[0, .47, .2, .045], [x * .6, (y + .47) / 2, z * .8 + .05, a * .85], [x, y, z, a * 1.15], [x * 1.2, y + b * 1.0, z * .98, .012]], { renk: '#94557a', k: .025, ara: 4 }); gozYap(s, [x * 1.03, y - .01, z + a * (i > 2 ? .7 : .8)], i ? .034 : .044, { on: [Math.sin(d), .05, Math.cos(d)], ara: .8, sis: 1.3, k: .03, ek: { renk: '#8a4a6a', renk2: '#240a18', kapak: '#7c4468', bebek: .42, ak: '#f0e2e4' } }); }));
  s.zincir([[0, .56, .2, .06], [0, .47, .25, .045], [0, .4, .26, .008]], { renk: koyu, k: .03, kemikler: ['ust'] });
  parca('ust', [0, .8, 0], () => { s.zincir([[0, .7, -.02, .2], [0, .85, -.02, .195], [0, .98, -.02, .13], [0, 1.07, -.02, .05], [0, 1.15, -.02, .004]], { renk: '#8d4f6e', k: .03, ara: 5 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; s.zincir([[Math.sin(a) * .19, .72, -.02 + Math.cos(a) * .19, .016], [Math.sin(a) * .195, .86, -.02 + Math.cos(a) * .195, .015], [Math.sin(a) * .12, 1.0, -.02 + Math.cos(a) * .12, .012]], { renk: koyu, k: .02 }); } s.isaret('baslik', [0, .74, .1], 'm' + (n - 1)); });
  s.ayna((x, y) => { s.isaret('an1' + y, [.16 * x, .82, .1], 'm' + (n - 1)); s.isaret('an2' + y, [.33 * x, .6, .1], 'ust'); });
  s.purus = (x, y, z) => .005 * gur(x * 13, y * 13, z * 13) + (y < -.55 ? .005 * gur(x * 9, y * 26, z * 9) : 0);
  s.boya = ([x, y, z], nn, c, ao) => { const soluk = c[1] > .6; boyaKat(c, hex(soluk ? '#8a5478' : '#3c1a34'), .75 * yum(.72, .35, ao) + (soluk ? .1 : .35) * yum(.05, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex(soluk ? '#f2dfe6' : '#d0a0c0'), .45 * yum(.4, .95, nn[2])); boyaKat(c, hex('#4a1e36'), .7 * yum(.72, .82, gur(x * 26, y * 26, z * 26))); };
};
