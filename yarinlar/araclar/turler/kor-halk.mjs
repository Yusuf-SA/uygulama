import { insan, kil } from '../insan.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Kör Halk: gözün yerinde dümdüz deri, dev kulaklar, uzun bıyıklar; yere değen kollar, kısa tüylü bacaklar
export default s => { s.hucre = .024; const ten = '#cdb08c';
  insan(s, { ten, pel: [0, -.16, 0], bel: [0, .06, 0], gog: [0, .32, 0], boy: [0, .5, .04], bas: [0, .72, .08], rPel: [.17, .15, .13], rBel: [.18, .2, .14], rGog: [.23, .22, .15], rBoy: .085, omuz: [.26, .43, 0], dirsek: [.36, .02, -.02], bilek: [.37, -.46, .08], rKol: [.08, .058, .04], pUz: .3, pKal: .017, pYon: [.25, -.55, .8], parmak: 4, tirnak: '#6a4a34',
    kalca: [.11, -.24, 0], diz: [.17, -.5, .06], ayak: [.16, -.84, -.02], rBut: [.1, .074, .055], ayakPar: 4, ayakUz: .2, ayakGen: .055, kafaBoy: .2, kafaDon: [.02, 0, 0],
    kafa: s => { s.elips([0, .22, -.1], [.82, .82, .9], { k: .3 }); s.elips([0, -.3, .25], [.64, .5, .6], { k: .3 });
      s.elips([0, .02, .74], [.42, .2, .12], { k: .3 }); // kapalı göz bölgesi: yalnız belli belirsiz bir kabartı
      s.kapsul([0, .1, .8], [0, -.12, .9], .06, .1, { k: .15 }); s.elips([0, -.2, .86], [.24, .11, .12], { k: .08, renk: '#a8745c' }); s.ayna(x => { s.elips([.07 * x, -.2, .98], [.03, .07, .06], { oy: true, k: .02 }); });
      s.zincir([[-.42, -.36, .66, .07], [0, -.42, .86, .09], [.42, -.36, .66, .07]], { k: .1 }); s.zincir([[-.46, -.36, .74, .018], [-.2, -.52, .87, .026], [0, -.56, .92, .028], [.2, -.52, .87, .026], [.46, -.36, .74, .018]], { oy: true, k: .025 });
      s.ayna(x => { s.zincir([[.6 * x, .45, -.15, .2], [.95 * x, .95, -.15, .34], [1.25 * x, 1.5, -.12, .28], [1.42 * x, 2.05, -.08, .04]], { k: .12 }); s.zincir([[.74 * x, .62, .12, .12], [1.0 * x, 1.0, .16, .25], [1.24 * x, 1.45, .14, .2], [1.36 * x, 1.8, .06, .05]], { oy: true, k: .1 });
      }); } });
  s.ayna((x, y) => kil(s, 16, (i, r) => { const t = r(); return [[(.13 + .05 * t + (r() - .5) * .08) * x, -.3 - t * .42, .02 + (r() - .5) * .12], [(r() - .2) * .5 * x, -1, (r() - .5) * .6], .09 + r() * .05]; }, { renk: '#8a6a4c', kemik: i => (i % 2 ? 'but' : 'baldir') + y, kal: .014, tohum: x > 0 ? 7 : 7 }));
  s.purus = (x, y, z) => y > .52 ? 0 : .004 * gur(x * 13, y * 13, z * 13) + (y < -.2 ? .003 * Math.abs(gur(x * 40, y * 12, z * 40)) : 0);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] < .45) return; boyaKat(c, hex('#8a6448'), .5 * yum(.0, .5, fbm(x * 5, y * 5, z * 5)) + .55 * yum(-.2, -.6, y) + .5 * yum(.7, .4, ao)); boyaKat(c, hex('#ead6b4'), .5 * yum(.4, .9, n[2]) * yum(0, .3, y)); boyaKat(c, hex('#c08a72'), .55 * yum(.95, 1.02, y) * yum(.2, .7, n[2])); };
};
