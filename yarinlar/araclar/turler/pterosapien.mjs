import { kil } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Pterosapien: ayakta duran ince gövde, uzun dar yüz, iki kulaklı şapka, koyu yaka; kanatlar pelerin gibi iki yana açık
export const KOL = { omuz: [.13, .4, 0], dirsek: [.5, .2, .1], bilek: [.78, .42, .1], p1: [1.02, .24, .12], p2: [1.2, -.1, .14], uc: [1.34, -.52, .14] };
export default s => { s.hucre = .022; s.esneme = .05; s.sik = [{ konum: [0, .8, .08], r: .26, hucre: .0145 }]; const ten = '#a3a45e', koyu = '#3c4430', X = (p, x) => [p[0] * x, p[1], p[2]];
  s.kemik('kalca', null, [0, -.08, 0]); s.kemik('govde', 'kalca', [0, .14, 0]); s.kemik('boyun', 'govde', [0, .46, .02]); s.kemik('bas', 'boyun', [0, .66, .06]);
  s.varsay({ renk: ten, k: .08 }, () => { s.elips([0, .3, .01], [.135, .17, .1], { kemik: 'govde' }); s.elips([0, .1, .0], [.09, .16, .075], { kemik: 'govde' }); s.elips([0, -.08, 0], [.105, .1, .085], { kemik: 'kalca' }); s.zincir([[0, .42, .01, .065], [0, .55, .03, .042], [0, .68, .06, .044]], { kemikler: ['boyun'] }); });
  s.ayna((x, y) => { s.kemik('kol' + y, 'govde', X(KOL.omuz, x)); s.kemik('onkol' + y, 'kol' + y, X(KOL.dirsek, x)); s.kemik('el' + y, 'onkol' + y, X(KOL.bilek, x)); s.kemik('par' + y, 'el' + y, X(KOL.p1, x)); s.kemik('par2' + y, 'par' + y, X(KOL.p2, x)); s.kemik('uyluk' + y, 'kalca', [.065 * x, -.12, 0]); s.kemik('baldir' + y, 'uyluk' + y, [.11 * x, -.48, .08]); s.kemik('ayak' + y, 'baldir' + y, [.1 * x, -.88, -.06]);
    s.varsay({ renk: ten, k: .04 }, () => { s.zincir([[...X(KOL.omuz, x), .07], [.32 * x, .29, .06, .05], [...X(KOL.dirsek, x), .036]], { kemikler: ['kol' + y], k: .07 }); s.zincir([[...X(KOL.dirsek, x), .037], [.64 * x, .32, .1, .032], [...X(KOL.bilek, x), .026]], { kemikler: ['onkol' + y] });
      s.zincir([[...X(KOL.bilek, x), .028], [...X(KOL.p1, x), .021], [...X(KOL.p2, x), .016], [...X(KOL.uc, x), .006]], { kemikler: ['el' + y, 'par' + y, 'par2' + y], renk: koyu, ara: 5 });
      for (const [a, b, c] of [[-.03, .1, .06], [.03, .1, .09], [.07, .05, .1]]) s.zincir([[...X(KOL.bilek, x), .018], [(.78 + a) * x, .42 + b, .1 + c * .6, .013], [(.78 + a * 1.7) * x, .42 + b * 1.3, .1 + c * 1.4, .003]], { kemikler: ['el' + y], k: .012, renk: koyu });
      s.zincir([[.06 * x, -.1, 0, .085], [.09 * x, -.28, .05, .066], [.11 * x, -.48, .08, .037]], { kemikler: ['uyluk' + y], k: .07 }); s.zincir([[.11 * x, -.48, .08, .037], [.105 * x, -.66, -.01, .031], [.1 * x, -.88, -.06, .022]], { kemikler: ['baldir' + y] });
      for (const [a, b] of [[-.07, .2], [.01, .24], [.09, .2], [.0, -.13]]) { s.zincir([[.1 * x, -.88, -.06, .024], [(.1 + a * .5) * x, -.93, -.06 + b * .5, .021], [(.1 + a) * x, -.955, -.06 + b, .013]], { kemikler: ['ayak' + y], k: .02 }); s.kapsul([(.1 + a) * x, -.955, -.06 + b], [(.1 + a * 1.15) * x, -.975, -.06 + b * 1.2], .013, .002, { kemik: 'ayak' + y, renk: '#23261a', k: .005 }); } });
    for (const n in KOL) s.isaret((n === 'dirsek' ? 'dirsekN' : n) + y, X(KOL[n], x), { omuz: 'kol', dirsek: 'onkol', bilek: 'el', p1: 'par', p2: 'par2', uc: 'par2' }[n] + y); s.isaret('bel' + y, [.08 * x, -.02, -.03], 'kalca'); s.isaret('bilekN' + y, [.1 * x, -.36, -.0], 'uyluk' + y);
    s.zincir([[0, .5, -.05, .025], [.07 * x, .47, .02, .036], [.06 * x, .41, .08, .042], [.015 * x, .37, .1, .028]], { renk: koyu, k: .012, kemikler: ['govde'], ara: 5 }); });
  s.icinde({ konum: [0, .78, .09], olcek: .12 }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .1, -.1], [.62, .8, .72], { k: .25 }); s.elips([0, -.45, .3], [.42, .6, .5], { k: .25 }); s.zincir([[0, -.5, .5, .34], [0, -.82, .85, .32], [0, -.95, 1.15, .24]], { k: .2 }); s.elips([0, -.9, .95], [.44, .16, .34], { k: .1 });
    s.ayna(x => { gozYap(s, [.32 * x, .1, .48], .17, { on: [.45 * x, .05, .9], ara: .85, ek: { renk: '#d9a83a', renk2: '#4a2a08', kapak: '#7e8048', bebek: .4 } }); s.elips([.1 * x, -.55, .9], [.04, .07, .06], { oy: true, k: .03 }); s.zincir([[0, -.93, 1.38, .02], [.24 * x, -.92, 1.2, .024], [.42 * x, -.84, .85, .02]], { oy: true, k: .03 });
      // iki kanatlı şapka ve püskülleri
      s.zincir([[0, .62, .1, .3], [.45 * x, .85, .02, .3], [.95 * x, 1.3, -.06, .2], [1.3 * x, 1.05, -.1, .1], [1.5 * x, .72, -.12, .02]], { renk: koyu, k: .1, ara: 5 }); s.zincir([[.5 * x, 1.05, .0, .2], [.62 * x, 1.6, -.04, .11], [.5 * x, 1.95, -.05, .01]], { renk: koyu, k: .08 });
      for (const [a, l] of [[1.44, 1.5], [1.24, 1.1]]) s.zincir([[a * x, .85, -.1, .035], [(a + .04) * x, .2, -.05, .026], [(a - .02) * x, .85 - l, .0, .03], [a * x, .72 - l, .0, .004]], { renk: '#23281c', k: .012, ara: 4 }); });
    s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .62, .5 + .05 * Math.cos(a), -.08 + Math.cos(a) * .66, .1]; }), { renk: '#2c3222', k: .04, ara: 2 }); }));
  s.purus = (x, y, z) => .0025 * gur(x * 20, y * 20, z * 20);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] < .32) return; boyaKat(c, hex('#55602c'), .6 * yum(.7, .4, ao) + .5 * yum(.05, .55, fbm(x * 7, y * 7, z * 7))); boyaKat(c, hex('#ddd692'), .55 * yum(.35, .95, n[2])); };
};
