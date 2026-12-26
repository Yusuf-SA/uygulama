import { insan, etek } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Harabe Avcısı: kambur, kel; ağzının üstüne sarkan kanca burun; belde kumaş, elinde kazma
export default s => { s.hucre = .023; const ten = '#b98a6c';
  insan(s, { ten, pel: [0, .0, -.12], bel: [0, .2, -.12], gog: [0, .42, -.02], boy: [0, .55, .13], bas: [0, .7, .27], rPel: [.16, .15, .13], rBel: [.14, .16, .12], rGog: [.19, .21, .15], rBoy: .08, omuz: [.21, .48, .06], dirsek: [.29, .16, .05], bilek: [.17, .06, .34], rKol: [.062, .046, .034], pUz: .11, pKal: .017, pYon: [-.4, -.5, .4], kalca: [.1, -.06, -.1], diz: [.13, -.46, .06], ayak: [.12, -.93, -.12], rBut: [.095, .062, .036], ayakUz: .22, ayakGen: .055, kafaBoy: .17, kafaDon: [.06, 0, 0],
    kafa: s => { s.elips([0, .32, -.22], [.76, .74, .95], { k: .3 }); s.elips([0, -.15, .2], [.62, .55, .62], { k: .3 }); s.ayna(x => { gozYap(s, [.46 * x, .24, .5], .17, { on: [.55 * x, .05, .85], ara: .8, sis: 1.35, k: .09, ek: { renk: '#cfae5a', renk2: '#4a300e', kapak: '#94694e', bebek: .38 } }); s.elips([.76 * x, -.1, -.25], [.08, .22, .15], { k: .05, donme: [0, .4 * x, 0] }); s.elips([.84 * x, -.08, -.21], [.05, .13, .08], { oy: true, k: .04 }); });
      s.zincir([[0, .5, .58, .2], [0, .42, .95, .24], [0, .1, 1.2, .25], [0, -.28, 1.22, .21], [0, -.5, 1.12, .12]], { k: .12, ara: 5 }); // sarkan burun
      s.zincir([[-.3, -.36, .6, .11], [0, -.4, .84, .15], [.3, -.36, .6, .11]], { k: .08, renk: '#a8735c' }); s.zincir([[-.28, -.62, .55, .1], [0, -.7, .78, .14], [.28, -.62, .55, .1]], { k: .08, renk: '#a8735c' }); s.zincir([[-.36, -.5, .68, .02], [0, -.54, .96, .03], [.36, -.5, .68, .02]], { oy: true, k: .03 }); s.elips([0, -.8, .4], [.32, .2, .3], { k: .12 });
      for (let i = 0; i < 3; i++) s.zincir([[-.34, -.92 - i * .15, .14 - i * .1, .11], [0, -1.02 - i * .16, .26 - i * .1, .12], [.34, -.92 - i * .15, .14 - i * .1, .11]], { k: .14 }); } });
  etek(s, { ust: .06, alt: -.4, r0: .16, r1: .2, renk: '#7c5a48', yas: .92, kat: 9 });
  // kazma: iki elin arasından geçen sap, ucunda taş ağız
  s.varsay({ kemik: 'elR', k: .008, renk: '#4a3426' }, () => { s.zincir([[-.3, .52, .42, .018], [-.14, .02, .38, .021], [.06, -.6, .36, .022]], { ara: 6 }); s.zincir([[-.2, .56, .44, .012], [-.3, .52, .42, .05], [-.42, .44, .4, .012]], { renk: '#77706a' }); });
  s.purus = (x, y, z) => y > .56 && z > .2 ? .002 * gur(x * 26, y * 26, z * 26) : .005 * gur(x * 12, y * 12, z * 12);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] < .5) { boyaKat(c, hex('#4a3428'), .5 * yum(.75, .4, ao)); return; } boyaKat(c, hex('#7a5444'), .6 * yum(.02, -.14, z) * yum(.1, .3, y) + .5 * yum(-.2, -.7, y) + .35 * yum(0, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex('#e0b896'), .45 * yum(.4, .9, n[2])); boyaKat(c, hex('#9a5a48'), .4 * yum(.44, .52, z) * yum(.6, .66, y)); };
};
