import { yuz } from '../yuz.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Yılan İnsan: yeraltı solucanlarının torunu, tek çift koldan başka uzvu kalmamış
export default s => {
  s.hucre = .026; s.esneme = .06; s.sik = [{ konum: [0, .78, .3], r: .2, hucre: .012 }];
  const Y = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = t * 12.2 + .3, r = .62 - .1 * Math.floor(a / 6.283) - .06 * t; Y.push([Math.sin(a) * r, -.98 + .16 * a / 6.283 + (a / 6.283 > 1 ? .04 : 0), Math.cos(a) * r, .03 + .1 * Math.min(1, t * 2.2)]); }
  const e = Y.at(-1), U = [[e[0] * .55, -.5, e[2] * .5 - .1, .135], [0, -.2, -.22, .135], [0, .12, -.12, .14], [0, .38, .0, .13], [0, .58, .08, .085], [0, .72, .16, .075]];
  s.kemik('kok', null, [0, -.8, 0]); ['g1', 'g2', 'g3', 'boyun', 'bas'].forEach((k, i) => s.kemik(k, i ? ['g1', 'g2', 'g3', 'boyun'][i - 1] : 'kok', U[i + (i === 4 ? 1 : 1)].slice(0, 3).map((v, q) => i === 4 ? [0, .74, .18][q] : v)));
  const ten = '#b98d7c';
  s.zincir(Y, { renk: ten, k: .02, kemikler: ['kok'], ara: 3 });
  s.zincir([Y.at(-2), e, ...U], { renk: ten, k: .05, kemikler: ['kok', 'kok', 'g1', 'g2', 'g3', 'boyun', 'boyun'] });
  s.ayna((x, y) => { s.kemik('kol' + y, 'g3', [.12 * x, .4, .02]); s.kemik('onkol' + y, 'kol' + y, [.33 * x, .2, .1]); s.kemik('el' + y, 'onkol' + y, [.24 * x, .16, .36]);
    s.varsay({ renk: ten, k: .04 }, () => { s.kapsul([.1 * x, .4, .02], [.33 * x, .2, .1], .055, .034, { kemik: 'kol' + y, k: .07 }); s.kapsul([.33 * x, .2, .1], [.24 * x, .16, .36], .034, .022, { kemik: 'onkol' + y });
      for (const [q, w] of [[-.05, .02], [-.015, .045], [.02, .045], [.05, .01]]) s.zincir([[.24 * x, .16, .36, .02], [(.24 + q) * x, .17 + w, .42, .014], [(.24 + q * 1.4) * x, .13 + w, .5, .006]], { kemikler: ['el' + y], k: .012, ara: 2 }); }); });
  s.icinde({ konum: [0, .8, .22], olcek: .175, donme: [.06, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: '#c39a86' }, () => { s.elips([0, .1, -.6], [.5, .55, .8], { k: .4 }); yuz(s, { goz: .19, gozX: .42, gozZ: .66, ara: .5, burun: .3, agiz: .34, cene: .55, kas: 1, kulak: 0, kafa: [.76, .66, .95], kafaY: .25, iris: { renk: '#8fa04a', renk2: '#2c3414', kapak: '#9b7363', yatik: .4, bebek: .6 } }); }));
  s.purus = (x, y, z) => y > .62 ? 0 : .004 * Math.sin((y < -.55 ? Math.atan2(x, z) * 34 : y * 78)) + .003 * gur(x * 14, y * 14, z * 14);
  s.boya = ([x, y, z], n, c, ao) => { const a = y < -.55 ? Math.atan2(x, z) * 7 + y * 6 : y * 17; if (y < .6) { boyaKat(c, hex('#5e3b42'), .75 * yum(.2, .7, Math.sin(a) + .5 * gur(x * 7, y * 7, z * 7)) * yum(.5, -.3, n[2] * (y > -.5 ? 1 : 0))); boyaKat(c, hex('#ead0b4'), .55 * yum(.4, .9, n[2]) * yum(-.6, -.3, y) * yum(.16, .05, Math.abs(x))); } };
};
