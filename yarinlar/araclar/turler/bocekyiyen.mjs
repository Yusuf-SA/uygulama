import { insan } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Böcekyiyen: çöp gibi ince, öne eğik yürüyen kel; sivri burun, sarkık çene, kıvrılan uzun dil
export default s => { s.hucre = .02; s.esneme = .05;
  insan(s, { ten: '#a9a478', k: .06, pel: [0, .06, -.14], bel: [0, .24, -.12], gog: [0, .42, .0], boy: [0, .53, .16], bas: [0, .7, .32], rPel: [.105, .12, .1], rBel: [.085, .15, .08], rGog: [.13, .17, .12], rBoy: .046, omuz: [.14, .47, .06], dirsek: [.21, .16, .1], bilek: [.2, .18, .46], rKol: [.038, .027, .019], pUz: .24, pKal: .0145, pYon: [0, -.45, 1], parmak: 4, kalca: [.08, .02, -.13], diz: [.12, -.42, .02], ayak: [.11, -.94, -.16], rBut: [.066, .037, .021], ayakUz: .25, ayakGen: .038, kafaBoy: .135, kafaDon: [.08, 0, 0],
    kafa: s => { s.elips([0, .32, -.18], [.72, .7, .95], { k: .3 }); s.elips([0, -.1, .35], [.42, .4, .5], { k: .25 }); s.ayna(x => { s.kapsul([.12 * x, .34, .72], [.5 * x, .34, .42], .1, .1, { k: .12 }); gozYap(s, [.34 * x, .16, .56], .16, { ara: .5, ek: { renk: '#d8cf9a', renk2: '#4a4420', kapak: '#8c875e', bebek: .3 } }); s.elips([.72 * x, .02, -.12], [.06, .24, .15], { k: .05, donme: [0, .4 * x, 0] }); s.elips([.79 * x, .03, -.08], [.05, .14, .08], { oy: true, k: .04 }); });
      s.zincir([[0, .22, .75, .14], [0, .1, 1.1, .14], [0, -.02, 1.5, .09], [0, -.06, 1.82, .015]], { k: .12 }); // sivri burun
      s.zincir([[0, -.28, .7, .2], [0, -.26, 1.0, .12]], { k: .12 }); s.kemik('cene', 'bas', [0, -.3, .2]); s.zincir([[0, -.5, .1, .22], [0, -.78, .5, .16], [0, -.92, .82, .1], [0, -.86, 1.0, .05]], { k: .08, kemikler: ['cene'] }); s.elips([0, -.55, .78], [.2, .14, .34], { oy: true, k: .06 });
      s.kemik('dil', 'cene', [0, -.6, .7]); s.zincir([[0, -.62, .55, .12], [0, -.64, .95, .11], [0, -.85, 1.25, .1], [0, -1.25, 1.42, .085], [0, -1.5, 1.7, .07], [0, -1.42, 1.95, .04]], { renk: '#8a4448', k: .02, kemikler: ['dil'], ara: 5 });
      s.zincir([[0, -.95, .75, .06], [0, -1.15, .85, .03], [0, -1.4, .84, .004]], { k: .05, kemikler: ['cene'], renk: '#7a7550' }); } });
  for (let i = 0; i < 9; i++) { const t = i / 8; s.kure([0, .16 + t * .34, -.22 + .28 * t * t + (t < .5 ? -.02 : 0)], .02, { k: .035, kemik: i < 3 ? 'kok' : 'gogus', renk: '#a9a478' }); }
  s.purus = (x, y, z) => y > .6 && z > .15 ? 0 : .003 * gur(x * 20, y * 14, z * 20) - (y > .24 && y < .5 ? .004 * yum(.2, .9, Math.sin((y - z * .5) * 100)) * yum(.04, .08, Math.abs(x)) : 0);
  s.boya = ([x, y, z], n, c) => { boyaKat(c, hex('#6a6a48'), .6 * yum(.05, .6, gur(x * 6, y * 6, z * 6)) + .5 * yum(-.6, -.95, y)); boyaKat(c, hex('#d8d2a4'), .5 * yum(.2, .8, n[2]) * yum(0, .3, y) + .5 * yum(.74, .8, y)); boyaKat(c, hex('#8a6a50'), .4 * yum(.55, .7, z) * yum(.55, .62, y)); };
};
