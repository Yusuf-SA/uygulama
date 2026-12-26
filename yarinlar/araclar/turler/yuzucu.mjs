import { yuz } from '../yuz.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Yüzücü: kolları yüzgeç, bacakları tek kuyruk olmuş
export default s => { s.hucre = .024; s.esneme = .07; s.sik = [{ konum: [0, .12, 1.0], r: .2, hucre: .0125 }]; const ten = '#6d8792';
  const G = [[0, .1, .84, .12], [0, .06, .6, .19], [0, .02, .25, .25], [0, 0, -.12, .22], [0, 0, -.48, .15], [0, .01, -.8, .09], [0, .02, -1.02, .055]], K = ['gogus', 'gogus', 'kok', 'k1', 'k2', 'k3'];
  s.kemik('kok', null, [0, 0, .1]); s.kemik('gogus', 'kok', [0, .03, .4]); s.kemik('bas', 'gogus', [0, .1, .8]); s.kemik('k1', 'kok', [0, 0, -.2]); s.kemik('k2', 'k1', [0, 0, -.52]); s.kemik('k3', 'k2', [0, .01, -.84]);
  s.zincir(G, { renk: ten, k: .06, kemikler: K });
  s.ayna((x, y) => { s.kemik('kol' + y, 'gogus', [.19 * x, -.02, .5]); s.kemik('el' + y, 'kol' + y, [.46 * x, -.14, .4]);
    s.varsay({ renk: ten, k: .05 }, () => { s.kapsul([.15 * x, 0, .5], [.46 * x, -.14, .4], .085, .06, { kemik: 'kol' + y, k: .09 }); for (let i = 0; i < 5; i++) { const a = .1 + i * .24; s.zincir([[.46 * x, -.14, .4, .045], [(.46 + .2 * Math.cos(a)) * x, -.2, .4 - .24 * Math.sin(a), .036], [(.46 + .4 * Math.cos(a)) * x, -.25, .4 - .46 * Math.sin(a), .014]], { kemikler: ['el' + y], k: .055, ara: 3 }); }
      for (let i = 0; i < 5; i++) { const a = -.15 + i * .3; s.zincir([[.02 * x, .02, -1.0, .045], [(.04 + .2 * Math.cos(a)) * x, .02, -1.06 - .18 * Math.sin(a), .032], [(.05 + .42 * Math.cos(a)) * x, .02, -1.1 - .38 * Math.sin(a), .012]], { kemikler: ['k3'], k: .05, ara: 3 }); } }); });
  s.zincir([[0, .22, .3, .04], [0, .36, .08, .03], [0, .38, -.06, .008]], { renk: ten, k: .1, kemikler: ['kok'] });
  s.icinde({ konum: [0, .14, .98], olcek: .19 }, () => s.varsay({ kemik: 'bas', renk: '#8fa3a6' }, () => { s.elips([0, .1, -.5], [.68, .66, .7], { k: .4 }); yuz(s, { goz: .23, gozX: .42, gozZ: .62, ara: .72, burun: .35, agiz: .26, cene: .6, kas: .6, kulak: 0, kafa: [.76, .74, .95], kafaY: .28, dudak: '#6d6f7a', iris: { renk: '#2f2a24', renk2: '#0c0a08', kapak: '#71858a', bebek: .75 } }); }));
  s.boya = ([x, y, z], n, c) => { boyaKat(c, hex('#dfe0d2'), .85 * yum(.0, -.5, n[1] + .25 * gur(x * 5, y * 5, z * 5))); boyaKat(c, hex('#2f4654'), .8 * yum(.1, .7, n[1] + .35 * gur(x * 6, y * 6, z * 6)) * yum(1, .75, z)); boyaKat(c, hex('#a9c0bd'), .55 * yum(.35, .6, gur(x * 14, y * 14, z * 14)) * yum(0, .5, n[1])); };
};
