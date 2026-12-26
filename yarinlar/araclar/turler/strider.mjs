import { yuz } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Uzunbacak: düşük kütle çekiminde ağaçlardan uzun, kırılgan
export default s => {
  s.hucre = .024; s.esneme = .05; s.sik = [{ konum: [0, 1.2, .6], r: .13, hucre: .0085 }];
  s.kemik('kok', null, [0, .55, -.2]); s.kemik('gogus', 'kok', [0, .6, .05]); s.kemik('boyun', 'gogus', [0, .7, .24]); s.kemik('boyun2', 'boyun', [0, .95, .42]); s.kemik('bas', 'boyun2', [0, 1.16, .52]);
  const ten = '#c9b08c', P = { on: [[.12, .56, .2], [.3, .0, .3], [.26, -1.0, .36]], ar: [[.1, .5, -.28], [.27, .02, -.2], [.24, -1.0, -.42]] };
  s.varsay({ renk: ten, k: .1, kemik: 'gogus' }, () => {
    s.elips([0, .58, .12], [.13, .15, .2]); s.elips([0, .56, -.14], [.1, .12, .24], { kemik: 'kok', k: .15 });
    s.zincir([[0, .62, .2, .1], [0, .78, .33, .05], [0, 1.0, .45, .04], [0, 1.18, .54, .04]], { kemikler: ['boyun', 'boyun2'], k: .08 });
    for (let i = 0; i < 6; i++) s.kure([0, .72 - i * .012, .16 - i * .085], .028, { k: .03, kemik: i < 2 ? 'gogus' : 'kok' });
  });
  s.ayna((x, y) => { for (const n in P) { const [a, b, c] = P[n].map(p => [p[0] * x, p[1], p[2]]), t = n === 'on' ? 'gogus' : 'kok';
    s.kemik(n + '1' + y, t, a); s.kemik(n + '2' + y, n + '1' + y, b); s.kemik(n + '3' + y, n + '2' + y, c);
    s.varsay({ renk: ten, k: .04 }, () => {
      s.zincir([[...a, .062], [(a[0] + b[0]) / 2 + .02 * x, .3, (a[2] + b[2]) / 2, .042], [...b, .032]], { kemikler: [n + '1' + y], k: .06 }); s.kure(b, .038, { kemik: n + '2' + y });
      s.zincir([[...b, .032], [b[0], b[1] - .3, b[2] * .8 + c[2] * .2, .03], [...c, .02]], { kemikler: [n + '2' + y] });
      for (const [q, w] of [[-.09, .1], [-.03, .16], [.035, .16], [.1, .09], [.0, -.09]]) s.zincir([[...c, .02], [c[0] + q * .6, c[1] - .035, c[2] + w * .5, .014], [c[0] + q, c[1] - .06, c[2] + w, .007]], { kemikler: [n + '3' + y], k: .014, ara: 2 });
    }); } });
  s.icinde({ konum: [0, 1.22, .6], olcek: .125 }, () => s.varsay({ kemik: 'bas', renk: '#d2b594' }, () => yuz(s, { goz: .2, gozX: .39, gozZ: .67, ara: .6, burun: .7, agiz: .17, cene: 1.2, kas: .6, kulak: 1.3, kafa: [.66, .85, .85], iris: { renk: '#6d7a45', renk2: '#22280f', kapak: '#a98d70', bebek: .45 } })));
  s.purus = (x, y, z) => y > 1.05 ? 0 : .003 * gur(x * 20, y * 9, z * 20);
  s.boya = ([x, y, z], n, c) => { boyaKat(c, hex('#7d8a5a'), .6 * yum(.0, .4, fbm(x * 5, y * 4, z * 5)) * yum(1.1, .9, y)); boyaKat(c, hex('#6d5138'), .7 * yum(-.6, -1, y) + .5 * yum(.5, .8, n[1]) * yum(1, .8, y)); };
};
