import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Yılan İnsan: kalın, geniş kuşaklı düğüm; atı andıran sarkık baş, enseye dizili solungaç yakası, kuyruk ucunda pipo tutan el
export default s => { s.hucre = .027; s.esneme = .06; s.sik = [{ konum: [.02, .42, .6], r: .3, hucre: .017 }, { konum: [.02, -.86, .4], r: .2, hucre: .0155 }]; const acik = '#a9b494', koyu = '#46523f';
  const D = []; for (let i = 0; i <= 34; i++) { const t = -1.047 + .16 + i / 34 * (6.283 - .32); D.push([(Math.sin(t) + 2 * Math.sin(2 * t)) * .205, (Math.cos(t) - 2 * Math.cos(2 * t)) * .2 - .04, -Math.sin(3 * t) * .2 - .02, .168]); }
  const kus = i => (Math.floor(i / 2.35) % 2 ? koyu : acik); s.kemik('kok', null, [0, -.1, 0]);
  s.zincir(D, { renkler: kus, kemikler: ['kok'], k: .012, ara: 3 });
  const B = [[...D[0]], [-.43, .56, .04, .165], [-.3, .84, .12, .155], [-.1, .95, .3, .145], [.02, .84, .48, .13], [.03, .7, .55, .12]];
  ['g1', 'g2', 'g3', 'boyun', 'bas'].forEach((n, i) => s.kemik(n, i ? ['g1', 'g2', 'g3', 'boyun'][i - 1] : 'kok', B[i + (i > 3 ? 1 : 0)].slice(0, 3))); s.zincir(B, { renkler: i => i > 1.6 ? acik : i > .5 ? koyu : acik, kemikler: ['g1', 'g2', 'g3', 'boyun', 'boyun'], k: .03, ara: 5 });
  // solungaç yakası: boynun sırtına dizili ince yelpaze levhaları
  const yaka = (c, t, y, R, kem, n = 9) => { for (let i = 0; i < n; i++) { const u = i / (n - 1), q = c(u); for (const x of [-1, 1]) s.zincir([[q[0], q[1], q[2], .03], [q[0] + y[0] * R * .7 + t[0] * x * .07, q[1] + y[1] * R * .7 + t[1] * x * .07, q[2] + y[2] * R * .7 + t[2] * x * .07, .02], [q[0] + y[0] * R + t[0] * x * .14, q[1] + y[1] * R + t[1] * x * .14, q[2] + y[2] * R + t[2] * x * .14, .012]], { renk: i % 2 ? '#c9cdb0' : '#4c5644', k: .005, kemikler: [kem], ara: 3 }); } };
  yaka(u => [-.36 + .3 * u, .8 + .17 * u, .08 + .22 * u], [.5, -.3, -.8], [-.35, .92, -.2], .24, 'g3', 13);
  s.icinde({ konum: [.03, .56, .6], olcek: .235, donme: [1.12, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: acik }, () => {
    s.elips([0, .02, -.25], [.6, .52, .72], { k: .3 }); s.zincir([[0, .02, .1, .5], [0, -.02, .7, .4], [0, -.05, 1.25, .28], [0, -.06, 1.6, .17]], { k: .2, ara: 5 });
    s.ayna(x => { gozYap(s, [.42 * x, .26, .22], .13, { on: [.72 * x, .6, .3], ara: .6, ek: { renk: '#c9b45a', renk2: '#5a4a14', kapak: '#7d8a6c', bebek: .6, yatik: .4 } }); s.kapsul([.3 * x, .42, .0], [.42 * x, .36, .5], .07, .06, { k: .1 }); s.elips([.09 * x, .13, 1.55], [.03, .04, .06], { oy: true, k: .03 }); s.zincir([[0, -.1, 1.8, .018], [.2 * x, -.09, 1.4, .02], [.36 * x, -.06, .8, .02], [.44 * x, .0, .3, .01]], { oy: true, k: .03 }); });
    s.zincir([[0, .5, -.4, .03], [0, .42, .3, .03], [0, .28, 1.0, .02]], { k: .1 }); }));
  // kuyruk: arkadan dolanıp altta pipoyu tutar
  const Q = [[...D[34]], [-.64, .18, -.3, .15], [-.56, -.3, -.36, .135], [-.3, -.66, -.22, .12], [.0, -.82, .02, .1], [.1, -.84, .22, .078], [.06, -.8, .33, .05]]; s.kemik('ku1', 'kok', Q[2].slice(0, 3)); s.kemik('ku2', 'ku1', Q[4].slice(0, 3)); s.kemik('el', 'ku2', Q[6].slice(0, 3)); s.zincir(Q, { renkler: i => Math.floor(i / 1.3) % 2 ? acik : koyu, kemikler: ['kok', 'kok', 'ku1', 'ku1', 'ku2', 'ku2'], k: .025, ara: 5 });
  yaka(u => [.06 + .04 * u, -.84, .06 + .16 * u], [1, 0, .1], [.1, -.95, -.2], .16, 'ku2', 7);
  s.varsay({ renk: acik, kemik: 'el', k: .02 }, () => { s.elips([.05, -.79, .37], [.062, .055, .05]); for (let i = 0; i < 3; i++) s.zincir([[.09, -.755 - i * .035, .38, .022], [.105, -.76 - i * .037, .45, .02], [.05, -.765 - i * .037, .5, .018], [-.0, -.765 - i * .037, .48, .012]], { ara: 4, k: .01 }); s.zincir([[.0, -.77, .38, .024], [-.035, -.75, .43, .02], [-.02, -.74, .48, .013]], { ara: 4, k: .01 }); });
  s.varsay({ kemik: 'el', renk: '#5c4632', k: .012 }, () => { s.zincir([[.03, -.97, .43, .058], [.03, -.9, .43, .05], [.03, -.78, .43, .03], [.03, -.66, .435, .03], [.03, -.56, .44, .012]], { ara: 4 }); s.elips([.03, -.98, .43], [.075, .016, .075]); });
  s.isaret('pipo', [.03, -.555, .44], 'el'); s.isaret('agiz', [.03, .2, .76], 'bas');
  s.purus = (x, y, z) => .004 * gur(x * 13, y * 13, z * 13) + .0015 * gur(x * 34, y * 34, z * 34);
  s.boya = ([x, y, z], n, c, ao) => { const L = c[1]; boyaKat(c, hex('#26301f'), .8 * yum(.68, .32, ao)); if (L > .5) { boyaKat(c, hex('#dfe6c8'), .55 * yum(.3, .95, n[2])); boyaKat(c, hex('#6f7d5a'), .45 * yum(.05, .5, fbm(x * 8, y * 8, z * 8))); } else boyaKat(c, hex('#74826a'), .4 * yum(.4, .95, n[2]) + .3 * yum(.1, .5, gur(x * 9, y * 9, z * 9))); };
};
