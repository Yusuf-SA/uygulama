import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Kör Halk: mağara karanlığında gözleri silinmiş, kulakları ve bıyık tüyleri büyümüş
export default s => { s.hucre = .025;
  insan(s, { ten: '#d9c3bc', bel: [0, .14, -.04], gog: [0, .34, .02], boy: [0, .5, .12], bas: [0, .62, .28], omuz: [.18, .44, .05], dirsek: [.36, .1, .06], bilek: [.3, -.12, .4], pYon: [.0, -.25, 1], pUz: .24, pKal: .014, diz: [.24, -.38, .22], ayak: [.17, -.86, -.06], rGog: [.16, .17, .13], rBel: [.11, .12, .1], kafaBoy: .19, kafaDon: [.1, 0, 0], ayakPar: 4, ayakUz: .22, ayakGen: .035,
    kafa: s => { s.elips([0, .3, -.1], [.72, .72, .9], { k: .3 }); s.elips([0, -.25, .3], [.5, .52, .55], { k: .25 }); s.zincir([[0, .1, .7, .13], [0, -.15, .98, .14], [0, -.3, 1.02, .1]], { k: .15 }); s.ayna(x => { s.elips([.07 * x, -.3, 1.1], [.045, .06, .06], { oy: true, k: .03 }); s.elips([.34 * x, .12, .72], [.2, .1, .1], { oy: true, k: .25 });
        s.zincir([[.6 * x, .15, -.1, .16], [1.1 * x, .55, -.2, .3], [1.55 * x, 1.05, -.35, .22], [1.7 * x, 1.4, -.45, .04]], { k: .12 }); s.zincir([[.78 * x, .2, .1, .1], [1.15 * x, .56, .06, .22], [1.5 * x, .95, -.1, .13]], { oy: true, k: .1 });
        for (let i = 0; i < 5; i++) s.zincir([[.2 * x, -.32 + i * .03, .92, .02], [(.55 + i * .05) * x, -.4 + i * .16, 1.2, .015], [(.95 + i * .04) * x, -.65 + i * .3, 1.25, .006]], { k: .02, renk: '#8d7a78' }); });
      s.elips([0, -.6, .72], [.26, .1, .14], { k: .1 }); s.zincir([[-.24, -.6, .74, .015], [0, -.62, .9, .02], [.24, -.6, .74, .015]], { oy: true, k: .03 }); } });
  s.purus = (x, y, z) => .003 * gur(x * 18, y * 18, z * 18);
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#b98090'), .5 * yum(.4, 0, ao * .5) + .5 * yum(.2, .5, Math.abs(x)) * yum(.6, .75, y)); boyaKat(c, hex('#8a8fae'), .5 * yum(.035, 0, Math.abs(fbm(x * 4, y * 4, z * 4, 3)))); boyaKat(c, hex('#c98f8a'), .5 * yum(.5, .62, z)); };
};
