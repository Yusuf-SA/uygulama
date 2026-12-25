import { yuz } from '../yuz.mjs';
import { fbm, gur, yum, boyaKat, hex } from '../yontu.mjs';
// Asteromorf: beyni bedenini aşmış, uzuvları ince uzun parmaklara dönüşmüş
export default s => {
  s.hucre = .025; s.sik = [{ konum: [0, .02, .5], r: .24, hucre: .0145 }]; s.esneme = .06;
  s.kemik('bas', null, [0, .5, 0]); s.kemik('govde', 'bas', [0, -.16, .0]); s.kemik('kalca', 'govde', [0, -.62, -.04]);
  const U = { k: [[.13, -.3, .02], [.42, -.5, .16], [.52, -.92, .3]], u: [[.07, -.68, -.04], [.2, -.98, -.02], [.17, -1.36, -.14]] };
  const X = (p, x) => [p[0] * x, p[1], p[2]];
  s.ayna((x, y) => { for (const n in U) U[n].forEach((p, i) => s.kemik(n + (i + 1) + y, i ? n + i + y : n === 'k' ? 'govde' : 'kalca', X(p, x)));
    for (const n in U) for (let i = 0; i < 4; i++) { const b = U[n][2], a = (i - 1.5); s.kemik(`${n}p${i}${y}`, n + '3' + y, [(b[0] + a * .02) * x, b[1] - .04, b[2]]); s.kemik(`${n}q${i}${y}`, `${n}p${i}${y}`, [(b[0] + a * .075) * x, b[1] - .3, b[2] + .08]); } });
  const ten = '#b7a6b4', beyin = '#c39aa6';
  s.varsay({ renk: beyin, kemik: 'bas', k: .25 }, () => {
    s.ayna(x => { s.elips([.36 * x, .66, -.04], [.52, .56, .72]); s.elips([.42 * x, .42, -.36], [.36, .34, .36]); s.elips([.27 * x, .84, .26], [.38, .34, .4]); });
    s.elips([0, .22, -.42], [.34, .22, .28], { k: .1 });
  });
  s.icinde({ konum: [0, .04, .36], olcek: .25 }, () => s.varsay({ kemik: 'bas', renk: ten }, () =>
    yuz(s, { goz: .19, gozX: .4, gozZ: .66, ara: .5, burun: .35, agiz: .15, cene: .55, kas: .8, kulak: 0, yanak: .8, dudak: '#96707f', iris: { renk: '#cfd8e6', renk2: '#3c4a78', kapak: '#96848f', ak: '#2a2233', bebek: .3 } })));
  s.varsay({ renk: ten, k: .08, kemik: 'govde' }, () => {
    s.zincir([[0, .1, .08, .15], [0, -.14, .02, .085], [0, -.3, .0, .13], [0, -.48, -.02, .105], [0, -.68, -.04, .08]], { kemikler: ['bas', 'govde', 'govde', 'kalca'] });
    s.ayna(x => { for (let i = 0; i < 4; i++) s.zincir([[.02 * x, -.26 - i * .065, .12 - i * .008, .014], [.11 * x, -.25 - i * .07, .06, .016], [.1 * x, -.22 - i * .07, -.07, .012]], { k: .03 }); });
  });
  s.ayna((x, y) => { for (const n in U) { const [a, b, c] = U[n].map(p => X(p, x));
    s.varsay({ renk: ten, k: .04 }, () => {
      s.kapsul(a, b, .05, .03, { kemik: n + '1' + y, k: .07 }); s.kure(b, .036, { kemik: n + '2' + y }); s.kapsul(b, c, .03, .02, { kemik: n + '2' + y }); s.elips(c, [.04, .05, .028], { kemik: n + '3' + y });
      for (let i = 0; i < 4; i++) { const q = (i - 1.5) * x, u = i === 0 ? .7 : 1; s.zincir([[c[0] + q * .016, c[1] - .02, c[2], .017], [c[0] + q * .05, c[1] - .17 * u, c[2] + .05, .012], [c[0] + q * .075, c[1] - .3 * u, c[2] + .08, .014], [c[0] + q * .09, c[1] - .46 * u, c[2] + .05, .01], [c[0] + q * .08, c[1] - .6 * u, c[2] - .02, .004]], { kemikler: [`${n}p${i}${y}`, `${n}p${i}${y}`, `${n}q${i}${y}`], k: .012, ara: 3 }); }
    }); } });
  const kiv = (x, y, z) => { const a = Math.abs(x) + .02, v = gur(a * 2.6 + 3, y * 2.6, z * 2.6), w = gur(a * 2.6, y * 2.6 + 9, z * 2.6 + 4); return Math.sin(a * 17 + v * 6.5) * .5 + Math.sin(y * 13 + z * 15 + w * 7) * .5; };
  const bol = (x, y, z) => yum(.18, .42, y + yum(.2, .5, z) * -.12);
  s.purus = (x, y, z) => { const b = bol(x, y, z); return b ? b * (.03 * Math.sqrt(Math.abs(kiv(x, y, z))) - .012 - .035 * yum(.022, .0, Math.abs(x))) : .003 * gur(x * 20, y * 20, z * 20); };
  s.boya = (p, n, c, ao) => {
    const [x, y, z] = p, b = bol(x, y, z), q = Math.sqrt(Math.abs(kiv(x, y, z)));
    boyaKat(c, hex('#6a3f62'), b * .85 * yum(.55, .15, q)); boyaKat(c, hex('#e6c4c4'), b * .5 * yum(.7, 1, q));
    boyaKat(c, hex('#7b8fb5'), .5 * yum(.035, 0, Math.abs(fbm(x * 3, y * 3, z * 3 + 2, 3))));
    boyaKat(c, hex('#7a6880'), .6 * yum(-.5, -1.3, y)); boyaKat(c, hex('#5d3f5c'), .5 * yum(.6, .3, ao));
  };
};
