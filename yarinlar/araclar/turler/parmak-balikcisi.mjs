import { insan, kil, etek } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Parmak Balıkçısı: insan gövdesinde at gibi uzamış yüz, siyah saç; birer parmağı olta kamışı kadar uzun ve kancalı
export default s => { s.hucre = .024; const ten = '#cbb89c', kan = '#3b2e28';
  insan(s, { ten, rGog: [.18, .19, .12], rBel: [.135, .14, .1], omuz: [.21, .53, 0], dirsek: [.36, .26, -.04], bilek: [.34, .24, .26], parmak: 0, rKol: [.062, .046, .032], rBoy: .068, boy: [0, .62, .02], bas: [0, .86, .07], kafaBoy: .165, kafaDon: [.04, 0, 0], ayakPar: 0, ayakUz: .2, ayakGen: .045,
    kafa: s => { s.elips([0, .3, -.2], [.7, .7, .85], { k: .3 }); s.zincir([[0, .1, .3, .46], [0, -.12, .8, .36], [0, -.34, 1.25, .28], [0, -.42, 1.55, .2]], { k: .25, ara: 5 }); s.zincir([[0, -.3, .3, .36], [0, -.52, .8, .24], [0, -.64, 1.2, .17]], { k: .15 });
      s.ayna(x => { gozYap(s, [.4 * x, .22, .46], .15, { on: [.65 * x, .05, .75], ara: .55, ek: { renk: '#4a3422', renk2: '#140c06', kapak: '#a8927a', bebek: .45 } }); s.kapsul([.2 * x, .42, .62], [.52 * x, .4, .36], .07, .07, { k: .1 }); s.elips([.12 * x, -.24, 1.62], [.05, .07, .07], { oy: true, k: .04 }); s.elips([.13 * x, -.26, 1.5], [.1, .1, .12], { k: .08 }); s.elips([.72 * x, .06, -.15], [.07, .24, .15], { k: .05, donme: [0, .4 * x, 0] }); s.elips([.79 * x, .08, -.11], [.05, .14, .08], { oy: true, k: .04 });
        s.zincir([[0, -.5, 1.72, .025], [.17 * x, -.5, 1.5, .028], [.27 * x, -.44, 1.1, .024], [.34 * x, -.32, .75, .012]], { oy: true, k: .03 }); }); } });
  s.ayna(x => kil(s, 48, (i, r) => { const a = .95 + r() * 2.15, h = r(); return [[Math.sin(a) * .118 * x * (.4 + .6 * h), 1.03 - h * h * .12, .045 + Math.cos(a) * .13 * (.4 + .6 * h)], [Math.sin(a) * .8 * x, -.75, Math.cos(a) * .7], .12 + .07 * r()]; }, { renk: '#201a18', kemik: 'bas', kal: .024, k: .02, tohum: 17 }));
  s.elips([0, .97, .0], [.126, .095, .135], { renk: '#201a18', k: .02, kemik: 'bas' });
  s.ayna((x, y) => { const b = [.34 * x, .24, .26]; s.kemik('kanca' + y, 'el' + y, [.36 * x, .5, .6]); s.elips([.335 * x, .25, .31], [.03, .045, .06], { kemik: 'el' + y, renk: ten, k: .025 });
    s.zincir([[.34 * x, .28, .34, .024], [.35 * x, .42, .46, .021], [.36 * x, .5, .6, .02], [.35 * x, .47, .84, .017], [.34 * x, .34, 1.02, .016]], { kemikler: ['el' + y, 'el' + y, 'kanca' + y], renk: ten, k: .02, ara: 5 }); s.zincir([[.34 * x, .36, 1.0, .02], [.34 * x, .2, 1.06, .021], [.34 * x, .1, .98, .015], [.34 * x, .14, .9, .002]], { kemikler: ['kanca' + y], renk: kan, k: .01, ara: 5 });
    for (const [q, w] of [[-.03, 0], [0, .01], [.03, 0]]) s.zincir([[(.34 + q * .6) * x, .23, .34, .02], [(.34 + q) * x, .17 + w, .4, .017], [(.34 + q) * x, .12 + w, .34, .013]], { kemikler: ['el' + y], renk: ten, k: .012, ara: 3 }); });
  etek(s, { ust: .06, alt: -.3, r0: .15, r1: .19, renk: '#6e6250', yas: .85, kat: 8 });
  s.purus = (x, y, z) => .003 * gur(x * 14, y * 14, z * 14);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] < .5) return; boyaKat(c, hex('#8f7a66'), .5 * yum(.7, .4, ao) + .35 * yum(.05, .5, gur(x * 6, y * 6, z * 6)) + .3 * yum(-.5, -.9, y)); boyaKat(c, hex('#ecdcc0'), .4 * yum(.4, .9, n[2])); boyaKat(c, hex('#a06a58'), .4 * yum(.28, .34, z) * yum(.72, .76, y)); };
};
