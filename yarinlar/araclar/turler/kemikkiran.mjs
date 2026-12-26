import { insan, kil, etek } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Kemikkıran: iri, kambur; insan burnunun altında dişleri kaynaşmış kocaman papağan gagası; elinde bir kemik
export default s => { s.hucre = .024; const kem = '#e3d2a8', ten = '#b78a62';
  insan(s, { ten, rPel: [.21, .17, .16], rBel: [.21, .19, .17], rGog: [.28, .27, .21], bel: [0, .18, -.04], gog: [0, .42, .0], boy: [0, .6, .12], bas: [0, .76, .24], rBoy: .12, omuz: [.31, .52, .03], dirsek: [.44, .12, -.02], bilek: [.36, -.12, .3], rKol: [.11, .078, .052], rBut: [.14, .09, .055], kalca: [.13, -.05, 0], diz: [.18, -.46, .1], ayak: [.17, -.92, -.04], pUz: .17, pKal: .026, pYon: [-.1, -.7, .5], ayakUz: .24, ayakGen: .08, kafaBoy: .21, kafaDon: [.06, 0, 0],
    kafa: s => { s.elips([0, .3, -.25], [.74, .7, .95], { k: .3 }); s.elips([0, -.3, .15], [.7, .62, .65], { k: .3 }); s.zincir([[-.55, .3, .42, .13], [0, .3, .68, .15], [.55, .3, .42, .13]], { k: .14 }); // kaş kemeri
      s.ayna(x => { gozYap(s, [.32 * x, .08, .56], .125, { ara: .5, ek: { renk: '#6a4a24', renk2: '#1c0f04', kapak: '#94694a', bebek: .42 } }); s.elips([.76 * x, -.02, -.2], [.08, .24, .15], { k: .05, donme: [0, .4 * x, 0] }); s.elips([.84 * x, .0, -.16], [.05, .14, .08], { oy: true, k: .04 }); s.elips([.42 * x, -.22, .46], [.2, .17, .18], { k: .15 }); });
      s.kapsul([0, .12, .74], [0, -.16, .96], .09, .13, { k: .1 }); s.ayna(x => { s.kure([.13 * x, -.18, .88], .09, { k: .06 }); s.elips([.07 * x, -.27, .98], [.04, .04, .06], { oy: true, k: .03 }); });
      const ag = Array.from({ length: 15 }, (_, i) => { const a = i / 14 * 6.283; return [Math.sin(a) * .5, -.66 + Math.cos(a) * .32, .62 + .12 * Math.cos(a) - .16 * Math.abs(Math.sin(a)), .1]; }); s.zincir(ag, { k: .08, ara: 2, renk: '#8a5a44' }); // gagayı saran dudak
      s.zincir([[0, -.6, .45, .44], [0, -.6, .86, .43], [0, -.74, 1.26, .34], [0, -1.04, 1.52, .18], [0, -1.26, 1.52, .03]], { renk: kem, k: .03, ara: 5 });
      s.kemik('cene', 'bas', [0, -.7, .1]); s.zincir([[0, -.9, .4, .34], [0, -1.08, .82, .28], [0, -1.16, 1.16, .14]], { renk: '#cdb888', k: .02, kemikler: ['cene'] }); s.zincir([[-.42, -.72, .6, .02], [-.3, -.92, 1.04, .024], [0, -1.08, 1.42, .024], [.3, -.92, 1.04, .024], [.42, -.72, .6, .02]], { oy: true, k: .02 }); } });
  kil(s, 60, (i, r) => { const t = r(), a = (r() - .5) * 2.6, v = .19 + .02 * r(); return t < .6 ? [[Math.sin(a) * v * .8, .9 - t * .3, .16 - Math.cos(a) * v * .95], [Math.sin(a) * .4, -1, -.5], .12 + r() * .06] : [[Math.sin(a) * .16, .66 - (t - .6) * .8, -.06 - (t - .6) * .3], [Math.sin(a) * .4, -1, -.4], .13 + r() * .06]; }, { renk: '#5a3a26', kemik: i => i % 3 ? 'bas' : 'gogus', kal: .024, k: .022, tohum: 13 });
  // elindeki kaval kemiği
  s.varsay({ kemik: 'elR', k: .03, renk: '#d9c69a' }, () => { s.zincir([[-.34, -.62, .22, .045], [-.34, -.26, .38, .034], [-.36, .1, .56, .034], [-.42, .4, .76, .05]], { ara: 5 }); s.kure([-.46, .43, .74], .055); s.kure([-.39, .45, .8], .055); s.kure([-.31, -.65, .24], .05); s.kure([-.38, -.65, .2], .05); });
  etek(s, { ust: .06, alt: -.34, r0: .2, r1: .27, renk: '#5c4230', yas: .92, kat: 7 });
  s.purus = (x, y, z) => y > .55 && z > .2 ? .003 * gur(x * 22, y * 22, z * 22) : .006 * gur(x * 12, y * 12, z * 12);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] > .74 && c[2] > .45) { boyaKat(c, hex('#9a7a4c'), .6 * yum(.1, .6, gur(x * 9, y * 26, z * 9)) + .4 * yum(.7, .4, ao)); return; } if (c[0] < .45) return; boyaKat(c, hex('#6a4632'), .5 * yum(0, .5, gur(x * 5, y * 5, z * 5)) + .5 * yum(-.4, -.9, y) + .4 * yum(0, -.2, z)); boyaKat(c, hex('#dcb088'), .4 * yum(.3, .9, n[2])); };
};
