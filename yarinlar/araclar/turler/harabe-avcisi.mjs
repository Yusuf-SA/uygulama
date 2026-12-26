import { insan, etek } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Harabe Avcısı: Yıldız İnsanlarının yıkıntılarından teknoloji söken, Gravitallerin atası
export default s => { s.hucre = .024; const kum = '#4c4a4a', met = '#a9763c';
  insan(s, { ten: '#b9a08a', boy: [0, .62, .04], bas: [0, .84, .12], rGog: [.16, .19, .12], omuz: [.2, .54, .0], dirsek: [.42, .28, .02], bilek: [.4, .14, .34], pYon: [0, -.25, 1], pUz: .2, pKal: .012, rKol: [.05, .036, .024], rBut: [.08, .05, .03], kafaBoy: .175, kafa: { goz: .18, gozX: .36, gozZ: .68, ara: .45, burun: .8, agiz: .2, cene: .9, kas: 1.3, kulak: 1, kafa: [.8, .92, 1.05], kafaY: .44, iris: { renk: '#9fb0b8', renk2: '#2c383e', kapak: '#977f6b', bebek: .3 } },
    kafaSonra: s => { s.varsay({ renk: met, k: .015 }, () => { s.zincir([[.8, .5, .1, .08], [.7, .75, .55, .07], [.35, .85, .82, .07], [-.35, .85, .82, .07], [-.7, .75, .55, .07], [-.8, .5, .1, .08]], {}); s.kapsul([.62, .32, .74], [.62, .32, 1.05], .16, .14); s.kapsul([.62, .7, .55], [.62, .35, .74], .05, .05); s.kure([.62, .32, 1.14], .1, { oy: true, k: .02 }); }); } });
  etek(s, { ust: .5, alt: -.72, r0: .16, r1: .25, renk: kum, yas: .75, kat: 7 }); s.varsay({ renk: kum, k: .03, kemik: 'gogus' }, () => { s.elips([0, .44, 0], [.2, .2, .145]); s.ayna((x, y) => s.kapsul([.19 * x, .54, 0], [.32 * x, .4, .01], .075, .06, { kemik: 'kol' + y })); s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .11, .63 - .04 * Math.cos(a), .02 + Math.cos(a) * .1, .04]; }), { ara: 2 }); });
  s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .2, .1, Math.cos(a) * .155, .028]; }), { renk: '#2a221c', k: .012, ara: 2, kemikler: ['kok'] }); for (const [x, z] of [[.16, .12], [-.14, .14], [.0, .19]]) s.elips([x, .05, z], [.05, .06, .03], { renk: met, k: .01, kemik: 'kok' });
  // bulduğu küre: Gravitallerin ilk habercisi
  s.kure([0, .2, .62], .13, { renk: '#26242a', k: .01, kemik: 'gogus' });
  s.isaret('kure', [0, .2, .62], 'gogus');
  s.purus = (x, y, z) => { const e = Math.hypot(x, y - .2, z - .62); if (e < .17) return -.008 * yum(.012, .004, Math.min(Math.abs(y - .2), Math.abs(x), Math.abs(Math.abs(y - .2) - .08))); return y < .62 && !(Math.abs(x) > .3) ? .006 * gur(x * 9, y * 3, z * 9) + .002 * gur(x * 36, y * 36, z * 36) : 0; };
  s.boya = ([x, y, z], n, c) => { const e = Math.hypot(x, y - .2, z - .62); if (e < .16) boyaKat(c, hex('#ff5a22'), yum(.012, .004, Math.min(Math.abs(y - .2), Math.abs(x), Math.abs(Math.abs(y - .2) - .08)))); else if (Math.abs(c[0] - c[2]) < .06) { boyaKat(c, hex('#7a5a40'), .5 * yum(-.4, -.75, y) + .3 * yum(.2, .6, gur(x * 8, y * 8, z * 8))); } };
};
