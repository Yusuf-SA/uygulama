import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Parmak Balıkçısı: tek parmağı olta kancasına dönmüş ada canlısı
export default s => { s.hucre = .024; const kan = '#4a3b34';
  insan(s, { ten: '#9aa39a', bel: [0, .16, -.06], gog: [0, .36, .0], boy: [0, .52, .14], bas: [0, .8, .34], rBoy: .05, omuz: [.16, .45, .04], dirsek: [.34, .24, -.12], bilek: [.3, .22, .26], parmak: 0, rKol: [.052, .036, .026], rGog: [.15, .17, .14], kalca: [.1, -.04, -.04], diz: [.13, -.42, .12], ayak: [.13, -.9, -.12], rBut: [.08, .045, .026], ayakPar: 4, ayakUz: .26, ayakGen: .05, kafaBoy: .16, kafaDon: [.12, 0, 0],
    kafa: s => { s.elips([0, .25, -.2], [.62, .6, .85], { k: .3 }); s.kemik('cene', 'bas', [0, -.25, .15]); s.zincir([[0, .02, .4, .36], [0, -.08, .95, .22], [0, -.14, 1.5, .14], [0, -.2, 1.95, .07]], { k: .16 }); s.zincir([[0, -.34, .3, .26], [0, -.36, .9, .15], [0, -.36, 1.45, .1], [0, -.33, 1.85, .05]], { k: .03, kemikler: ['cene'], renk: '#b7b09a' });
      for (let i = 0; i < 7; i++) s.ayna(x => { const z = .8 + i * .16, w = .15 - i * .014; s.kapsul([w * x, -.18, z], [w * 1.05 * x, -.36, z + .02], .028, .004, { renk: '#efe6cf', k: .01 }); });
      s.ayna(x => { const c = [.4 * x, .32, .3], g = .19; s.kure(c, g * 1.25, { k: .1 }); s.elips([c[0] + g * .4 * x, c[1] + .02, c[2] + g * .9], [g, g * .62, g * .85], { oy: true, k: .02 }); s.goz(c, g, { on: [.4 * x, .05, .91], ek: { renk: '#d8c23a', renk2: '#4a3a08', kapak: '#7f897f', bebek: .5, yatik: .5 } }); }); } });
  s.ayna((x, y) => { const b = [.3 * x, .22, .26]; s.kemik('kanca' + y, 'el' + y, [.3 * x, .24, .4]);
    s.zincir([[...b, .03], [.3 * x, .26, .42, .024], [.29 * x, .3, .72, .017], [.28 * x, .2, .98, .014]], { kemikler: ['el' + y, 'kanca' + y], renk: '#8f978c', k: .02 }); s.zincir([[.28 * x, .2, .98, .014], [.28 * x, .06, 1.04, .013], [.28 * x, .0, .96, .009], [.28 * x, .05, .9, .002]], { kemikler: ['kanca' + y], renk: kan, k: .01 });
    for (const q of [-.03, .03]) s.zincir([[...b, .022], [b[0] + q, .16, .34, .013], [b[0] + q * 1.3, .08, .36, .005]], { kemikler: ['el' + y], renk: '#8f978c', k: .015 }); });
  s.purus = (x, y, z) => .004 * gur(x * 20, y * 20, z * 20);
  s.boya = ([x, y, z], n, c) => { if (c[0] > .85) return; boyaKat(c, hex('#44585c'), .7 * yum(.1, .7, -n[2] * .6 + n[1] * .5 + .3 * gur(x * 8, y * 8, z * 8))); boyaKat(c, hex('#d9d3bb'), .6 * yum(.4, .9, n[2]) * yum(.55, .4, y) * yum(-.2, 0, y)); boyaKat(c, hex('#7a4a3a'), .4 * yum(-.5, -.9, y)); };
};
