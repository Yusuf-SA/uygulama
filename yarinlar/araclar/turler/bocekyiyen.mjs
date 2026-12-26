import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Böcekyiyen: karınca yuvası deşen pençeler, zırh gibi yüz levhaları, uzun dil
export default s => { s.hucre = .026; const zirh = '#6e5638';
  insan(s, { ten: '#b48f6c', bel: [0, .14, -.1], gog: [0, .3, -.02], boy: [0, .38, .16], bas: [0, .42, .38], rGog: [.2, .19, .17], rBel: [.17, .15, .15], omuz: [.22, .3, .06], dirsek: [.38, -.02, .02], bilek: [.34, -.3, .28], rKol: [.08, .062, .045], pUz: .15, pKal: .026, parmak: 3, tirnak: '#2b211b', kalca: [.13, -.06, -.06], diz: [.22, -.4, .14], ayak: [.19, -.82, -.08], rBut: [.11, .07, .045], kafaBoy: .17, kafaDon: [.18, 0, 0], ayakPar: 3, ayakUz: .18, ayakGen: .07,
    kafa: s => { s.elips([0, .2, -.2], [.62, .55, .85], { k: .3 }); s.zincir([[0, .0, .4, .4], [0, -.15, .95, .24], [0, -.32, 1.4, .13]], { k: .2 }); s.elips([0, -.36, 1.5], [.07, .05, .08], { oy: true, k: .03 }); s.kemik('dil', 'bas', [0, -.36, 1.4]); s.zincir([[0, -.33, 1.2, .045], [0, -.38, 1.7, .04], [0, -.6, 2.2, .035], [0, -.72, 2.7, .02]], { kemikler: ['bas', 'dil'], renk: '#c4506a', k: .02 });
      s.ayna(x => { const c = [.44 * x, .18, .38], g = .13; s.kure(c, g * 1.25, { k: .08 }); s.elips([c[0], c[1], c[2] + g], [g * .9, g * .6, g * .8], { oy: true, k: .02 }); s.goz(c, g, { ek: { renk: '#3a2614', renk2: '#120a04', kapak: '#7f6248', bebek: .6 } }); for (let i = 0; i < 4; i++) s.elips([.3 * x, .52 - i * .1, .3 - i * .38], [.34, .1, .24], { renk: zirh, k: .02, donme: [.25 - i * .2, 0, -.5 * x] }); s.elips([.36 * x, -.18, .62], [.17, .2, .3], { renk: zirh, k: .02, donme: [.2, .25 * x, 0] }); }); } });
  for (let i = 0; i < 8; i++) { const t = i / 7, y = .5 - t * .46 - .05 * t, z = .1 - t * .32; s.elips([0, y, z], [.2 + .05 * Math.sin(t * 3.1), .05, .1], { renk: zirh, k: .015, donme: [-.5 - t * .9, 0, 0], kemik: i < 4 ? 'gogus' : 'kok' }); }
  s.purus = (x, y, z) => .005 * gur(x * 16, y * 16, z * 16);
  s.boya = ([x, y, z], n, c) => { if (c[1] < .36) { boyaKat(c, hex('#a88a58'), .5 * yum(.1, .6, gur(x * 12, y * 12, z * 12))); return; } boyaKat(c, hex('#7a5a40'), .5 * yum(0, .5, gur(x * 6, y * 6, z * 6))); };
};
