import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Uzunbacak: iki ayak üstünde ağaç boyu yürüyen, uzuvları halka halka çizgili, sivri ibikli insan
export default s => { s.hucre = .021; s.sik = [{ konum: [0, 1.02, .22], r: .11, hucre: .012 }]; s.esneme = .05;
  insan(s, { ten: '#c49a78', yuzRenk: '#c49a78', k: .07, pel: [0, .1, 0], bel: [0, .27, -.01], gog: [0, .45, 0], boy: [0, .62, .03], bas: [0, 1.02, .16], rPel: [.085, .11, .075], rBel: [.075, .15, .065], rGog: [.115, .17, .085], rBoy: .044,
    omuz: [.13, .55, .0], dirsek: [.2, .18, -.05], bilek: [.23, -.2, .08], rKol: [.036, .027, .018], pUz: .19, pKal: .014, parmak: 4, pYon: [.15, -1, .35], kalca: [.06, .04, 0], diz: [.085, -.46, .05], ayak: [.085, -1.0, -.05], rBut: [.058, .034, .021], ayakUz: .2, ayakGen: .036, kafaBoy: .105, kafaDon: [.12, 0, 0],
    kafaOnce: s => { s.zincir([[0, .5, -.45, .5], [0, 1.15, -.6, .4], [0, 1.75, -.55, .26], [0, 2.3, -.35, .06]], { k: .25 }); },
    kafa: { goz: .15, gozX: .38, gozZ: .7, ara: .42, burun: 1.5, agiz: .2, agizY: -.62, cene: 1.4, kas: .9, kulak: .8, kafa: [.62, .84, .92], dudak: '#7a4a38', iris: { renk: '#4a3420', renk2: '#160c06', kapak: '#a37c5e', bebek: .45 } } });
  for (let i = 0; i < 8; i++) { const t = i / 7; s.kure([0, .62 + t * .3, -.015 + t * .09], .028 - .006 * t, { k: .02, renk: '#c49a78', kemik: 'boyun' }); }
  s.purus = (x, y, z) => y > .95 ? 0 : .0025 * gur(x * 22, y * 10, z * 22);
  s.boya = ([x, y, z], n, c) => { const a = Math.abs(x), uzuv = Math.max(yum(.115, .14, a) * yum(.6, .5, y), yum(.02, -.12, y), yum(.62, .68, y) * yum(.98, .93, y));
    boyaKat(c, hex('#4a2a20'), .88 * uzuv * yum(-.1, .35, Math.sin(y * 74 + 1.6 * gur(x * 5, y * 5, z * 5)))); boyaKat(c, hex('#5a3426'), .6 * yum(-.86, -1, y) + .45 * yum(.02, -.06, z) * yum(.1, .3, y) * yum(1, .9, y)); boyaKat(c, hex('#8a4a34'), .7 * yum(1.1, 1.22, y)); boyaKat(c, hex('#e6cba8'), .5 * yum(.3, .8, n[2]) * yum(.1, .3, y) * yum(.6, .5, y)); };
};
