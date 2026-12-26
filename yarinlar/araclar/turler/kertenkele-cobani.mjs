import { insan, etek, kil } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Kertenkele Çobanı: kayaya oturmuş, dalgın bakan insan; önünde otlayan iri, sırtı dikenli sürüngen
export default s => { s.hucre = .045; s.esneme = .06; const ten = '#b98f62', pul = '#8c9a5c', ot = '#7c8a48', kaya = '#77706a';
  s.sik = [{ konum: [.95, -.32, .22], r: .17, hucre: .019 }, { konum: [-.33, .02, .1], r: .15, hucre: .0205 }];
  s.kemik('yer', null, [0, -.75, 0]);
  s.elips([.12, -.78, .0], [1.26, .19, .78], { renk: ot, k: .06, kemik: 'yer' }); s.elips([.08, -1.24, 0], [2, .4, 2], { oy: true, k: .05 });
  s.varsay({ renk: kaya, kemik: 'yer', k: .05 }, () => { s.blok([-.62, -.46, -.2], [.27, .2, .24], .1, { donme: [.1, .5, .06] }); s.elips([-.86, -.58, .02], [.16, .1, .14]); s.elips([.5, -.6, .52], [.12, .07, .1]); });
  s.icinde({ konum: [-.6, -.08, -.17], olcek: .98, donme: [0, .8, 0] }, () => {
    insan(s, { ten, pel: [0, -.1, 0], rPel: [.15, .12, .13], bel: [0, .1, -.05], rBel: [.115, .14, .09], gog: [0, .32, -.02], rGog: [.165, .19, .12], boy: [0, .52, .05], rBoy: .058, bas: [0, .74, .13], omuz: [.195, .43, -.01], dirsek: [.29, .13, .12], bilek: [.17, .145, .35], pYon: [0, -.12, 1], pUz: .13, pKal: .0185, rKol: [.058, .042, .03], kalca: [.1, -.12, .04], diz: [.17, .02, .42], ayak: [.13, -.46, .46], rBut: [.092, .06, .036], ayakUz: .17, ayakGen: .055, kafaBoy: .155, kafaDon: [.08, 0, 0],
      kafa: { goz: .14, gozX: .32, ara: .42, burun: 1.9, agiz: .26, cene: 1.25, kas: 1.5, kulak: 1.2, kafa: [.7, .7, .92], kafaY: .28, dudak: '#96664c', iris: { renk: '#4a3220', renk2: '#1c120a', kapak: '#a37a50', bebek: .36 } },
      kafaSonra: s => { s.elips([0, .52, -.28], [.78, .62, .9], { renk: '#2a211b', k: .05 }); s.elips([0, .1, -.72], [.56, .56, .44], { renk: '#2a211b', k: .1 }); s.elips([0, -.55, .7], [.24, .12, .16], { k: .1 }); } });
    kil(s, 70, (i, r) => { const a = r() * 6.28, h = .25 + r() * .75, R = Math.sqrt(1 - h * h); return [[Math.sin(a) * R * .115, .815 + h * .095, .085 + Math.cos(a) * R * .13], [Math.sin(a) * R, h, Math.cos(a) * R], .035 + .02 * r()]; }, { renk: '#2a211b', kemik: 'bas', kal: .016, k: .014, tohum: 31 });
    s.varsay({ renk: '#7a5236', kemik: 'kok', k: .04 }, () => { s.elips([0, -.1, .02], [.185, .13, .17]); s.ayna(x => s.zincir([[.09 * x, -.12, .02, .125], [.14 * x, -.03, .27, .098]], { ara: 3 })); });
  });
  // sürüngen
  s.icinde({ konum: [.3, -.22, -.03], donme: [0, 1.2, 0] }, () => { const Y = [0, 1, 2]; s.kemik('l', null, [0, .02, 0]); s.kemik('lboy', 'l', [0, .02, .38]); s.kemik('lbas', 'lboy', [0, -.05, .62]); s.kemik('lcene', 'lbas', [0, -.13, .64]);
    s.varsay({ renk: pul, k: .07 }, () => { s.zincir([[0, .0, -.42, .15], [0, .05, -.12, .215], [0, .04, .18, .2], [0, .02, .4, .14], [0, -.05, .62, .11]], { kemikler: ['l', 'l', 'l', 'lboy'], ara: 7 });
      s.zincir([[0, -.05, .6, .115], [0, -.1, .74, .11], [0, -.17, .9, .075], [0, -.2, .98, .055]], { kemikler: ['lbas'], ara: 5, k: .05 }); s.zincir([[0, -.17, .62, .07], [0, -.235, .8, .055], [0, -.27, .94, .036]], { kemikler: ['lcene'], ara: 4, k: .014, renk: '#b8b884' });
      const Q = [[0, .0, -.42, .15], [0, -.08, -.68, .095], [.06, -.2, -.92, .06], [.2, -.27, -1.12, .035], [.36, -.28, -1.24, .01]]; Y.forEach(i => s.kemik('lq' + i, i ? 'lq' + (i - 1) : 'l', Q[i].slice(0, 3))); s.zincir(Q, { kemikler: ['lq0', 'lq1', 'lq2'], ara: 6 });
      s.ayna((x, y) => { for (const [n, z, w] of [['on', .24, .02], ['ar', -.32, -.03]]) { s.kemik(n + y, 'l', [.15 * x, -.02, z]); s.zincir([[.13 * x, .0, z, .1], [.29 * x, -.08, z + w, .07], [.29 * x, -.3, z + .05, .045]], { kemikler: [n + y], ara: 5 }); for (let i = 0; i < 3; i++) s.kapsul([.29 * x, -.32, z + .05], [(.29 + (i - 1) * .055) * x, -.352, z + .15], .034, .02, { kemik: n + y, k: .02 }); }
        gozYap(s, [.082 * x, -.045, .73], .026, { on: [.95 * x, .25, .25], ara: .75, sis: 1.35, k: .02, ek: { renk: '#d0902c', renk2: '#5a300a', kapak: '#6f7c46', bebek: .7, yatik: .3 } }); s.elips([.03 * x, -.15, 1.0], [.012, .012, .015], { oy: true, k: .008 }); }); });
    for (let i = 0; i < 13; i++) { const t = i / 12, z = .66 - t * 1.25, y = .025 + .19 * Math.sin(Math.min(1, t * 1.25 + .12) * 2.7), h = .05 + .045 * Math.sin(t * 3.1); s.kapsul([0, y, z], [0, y + h + .05, z - .05], .038, .006, { renk: '#5a5232', k: .015, kemik: z > .5 ? 'lbas' : z > .32 ? 'lboy' : z > -.44 ? 'l' : 'lq0' }); } });
  // ot öbekleri
  for (const [X, Z, T] of [[1.12, .52, 3], [.92, .56, 5], [-.1, .56, 11], [-.95, .3, 13], [.3, -.5, 17]]) kil(s, 7, (i, r) => { const a = r() * 6.28; return [[X + Math.cos(a) * .05, -.62, Z + Math.sin(a) * .05], [Math.cos(a) * .5, 1, Math.sin(a) * .5], .1 + .1 * r()]; }, { renk: '#97a552', kemik: 'yer', kal: .016, k: .012, tohum: T });
  s.purus = (x, y, z) => y < -.58 ? .01 * gur(x * 7, 1, z * 7) + .004 * gur(x * 30, y * 30, z * 30) : x > -.05 ? .0045 * Math.abs(gur(x * 26, y * 26, z * 26)) : .0035 * gur(x * 14, y * 14, z * 14);
  s.boya = ([x, y, z], n, c, ao) => { const [r, g, b] = c; if (r < .26 && g < .22) { boyaKat(c, hex('#4a3a2c'), .3 * yum(.2, .7, gur(x * 40, y * 40, z * 40))); return; }
    if (Math.abs(r - g) < .05 && Math.abs(g - b) < .06) { boyaKat(c, hex('#4c4744'), .7 * yum(.0, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex('#8f9a5c'), .5 * yum(.6, .95, n[1]) * yum(.0, .4, gur(x * 8, y * 8, z * 8))); return; }
    if (y < -.57 && g > r) { boyaKat(c, hex('#a58a55'), .75 * yum(-.05, .4, fbm(x * 4, 2, z * 4))); boyaKat(c, hex('#4e5a30'), .5 * yum(.1, .5, gur(x * 18, 3, z * 18))); boyaKat(c, hex('#5e4630'), .9 * yum(.3, -.2, n[1])); return; }
    if (g > r) { boyaKat(c, hex('#cfca92'), .75 * yum(.0, -.7, n[1])); boyaKat(c, hex('#4f5c34'), .7 * yum(.05, .45, gur(x * 11, y * 11, z * 11)) * yum(-.5, .3, n[1])); boyaKat(c, hex('#3c4426'), .5 * yum(.6, .3, ao)); return; }
    boyaKat(c, hex('#6e4a30'), .5 * yum(.65, .3, ao) + .3 * yum(.1, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex('#dcb588'), .35 * yum(.3, .95, n[2])); };
};
