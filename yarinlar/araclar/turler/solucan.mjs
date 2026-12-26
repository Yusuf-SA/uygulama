import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Solucan: toprağa kıvrılmış uzun boru gövde; ucunda hâlâ insan yüzü, küçücük kollar, kuyrukta körelmiş iki ayak
export default s => { s.hucre = .027; s.esneme = .09; const ten = '#d9a27c'; s.sik = [{ konum: [.05, .68, .34], r: .2, hucre: .0108 }, { konum: [0, .32, .32], r: .24, hucre: .016 }, { konum: [-.86, -.7, -.3], r: .16, hucre: .017 }];
  const P = [[-.8, -.68, -.36, .085], [-.5, -.74, -.52, .135], [-.05, -.74, -.56, .175], [.42, -.72, -.34, .195], [.52, -.7, .1, .2], [.2, -.66, .4, .205], [-.2, -.42, .36, .205], [-.3, -.02, .1, .2], [-.16, .34, .02, .2], [.0, .6, .1, .195], [.04, .74, .24, .165]];
  s.kemik('kok', null, P[5].slice(0, 3)); s.kemik('u1', 'kok', P[6].slice(0, 3)); s.kemik('u2', 'u1', P[7].slice(0, 3)); s.kemik('u3', 'u2', P[8].slice(0, 3)); s.kemik('bas', 'u3', P[9].slice(0, 3));
  s.kemik('t1', 'kok', P[4].slice(0, 3)); s.kemik('t2', 't1', P[3].slice(0, 3)); s.kemik('t3', 't2', P[2].slice(0, 3)); s.kemik('t4', 't3', P[1].slice(0, 3));
  s.zincir(P, { renk: ten, k: .05, ara: 8, kemikler: ['t4', 't4', 't3', 't2', 't1', 'kok', 'u1', 'u2', 'u3', 'bas'] });
  s.icinde({ konum: [.05, .7, .24], olcek: .2, donme: [.12, .1, 0] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .22, .0], [.92, .86, .9], { k: .3 }); s.elips([0, -.3, .3], [.86, .5, .72], { k: .3 }); s.elips([0, -.62, .2], [.7, .36, .6], { k: .25 });
    s.ayna(x => { gozYap(s, [.37 * x, .2, .7], .165, { on: [.3 * x, .05, 1], ara: .72, sis: 1.3, ek: { renk: '#3a241a', renk2: '#120a08', kapak: '#b9805e', bebek: .62, ak: '#d8c4b0' } }); s.kapsul([.16 * x, .44, .82], [.56 * x, .5, .62], .06, .05, { k: .1 }); s.elips([.09 * x, -.04, 1.0], [.035, .06, .06], { oy: true, k: .03 }); });
    s.elips([0, .02, .9], [.17, .12, .12], { k: .1 });
    const A = (y, r, z = 0) => [-1, -.5, 0, .5, 1].map(t => [t * .56, -.3 + y - .1 * t * t, 1.0 + z - .3 * t * t, r]);
    s.zincir(A(.07, .07), { k: .05, renk: '#b8705c' }); s.zincir(A(-.09, .075), { k: .05, renk: '#b8705c' }); s.zincir(A(-.005, .055, .075), { oy: true, k: .04 }); }));
  // gövdeye yapışık küçük kollar
  s.kemik('kolL', 'u3', [.14, .36, .18]); s.kemik('kolR', 'u3', [-.24, .32, .18]);
  for (const [y, o, d, e] of [['L', [.12, .37, .14], [.24, .2, .3], [.16, .16, .44]], ['R', [-.26, .32, .14], [-.34, .14, .28], [-.24, .12, .43]]]) { s.zincir([[...o, .062], [...d, .046], [...e, .034]], { renk: ten, k: .05, kemikler: ['kol' + y], ara: 5 });
    for (let i = 0; i < 4; i++) { const q = (i - 1.5) * .03; s.zincir([[e[0] + q * .5, e[1], e[2], .024], [e[0] + q, e[1] - .02, e[2] + .06, .018], [e[0] + q * 1.2, e[1] - .06, e[2] + .09, .013]], { renk: ten, k: .012, kemikler: ['kol' + y], ara: 3 }); } }
  // kuyruk ucunda ayaklar
  for (const x of [1, -1]) { const a = [-.88, -.7, -.33 + x * .07]; s.zincir([[-.76, -.69, -.37 + x * .03, .06], [...a, .042], [-.98, -.75, -.3 + x * .12, .036]], { renk: ten, k: .05, kemikler: ['t4'], ara: 4 }); for (let i = 0; i < 3; i++) s.kapsul([-.97, -.755, -.3 + x * .12 + (i - 1) * .03], [-1.03, -.77, -.3 + x * .13 + (i - 1) * .042], .021, .015, { renk: ten, k: .01, kemik: 't4' }); }
  // boğum çizgileri gövde boyunca dizilir
  const E = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 7; j++) E.push(P[i].map((v, q) => v + (P[i + 1][q] - v) * j / 7)); const yol = (x, y, z) => { let m = 9, u = 0; for (let i = 0; i < E.length - 1; i++) { const a = E[i], b = E[i + 1], X = b[0] - a[0], Y = b[1] - a[1], Z = b[2] - a[2], q = Math.min(1, Math.max(0, ((x - a[0]) * X + (y - a[1]) * Y + (z - a[2]) * Z) / (X * X + Y * Y + Z * Z))), h = Math.hypot(x - a[0] - X * q, y - a[1] - Y * q, z - a[2] - Z * q); if (h < m) { m = h; u = i + q; } } return u; };
  s.purus = (x, y, z) => { const g = yum(.42, .2, y); return (g ? -.011 * g * yum(.25, 1, Math.abs(Math.cos(yol(x, y, z) * .95 + .4 * gur(x * 4, y * 4, z * 4)))) : 0) + .003 * gur(x * 15, y * 15, z * 15); };
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#8a4a34'), .75 * yum(.75, .3, ao)); boyaKat(c, hex('#f0c8a2'), .5 * yum(.2, .9, n[2] + .3 * n[1])); boyaKat(c, hex('#b9694c'), .45 * yum(.05, .5, fbm(x * 6, y * 6, z * 6))); if (y > .45) boyaKat(c, hex('#d98a70'), .35 * yum(.1, .5, gur(x * 9, y * 9, z * 9))); boyaKat(c, hex('#6e4a36'), .5 * yum(-.62, -.85, y) * yum(.2, -.6, n[1])); };
};
