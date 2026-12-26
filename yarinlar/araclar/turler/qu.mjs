import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Qu: kolsuz; çekiç başın iki ucunda göz, göğüste oyuk, dört yumuşak kanat kökü, ucu düğümlenip kavrayan upuzun kuyruk
export default s => { s.hucre = .021; s.esneme = .05; s.sik = [{ konum: [0, 1.0, .02], r: .34, hucre: .0145 }]; const ten = '#a3766c';
  s.kemik('govde', null, [0, .5, 0]); s.kemik('boyun', 'govde', [0, .74, 0]); s.kemik('bas', 'boyun', [0, .92, .01]);
  const K = [[0, .36, 0, .078], [.01, .18, .01, .058], [.03, -.06, .03, .052], [.02, -.3, .03, .048], [-.05, -.52, .02, .044], [-.17, -.68, .03, .041], [-.2, -.88, .08, .038], [-.02, -1.02, .12, .036], [.17, -.92, .1, .034], [.18, -.72, .03, .031], [.02, -.64, -.05, .029], [-.16, -.72, -.06, .026], [-.3, -.66, .02, .022], [-.36, -.56, .08, .017], [-.32, -.48, .1, .01]];
  const B = [0, 1, 2, 3, 4, 5, 7, 10]; B.forEach((q, i) => s.kemik('ku' + i, i ? 'ku' + (i - 1) : 'govde', K[q].slice(0, 3)));
  s.zincir(K, { renk: ten, k: .03, ara: 5, kemikler: K.slice(1).map((_, i) => 'ku' + B.filter(b => b <= i).length).map(a => 'ku' + (+a.slice(2) - 1)) });
  s.zincir([[-.3, -.66, .02, .02], [-.4, -.68, .06, .013], [-.43, -.6, .1, .005]], { renk: ten, k: .02, kemikler: ['ku7'] });
  s.varsay({ renk: ten, kemik: 'govde', k: .06 }, () => {
    s.elips([0, .57, 0], [.125, .19, .1]); s.elips([0, .4, 0], [.09, .12, .08]); s.ayna(x => { s.zincir([[.05 * x, .74, .06, .035], [.11 * x, .62, .085, .035], [.09 * x, .47, .08, .032], [.0, .4, .075, .03]], { k: .03, ara: 5 }); });
    s.elips([0, .59, .115], [.066, .125, .075], { oy: true, k: .025 }); s.elips([0, .585, .045], [.034, .075, .03], { k: .025, renk: '#8f5f5c' }); // göğüs oyuğu
    s.ayna((x, y) => { // kanat kökleri: kaslı sap
      s.zincir([[.08 * x, .66, -.02, .055], [.2 * x, .7, -.03, .046], [.3 * x, .755, -.04, .034], [.4 * x, .8, -.05, .018], [.5 * x, .83, -.055, .004]], { ara: 5 }); s.isaret('kan1' + y, [.24 * x, .72, -.035], 'govde');
      s.zincir([[.07 * x, .46, .0, .055], [.14 * x, .34, .0, .046], [.21 * x, .22, -.0, .032], [.27 * x, .11, -.01, .016], [.33 * x, .01, -.015, .004]], { ara: 5 }); s.isaret('kan2' + y, [.15 * x, .32, 0], 'govde'); }); });
  s.varsay({ renk: ten, k: .035 }, () => { s.zincir([[0, .7, .02, .065], [0, .82, .02, .05], [0, .92, .015, .052]], { kemikler: ['boyun'] }); s.ayna(x => { s.kapsul([.04 * x, .8, .02], [.075 * x, .79, .03], .016, .003, { kemik: 'boyun', k: .015 }); s.kapsul([.04 * x, .85, .02], [.08 * x, .845, .03], .016, .003, { kemik: 'boyun', k: .015 }); });
    s.elips([0, .97, .02], [.06, .075, .06], { kemik: 'bas' }); s.kapsul([0, 1.03, .03], [0, .9, .06], .02, .024, { kemik: 'bas' });
    s.ayna(x => { s.zincir([[0, 1.02, .015, .038], [.1 * x, 1.045, .015, .03], [.2 * x, 1.06, .015, .032], [.25 * x, 1.06, .015, .046]], { kemikler: ['bas'], k: .025 }); gozYap(s, [.272 * x, 1.06, .028], .038, { on: [.6 * x, 0, .8], ara: .97, sis: 1.15, k: .02, ek: { renk: '#3a1216', renk2: '#0c0204', kapak: '#8a5c56', bebek: .62, ak: '#260a0e' } }); }); });
  s.purus = (x, y, z) => y > .85 ? .0015 * gur(x * 40, y * 40, z * 40) : .003 * gur(x * 16, y * 16, z * 16) + (y < .3 && Math.abs(x) < .4 ? .0016 * Math.sin((y + x * .5) * 90) : 0);
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#6b3f42'), .75 * yum(.72, .35, ao) + .45 * yum(.0, .5, fbm(x * 7, y * 7, z * 7))); boyaKat(c, hex('#e6c2ae'), .5 * yum(.4, .95, n[2])); boyaKat(c, hex('#d99a78'), .4 * yum(-.2, -.8, y)); };
};
