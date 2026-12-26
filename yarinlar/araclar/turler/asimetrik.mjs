import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Asimetrik: tırtıl gibi dizili dört çift bacak, dikilen gövde; bir yanda upuzun katlanmış kol, öbür yanda göğse bitişik pençe;
// uçurtma biçimli yüzde dikey ağız, iki göz aynı yanda, tepede tek kulak
export default s => { s.hucre = .026; s.esneme = .075; const ten = '#c9a585'; s.sik = [{ konum: [-.03, .86, .34], r: .25, hucre: .0118 }, { konum: [-.36, .28, .5], r: .2, hucre: .018 }, { konum: [.66, .86, .12], r: .2, hucre: .02 }];
  const G = [[0, -.4, -1.02, .13], [0, -.32, -.76, .2], [0, -.28, -.42, .225], [0, -.25, -.08, .225], [0, -.08, .2, .215], [0, .2, .26, .205], [.02, .46, .16, .205], [.0, .64, .16, .12]];
  s.kemik('kok', null, [0, -.26, -.08]); s.kemik('gogus', 'kok', [0, .0, .22]); s.kemik('ust', 'gogus', [.01, .3, .24]); s.kemik('boyun', 'ust', [0, .62, .16]); s.kemik('bas', 'boyun', [-.02, .74, .2]); s.kemik('b1', 'kok', [0, -.28, -.42]); s.kemik('b2', 'b1', [0, -.32, -.76]);
  s.zincir(G, { renk: ten, k: .06, ara: 8, kemikler: ['b2', 'b1', 'kok', 'kok', 'gogus', 'ust', 'boyun'] });
  // gövde halkaları ve bacaklar
  [[.06, 'kok'], [-.28, 'kok'], [-.6, 'b1'], [-.9, 'b2']].forEach(([z, u], i) => { s.elips([0, -.28 - i * .02, z], [.235 - i * .015, .2, .15], { renk: ten, k: .05, kemik: u }); s.ayna((x, y) => { const a = i + y; s.kemik('ba' + a, u, [.17 * x, -.32, z]); s.kemik('bb' + a, 'ba' + a, [.43 * x, -.4, z + .02]);
    s.varsay({ renk: ten }, () => { s.zincir([[.14 * x, -.31, z, .1], [.3 * x, -.32, z + .01, .075], [.43 * x, -.4, z + .02, .052]], { kemikler: ['ba' + a], k: .07, ara: 5 }); s.zincir([[.43 * x, -.4, z + .02, .052], [.47 * x, -.58, z - .02, .048], [.48 * x, -.8, z, .03]], { kemikler: ['bb' + a], k: .03, ara: 5 }); s.kapsul([.48 * x, -.83, z - .02], [.5 * x, -.86, z + .1], .035, .034, { kemik: 'bb' + a, k: .03 }); for (let q = 0; q < 3; q++) s.kapsul([(.48 + q * .02) * x, -.86, z + .1], [(.465 + q * .036) * x, -.872, z + .16], .026, .02, { kemik: 'bb' + a, k: .01 }); }); }); });
  // uzun kol: omuzdan yukarı, dirsekten aşağı katlanır, upuzun parmaklar sarkar
  s.kemik('kol', 'ust', [.2, .48, .14]); s.kemik('onkol', 'kol', [.42, 1.28, -.02]); s.kemik('el', 'onkol', [.68, .92, .14]);
  s.varsay({ renk: ten, k: .05 }, () => { s.elips([.18, .47, .13], [.13, .12, .13], { kemik: 'ust', k: .08 }); s.zincir([[.2, .48, .14, .085], [.31, .62, .08, .07], [.35, .95, .0, .056], [.42, 1.28, -.02, .046]], { kemikler: ['kol'], ara: 6 }); s.zincir([[.42, 1.28, -.02, .048], [.52, 1.16, .05, .046], [.68, .92, .14, .036]], { kemikler: ['onkol'], ara: 6 }); s.elips([.72, .85, .16], [.05, .075, .045], { kemik: 'el', k: .03, donme: [0, 0, .4] }); });
  for (let i = 0; i < 5; i++) { const q = (i - 2) * .045, L = .34 - Math.abs(i - 2) * .035; s.zincir([[.74 + q * .5, .82, .17 + q * .4, .026], [.8 + q * 1.3, .82 - L * .4, .23 + q * .7, .021], [.79 + q * 1.4, .82 - L * .8, .25 + q * .6, .018], [.75 + q * 1.2, .82 - L * 1.15, .22 + q * .5, .008]], { renk: ten, k: .012, kemikler: ['el'], ara: 4 }); }
  // göğse bitişik iri pençe
  s.kemik('pen', 'ust', [-.16, .4, .28]); s.varsay({ renk: ten, kemik: 'pen', k: .06 }, () => { s.elips([-.2, .4, .3], [.15, .15, .13]); s.elips([-.29, .34, .4], [.12, .13, .09]); });
  for (let i = 0; i < 5; i++) { const t = i / 4, a = [-.4 + t * .24, .32 - t * .07, .44 + t * .02]; s.zincir([[...a, .045], [a[0] - .07 + t * .05, a[1] - .1, a[2] + .1, .036], [a[0] - .08 + t * .07, a[1] - .23, a[2] + .1, .028]], { renk: ten, k: .02, kemikler: ['pen'], ara: 4 }); s.kapsul([a[0] - .08 + t * .07, a[1] - .23, a[2] + .1], [a[0] - .07 + t * .07, a[1] - .31, a[2] + .06], .024, .003, { renk: '#4a3830', k: .006, kemik: 'pen' }); }
  s.icinde({ konum: [-.03, .86, .24], olcek: .21, donme: [.06, 0, .1] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .05, .0], [.8, .78, .55], { k: .3 }); s.zincir([[0, -.3, .1, .5], [.05, -.85, .2, .24]], { k: .25 }); s.zincir([[-.4, .2, .05, .42], [-.95, .32, .0, .24], [-1.35, .42, -.05, .1]], { k: .2, ara: 5 }); s.zincir([[.4, .25, .05, .42], [.95, .36, .0, .22], [1.28, .5, -.05, .08]], { k: .2, ara: 5 });
    s.elips([0, .1, .42], [.62, .74, .24], { k: .16 });
    // başlık kıvrımı ve tepedeki kulak
    s.zincir([[-1.0, .5, .0, .12], [-.55, .84, .06, .15], [0, .95, .08, .16], [.55, .86, .06, .15], [.95, .55, .0, .12]], { k: .09, ara: 5 }); s.kure([0, 1.26, .06], .25, { k: .08 }); s.elips([.0, 1.28, .3], [.1, .12, .12], { oy: true, k: .06 });
    // dikey ağız
    for (const x of [-1, 1]) s.zincir([[-.08, .66, .62, .04], [-.08 + .13 * x, .34, .72, .075], [-.08 + .15 * x, -.05, .74, .085], [-.08 + .1 * x, -.45, .66, .06], [-.06, -.68, .56, .03]], { k: .05, renk: '#a86a58', ara: 5 });
    s.elips([-.08, -.02, .78], [.09, .56, .18], { oy: true, k: .025 }); for (let i = 0; i < 6; i++) { const y = .34 - i * .14, w = .12; for (const x of [-1, 1]) s.kapsul([-.08 + x * w, y + x * .02, .69], [-.08 + x * .03, y + x * .02, .72], .058, .035, { renk: '#ece0c4', k: .006 }); }
    // iki göz de sağ yanda, üst üste; burun delikleri kenarda
    gozYap(s, [.46, .3, .56], .125, { on: [.35, .12, 1], ara: .78, sis: 1.32, ek: { renk: '#7a5a34', renk2: '#241408', kapak: '#a88468', bebek: .42 } }); gozYap(s, [.4, -.26, .54], .155, { on: [.35, -.15, 1], ara: .8, sis: 1.32, ek: { renk: '#7a5a34', renk2: '#241408', kapak: '#a88468', bebek: .42 } });
    for (const [x, y] of [[.76, .2], [.8, .34]]) s.elips([x, y, .38], [.035, .045, .09], { oy: true, k: .03 }); s.zincir([[-.42, .55, .5, .05], [-.55, .1, .5, .07], [-.36, -.4, .5, .05]], { k: .09 }); }));
  s.purus = (x, y, z) => .005 * gur(x * 11, y * 11, z * 11) + .0025 * gur(x * 30, y * 30, z * 30);
  s.boya = ([x, y, z], n, c, ao) => { if (c[2] > .72 && y > .6) { boyaKat(c, hex('#7a5a40'), .6 * yum(.6, .2, ao)); return; } if (c[0] < .5) return; boyaKat(c, hex('#6a4434'), .75 * yum(.75, .3, ao)); boyaKat(c, hex('#ecd0b0'), .55 * yum(.2, .95, n[2] + .3 * n[1])); boyaKat(c, hex('#a86e58'), .5 * yum(.0, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex('#8a7a58'), .4 * yum(.2, -.6, z) * yum(-.2, .5, gur(x * 7, y * 7, z * 7))); boyaKat(c, hex('#b5604c'), .4 * yum(-.62, -.86, y)); };
};
