import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Titan: dev omuzlar ve sütun kollar; önde alçakta geniş yassı kafa, sarkan burun, alt dudaktan yere inen hortum
export default s => { s.hucre = .03; s.esneme = .07; s.sik = [{ konum: [0, .3, .62], r: .4, hucre: .02 }]; const ten = '#a48f74';
  s.kemik('kok', null, [0, .1, -.3]); s.kemik('gogus', 'kok', [0, .3, 0]); s.kemik('boyun', 'gogus', [0, .35, .3]); s.kemik('bas', 'boyun', [0, .38, .48]);
  s.varsay({ renk: ten, k: .16 }, () => {
    s.elips([0, .42, .0], [.56, .42, .42], { kemik: 'gogus' }); s.elips([0, .22, -.32], [.38, .34, .42], { kemik: 'kok' }); s.elips([0, .02, -.52], [.28, .24, .24], { kemik: 'kok' }); s.ayna(x => s.elips([.38 * x, .5, .06], [.27, .27, .27], { kemik: 'gogus' }));
    s.zincir([[0, .42, .15, .3], [0, .36, .36, .26], [0, .34, .5, .24]], { kemikler: ['boyun'] }); });
  s.ayna((x, y) => { s.kemik('on1' + y, 'gogus', [.42 * x, .42, .1]); s.kemik('on2' + y, 'on1' + y, [.5 * x, -.12, .14]); s.kemik('on3' + y, 'on2' + y, [.47 * x, -.78, .16]);
    s.zincir([[.42 * x, .42, .08, .25], [.52 * x, .1, .12, .215], [.52 * x, -.2, .14, .175], [.49 * x, -.5, .16, .165], [.47 * x, -.8, .16, .16], [.47 * x, -.94, .18, .165]], { renk: ten, k: .09, ara: 5, kemikler: ['on1' + y, 'on1' + y, 'on2' + y, 'on2' + y, 'on3' + y] });
    for (let i = 0; i < 4; i++) s.elips([(.37 + i * .066) * x, -.94, .31 - Math.abs(i - 1.5) * .02], [.038, .055, .05], { renk: '#6e5c49', k: .03, kemik: 'on3' + y });
    s.kemik('ar1' + y, 'kok', [.2 * x, .0, -.5]); s.kemik('ar2' + y, 'ar1' + y, [.24 * x, -.4, -.42]); s.kemik('ar3' + y, 'ar2' + y, [.23 * x, -.84, -.5]); s.zincir([[.2 * x, .0, -.5, .18], [.24 * x, -.38, -.42, .12], [.23 * x, -.68, -.5, .095], [.23 * x, -.9, -.46, .105], [.23 * x, -.95, -.38, .08]], { renk: '#6e5f50', k: .08, kemikler: ['ar1' + y, 'ar2' + y, 'ar2' + y, 'ar3' + y] }); });
  s.varsay({ renk: ten, kemik: 'bas', k: .08 }, () => {
    s.elips([0, .47, .6], [.4, .235, .24]); s.elips([0, .27, .62], [.32, .16, .2]); s.elips([0, .1, .6], [.24, .16, .17]); // yassı geniş kafa + çene
    s.ayna(x => { s.elips([.2 * x, .5, .815], [.082, .082, .05], { oy: true, k: .03 }); gozYap(s, [.2 * x, .5, .765], .052, { on: [.15 * x, -.05, 1], ara: .72, sis: 1.12, k: .015, ek: { renk: '#6a5a40', renk2: '#1e160c', kapak: '#8a775f', bebek: .5 } });
      s.elips([.16 * x, .33, .74], [.14, .105, .1], { k: .06 }); });
    s.zincir([[0, .5, .78, .05], [0, .4, .86, .055], [0, .29, .92, .06], [0, .22, .91, .04]], { k: .035, ara: 5 }); s.ayna(x => { s.elips([.055 * x, .26, .88], [.042, .05, .05], { k: .025 }); s.elips([.03 * x, .215, .91], [.018, .02, .03], { oy: true, k: .015 }); });
    s.ayna(x => { s.zincir([[.18 * x, .1, .68, .035], [.1 * x, .15, .79, .042], [.02 * x, .14, .83, .036]], { k: .02, renk: '#7e6552' }); s.zincir([[.17 * x, .09, .69, .03], [.1 * x, .06, .79, .046], [.02 * x, .05, .83, .046]], { k: .02, renk: '#7e6552' }); }); s.zincir([[-.17, .1, .74, .012], [0, .1, .89, .014], [.17, .1, .74, .012]], { oy: true, k: .015 }); });
  const D = [[0, .03, .82, .1], [0, -.1, .87, .092], [.0, -.3, .88, .073], [.0, -.52, .87, .064], [.01, -.72, .87, .056], [.05, -.87, .9, .046], [.13, -.93, .97, .035], [.21, -.88, 1.02, .022], [.24, -.8, 1.02, .006]];
  s.kemik('d1', 'bas', D[0].slice(0, 3)); s.kemik('d2', 'd1', D[2].slice(0, 3)); s.kemik('d3', 'd2', D[3].slice(0, 3)); s.kemik('d4', 'd3', D[4].slice(0, 3)); s.zincir(D, { renk: '#b9a488', k: .03, ara: 5, kemikler: ['d1', 'd1', 'd2', 'd3', 'd4'] });
  s.ayna(x => { for (const [a, r] of [[.035, .03], [.085, .026]]) s.zincir([[a * x, .05, .86, r], [a * 1.0 * x, -.06, .92, r * .95], [a * .6 * x, -.2, .93, r * .6], [a * .3 * x, -.3, .93, .008]], { renk: '#b9a488', k: .015, kemikler: ['d1'], ara: 4 }); });
  s.zincir([[.19, -.89, 1.01, .02], [.28, -.92, 1.03, .012], [.33, -.88, 1.0, .004]], { renk: '#b9a488', k: .015, kemikler: ['d4'] });
  s.purus = (x, y, z) => { const e = z > .45 && y > .1; return e ? .004 * gur(x * 18, y * 18, z * 18) : .011 * gur(x * 6, y * 6, z * 6) + .003 * gur(x * 22, y * 13, z * 22); };
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#4c3f33'), .7 * yum(.7, .35, ao) + .55 * yum(.02, .5, fbm(x * 4, y * 4, z * 4)) + .5 * yum(-.1, -.45, z)); boyaKat(c, hex('#d8c6a4'), .55 * yum(.35, .95, n[2]) * yum(.3, .6, z) * yum(-.95, -.4, y)); const a = Math.abs(x); if (z > .7 && y > .26 && y < .42 && a > .08) boyaKat(c, hex('#3a2c20'), .85 * yum(.4, .62, gur(x * 52, y * 52, 3)) * yum(.42, .36, y)); };
};
