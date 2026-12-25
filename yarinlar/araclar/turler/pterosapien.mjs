import { yuz } from '../yuz.mjs';
import { fbm, gur, yum, boyaKat, hex } from '../yontu.mjs';
// Pterosapien: derin göğüs, uzamış dördüncü parmakta gerilen kanat (zar tarayıcıda gerilir)
export default s => {
  s.hucre = .024; s.sik = [{ konum: [0, .56, .3], r: .26, hucre: .0125 }]; s.esneme = .05;
  s.kemik('govde', null, [0, 0, 0]); s.kemik('boyun', 'govde', [0, .26, .03]); s.kemik('bas', 'boyun', [0, .5, .1]); s.kemik('kalca', 'govde', [0, -.28, -.04]);
  const ten = '#c08a6c', K = {
    omuz: [.2, .14, 0], dirsek: [.58, .02, -.1], bilek: [.98, .34, -.04], p1: [1.46, .3, -.08], p2: [1.92, .08, -.12], uc: [2.25, -.26, -.14] };
  const X = (p, x) => [p[0] * x, p[1], p[2]];
  s.ayna((x, y) => {
    s.kemik('kol' + y, 'govde', X(K.omuz, x)); s.kemik('onkol' + y, 'kol' + y, X(K.dirsek, x)); s.kemik('el' + y, 'onkol' + y, X(K.bilek, x)); s.kemik('par' + y, 'el' + y, X(K.p1, x)); s.kemik('par2' + y, 'par' + y, X(K.p2, x));
    s.kemik('uyluk' + y, 'kalca', [.1 * x, -.34, -.03]); s.kemik('baldir' + y, 'uyluk' + y, [.17 * x, -.68, .05]); s.kemik('ayak' + y, 'baldir' + y, [.17 * x, -1.02, -.1]);
  });
  s.varsay({ renk: ten, k: .13, kemik: 'govde' }, () => {
    s.elips([0, .04, .04], [.235, .27, .22]);
    s.ayna(x => { s.elips([.11 * x, .05, .16], [.13, .19, .11], { k: .09 }); s.kapsul([.05 * x, -.12, .17], [.2 * x, .14, .02], .06, .1); });
    s.elips([0, -.2, 0], [.135, .2, .13], { kemik: 'kalca' }); s.elips([0, -.34, -.03], [.14, .11, .11], { kemik: 'kalca' });
    s.zincir([[0, .22, .0, .12], [0, .38, .05, .075], [0, .52, .11, .07]], { kemikler: ['boyun'], k: .1 });
  });
  s.ayna((x, y) => s.varsay({ renk: ten, k: .05 }, () => {
    s.kapsul(X([.17, .13, .02], x), X([.4, .08, -.05], x), .105, .075, { kemik: 'kol' + y, k: .1 });
    s.kapsul(X([.4, .08, -.05], x), X(K.dirsek, x), .072, .05, { kemik: 'kol' + y });
    s.zincir([[...X(K.dirsek, x), .052], [...X([.72, .14, -.07], x), .05], [...X(K.bilek, x), .032]], { kemikler: ['onkol' + y] });
    s.kure(X(K.bilek, x), .042, { kemik: 'el' + y });
    s.zincir([[...X(K.bilek, x), .034], [...X([1.22, .36, -.05], x), .024], [...X(K.p1, x), .027]], { kemikler: ['el' + y], k: .03 });
    s.zincir([[...X(K.p1, x), .027], [...X([1.7, .21, -.1], x), .018], [...X(K.p2, x), .021]], { kemikler: ['par' + y], k: .03 });
    s.zincir([[...X(K.p2, x), .02], [...X([2.1, -.07, -.13], x), .014], [...X(K.uc, x), .006]], { kemikler: ['par2' + y], k: .03 });
    for (const [a, b, c] of [[.06, .13, .05], [.0, .15, .07], [.1, .08, .06]]) s.zincir([[...X(K.bilek, x), .024], [(K.bilek[0] + a) * x, K.bilek[1] + b * .6, K.bilek[2] + c, .016], [(K.bilek[0] + a * 2) * x, K.bilek[1] + b, K.bilek[2] + c * 1.3, .013], [(K.bilek[0] + a * 2.6) * x, K.bilek[1] + b * .95, K.bilek[2] + c * 2, .006]], { kemikler: ['el' + y], k: .015, ara: 2 });
    s.kapsul([.09 * x, -.34, -.02], [.17 * x, -.68, .05], .085, .048, { kemik: 'uyluk' + y, k: .08 });
    s.zincir([[.17 * x, -.68, .05, .048], [.175 * x, -.8, -.02, .046], [.17 * x, -1.02, -.1, .024]], { kemikler: ['baldir' + y] });
    for (const q of [-1, 0, 1]) s.zincir([[.17 * x, -1.02, -.1, .024], [(.17 + q * .03) * x, -1.09, -.03, .018], [(.17 + q * .055) * x, -1.13, .05, .013], [(.17 + q * .06) * x, -1.18, .08, .004]], { kemikler: ['ayak' + y], k: .015, ara: 2 });
    s.isaret('omuz' + y, X([.17, .1, -.04], x), 'govde'); s.isaret('bel' + y, X([.13, -.3, -.06], x), 'kalca'); s.isaret('bilekN' + y, [.17 * x, -.98, -.1], 'ayak' + y); s.isaret('diz' + y, [.18 * x, -.66, .03], 'baldir' + y);
    s.isaret('dirsekN' + y, X(K.dirsek, x), 'onkol' + y); s.isaret('bilek' + y, X(K.bilek, x), 'el' + y); s.isaret('p1' + y, X(K.p1, x), 'par' + y); s.isaret('p2' + y, X(K.p2, x), 'par2' + y); s.isaret('uc' + y, X(K.uc, x), 'par2' + y);
  }));
  s.icinde({ konum: [0, .64, .19], olcek: .19 }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    yuz(s, { goz: .2, gozX: .38, gozZ: .66, ara: .55, burun: 1.5, agiz: .22, cene: 1.0, kas: 1, kulak: .9, kafa: [.76, .8, .98], dudak: '#8f4f43', iris: { renk: '#d99a2e', renk2: '#4a2408', kapak: '#9c6a50', bebek: .36 } });
    s.zincir([[0, .75, .5, .1], [0, 1.25, .1, .15], [0, 1.55, -.6, .14], [0, 1.6, -1.35, .07], [0, 1.52, -1.8, .02]], { k: .28, renk: '#b4472f' });
    s.elips([0, 1.0, -.5], [.09, .5, .75], { k: .3, renk: '#b4472f' });
  }));
  s.purus = (x, y, z) => y > .5 && Math.abs(x) < .3 ? .0015 * gur(x * 40, y * 40, z * 40) : .004 * gur(x * 14, y * 14, z * 14) - (Math.abs(x) < .1 && y < -.02 && y > -.32 && z > 0 ? .006 * yum(.02, .0, Math.abs(((y + .32) % .085) - .04)) : 0);
  s.boya = (p, n, c) => {
    const [x, y, z] = p, a = Math.abs(x);
    boyaKat(c, hex('#5b3a34'), .8 * yum(.5, 1.1, a) + .7 * yum(-.6, -1, y));
    boyaKat(c, hex('#5f3038'), .85 * yum(.07, -.1, z) * yum(.5, .3, y) * yum(.6, .2, a));
    boyaKat(c, hex('#ecc9a4'), .5 * yum(.12, .24, z) * yum(.42, .2, y));
    if (y > .5 && a < .3) { boyaKat(c, hex('#a4483a'), .35 * yum(.09, .03, Math.hypot(x, y - .6, z - .4))); boyaKat(c, hex('#3b2440'), .6 * yum(.1, .3, Math.sin(z * 46 + y * 20)) * yum(.8, .9, y)); }
    { const b = Math.sin(y * 40 + 3 * gur(x * 6, y * 6, z * 6)); boyaKat(c, hex('#7a3b36'), .6 * yum(.2, .8, b) * yum(.14, .02, z) * yum(.48, .4, y) * yum(.7, .3, a)); }
    boyaKat(c, hex('#8a5540'), .3 * yum(.05, .5, fbm(x * 8, y * 8, z * 8)));
  };
};
