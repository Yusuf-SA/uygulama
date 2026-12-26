import { insan, etek } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Böcek Yüzlü: Böcekyiyenlerin torunu; yüz levhaları çene gibi oynar, zarif giyinir
export default s => { s.hucre = .024; const lev = '#3f2f3c', kum = '#c9a13b';
  insan(s, { ten: '#a7746a', rGog: [.17, .2, .13], omuz: [.21, .54, 0], dirsek: [.34, .24, -.02], bilek: [.27, .06, .24], pYon: [-.3, -.3, 1], pUz: .15, parmak: 3, kafaBoy: .18,
    kafa: s => { s.elips([0, .35, -.2], [.62, .72, .8], { k: .3 }); s.elips([0, -.15, .25], [.46, .55, .5], { k: .2 }); s.elips([0, .75, .1], [.5, .3, .6], { renk: lev, k: .04 }); s.zincir([[0, .55, .6, .13], [0, .15, .84, .1], [0, -.12, .86, .05]], { renk: lev, k: .05 });
      s.ayna((x, y) => { const c = [.36 * x, .1, .52], g = .17; s.kure(c, g * 1.2, { k: .07 }); s.elips([c[0], c[1], c[2] + g], [g * .92, g * .62, g * .8], { oy: true, k: .02 }); s.goz(c, g, { ek: { renk: '#b23a2a', renk2: '#3a0c08', kapak: '#8a5a52', bebek: .5 } }); s.elips([.6 * x, .1, .12], [.1, .36, .34], { renk: lev, k: .03 });
        s.kemik('cene' + y, 'bas', [.34 * x, -.25, .4]); s.zincir([[.42 * x, -.2, .35, .14], [.42 * x, -.5, .62, .13], [.26 * x, -.74, .86, .08], [.06 * x, -.8, .96, .02]], { renk: lev, k: .025, kemikler: ['cene' + y] }); s.zincir([[.18 * x, -.3, .6, .08], [.17 * x, -.5, .82, .06], [.07 * x, -.62, .94, .02]], { renk: '#7a4a4a', k: .02, kemikler: ['cene' + y] });
        s.zincir([[.24 * x, .9, .2, .05], [.4 * x, 1.4, .3, .03], [.75 * x, 1.75, .05, .025], [1.0 * x, 1.7, -.4, .008]], { renk: lev, k: .03 }); }); } });
  etek(s, { ust: .22, alt: -.84, r0: .15, r1: .3, renk: '#4a5f8a' }); s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .16, .2, Math.cos(a) * .13, .035]; }), { renk: kum, k: .015, ara: 2, kemikler: ['kok'] });
  s.varsay({ renk: '#4a5f8a', kemik: 'gogus', k: .03 }, () => { s.elips([0, .4, 0], [.2, .22, .155]); s.ayna(x => { s.kure([.2 * x, .53, 0], .1); s.zincir([[.08 * x, .62, .08, .03], [.05 * x, .45, .15, .026], [0, .24, .14, .026]], { renk: kum, k: .012 }); }); });
  s.purus = (x, y, z) => y < .2 ? .006 * gur(x * 9, y * 3, z * 9) : .002 * gur(x * 22, y * 22, z * 22);
  s.boya = ([x, y, z], n, c) => { if (c[2] > c[0] * 1.2 && y < .62) { boyaKat(c, hex('#c9a13b'), yum(.025, .012, Math.abs(y + .74)) + .8 * yum(.02, .01, Math.abs(y + .68)) + .7 * yum(.7, .9, Math.sin(Math.atan2(x, z) * 12) * Math.sin(y * 34)) * yum(-.3, -.5, y)); } };
};
