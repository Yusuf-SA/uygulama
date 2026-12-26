import { insan, etek } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// El Çırpan: uçmayı bırakmış, kanatlarını renkli bayraklar gibi çırparak konuşur
export default s => { s.hucre = .024; const E = [[.0, .5], [.17, .5], [.33, .43], [.43, .28]];
  insan(s, { ten: '#a9805f', rGog: [.15, .17, .13], omuz: [.17, .52, 0], dirsek: [.4, .36, -.02], bilek: [.6, .56, .08], parmak: 0, rKol: [.055, .036, .026], diz: [.14, -.44, .14], ayak: [.13, -.88, -.12], rBut: [.075, .048, .028], rPel: [.13, .12, .1], kalca: [.08, -.06, 0], ayakPar: 3, ayakUz: .2, ayakGen: .05, tirnak: '#3a2a20', kafaBoy: .165, kafa: { goz: .21, gozX: .4, gozZ: .65, ara: .65, burun: .9, agiz: .18, cene: .8, kas: .8, kulak: 1.2, kafa: [.72, .78, .9], iris: { renk: '#3e7a6a', renk2: '#122a24', kapak: '#8a6449' } },
    kafaSonra: s => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .16; s.zincir([[a * .8, 1.05, .1 - Math.abs(a) * .3, .12], [a * 1.3, 1.5, -.15, .07], [a * 1.9, 1.85 - Math.abs(a) * .5, -.55, .015]], { k: .05, renk: i % 2 ? '#d8542f' : '#e8a33a', ara: 3 }); } } });
  s.ayna((x, y) => { E.forEach(([a, b], i) => { const p = [.6 * x, .56, .08], q = [(.6 + a) * x, .56 + b, .04 - i * .02]; s.zincir([[...p, .026], [(p[0] + q[0]) / 2 + .02 * x, (p[1] + q[1]) / 2, .1, .014], [...q, .005]], { kemikler: ['el' + y], renk: '#8d6248', k: .015 }); s.isaret(`p${i}${y}`, q, 'el' + y); }); s.isaret('b' + y, [.6 * x, .55, .08], 'el' + y); });
  // tüylü örtü
  etek(s, { ust: .1, alt: -.3, r0: .13, r1: .2, renk: '#b8482c', kat: 11 }); etek(s, { ust: .12, alt: -.14, r0: .135, r1: .2, renk: '#e8a33a', kat: 11 });
  s.varsay({ renk: '#b8482c', k: .03 }, () => { s.elips([0, .42, 0], [.165, .18, .142], { kemik: 'gogus' }); s.elips([0, .2, 0], [.13, .14, .1], { kemik: 'gogus' }); });
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; s.zincir([[Math.sin(a) * .1, .6, Math.cos(a) * .09, .04], [Math.sin(a) * .2, .53, Math.cos(a) * .16, .035], [Math.sin(a) * .23, .42, Math.cos(a) * .19, .008]], { renk: i % 2 ? '#e8a33a' : '#2f6a78', k: .02, kemikler: ['gogus'], ara: 2 }); }
  s.purus = (x, y, z) => y > .68 ? 0 : .004 * gur(x * 22, y * 12, z * 22);
  s.boya = ([x, y, z], n, c) => { if (y > .95 || c[0] > c[2] * 2.2 || c[2] > c[0]) return; boyaKat(c, hex('#6a4633'), .7 * yum(.1, -.7, n[2]) * yum(.75, .6, y)); boyaKat(c, hex('#e0c39c'), .6 * yum(.4, .95, n[2]) * yum(.6, .5, y) * yum(-.15, 0, y)); boyaKat(c, hex('#d8542f'), .55 * yum(.1, .04, Math.hypot(Math.abs(x) - .08, y - .8, z - .17))); };
};
