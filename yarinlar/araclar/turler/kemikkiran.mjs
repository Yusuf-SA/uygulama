import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Kemikkıran: dişleri kaynaşıp gagaya dönüşmüş leşçil dev
export default s => { s.hucre = .028; const kem = '#e6d6b0';
  insan(s, { ten: '#8d6a58', rGog: [.27, .26, .2], rBel: [.2, .17, .16], rPel: [.21, .17, .16], gog: [0, .42, .04], boy: [0, .58, .14], bas: [0, .7, .3], rBoy: .1, omuz: [.32, .5, .04], dirsek: [.5, .12, -.04], bilek: [.5, -.28, .16], rKol: [.105, .075, .05], rBut: [.14, .09, .055], kalca: [.14, -.05, 0], diz: [.19, -.46, .1], ayak: [.18, -.92, -.04], pUz: .19, pKal: .024, tirnak: '#2e2320', ayakPar: 3, ayakUz: .2, ayakGen: .08, kafaBoy: .21, kafaDon: [.16, 0, 0],
    kafa: s => { s.elips([0, .25, -.25], [.66, .6, .85], { k: .3 }); s.elips([0, -.1, .25], [.5, .45, .5]);
      s.ayna(x => { const c = [.4 * x, .14, .42], g = .15; s.kapsul([.1 * x, .42, .62], [.66 * x, .36, .3], .13, .13, { k: .12 }); s.kure(c, g * 1.25, { k: .08 }); s.elips([c[0], c[1], c[2] + g], [g * .9, g * .5, g * .8], { oy: true, k: .02 }); s.goz(c, g, { ek: { renk: '#c9862a', renk2: '#3e1c06', kapak: '#6e5044', bebek: .4 } }); s.elips([.62 * x, .0, -.25], [.06, .2, .15], { k: .06 }); });
      s.zincir([[0, .12, .55, .34], [0, .1, 1.0, .27], [0, -.1, 1.4, .17], [0, -.42, 1.58, .07], [0, -.6, 1.56, .02]], { renk: kem, k: .1 });
      s.kemik('cene', 'bas', [0, -.3, .1]); s.zincir([[0, -.36, .25, .26], [0, -.42, .7, .2], [0, -.42, 1.1, .13], [0, -.34, 1.3, .04]], { renk: kem, k: .05, kemikler: ['cene'] });
      s.zincir([[0, -.17, .8, .03], [0, -.2, 1.15, .035], [0, -.34, 1.6, .03]], { oy: true, k: .04 }); } });
  for (let i = 0; i < 26; i++) { const a = Math.sin(i * 7.3), t = i / 26; s.zincir([[a * .2, .68 - t * .25, .12 - t * .35, .04], [a * .3, .6 - t * .3, -.06 - t * .28, .028], [a * .33, .42 - t * .3, -.12 - t * .28, .005]], { renk: '#3b2a26', k: .02, ara: 2, kemikler: ['gogus'] }); }
  s.purus = (x, y, z) => .007 * gur(x * 13, y * 13, z * 13) * (z > .3 && y > .55 ? .3 : 1);
  s.boya = ([x, y, z], n, c) => { if (c[0] > .75) { boyaKat(c, hex('#8a6a44'), .7 * yum(.1, .6, gur(x * 9, y * 30, z * 9)) + .5 * yum(.45, .3, z)); return; } if (c[0] < .28) return; boyaKat(c, hex('#b98d74'), .5 * yum(.1, .8, n[2])); boyaKat(c, hex('#5a3c38'), .6 * yum(0, .5, gur(x * 5, y * 5, z * 5)) + .5 * yum(-.5, -.9, y)); };
};
