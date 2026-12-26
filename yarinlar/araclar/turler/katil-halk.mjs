import { insan } from '../insan.mjs';
import { gur, yum, boyaKat, hex } from '../yontu.mjs';
// Katil Halk: yırtıcıların torunu; hançer dişli, geniş şapkalı
export default s => { s.hucre = .024; const deri = '#5e2620', sap = '#2c1d18';
  insan(s, { ten: '#a56f50', rGog: [.2, .21, .14], omuz: [.23, .54, 0], dirsek: [.38, .24, -.06], bilek: [.42, -.04, .1], tirnak: '#e2d5b5', rKol: [.075, .055, .034], rBut: [.1, .066, .042], kafaBoy: .175, ayakUz: .2,
    kafa: { goz: .15, gozX: .34, gozZ: .72, ara: .42, burun: 1.1, agiz: .3, agizY: -.55, cene: 1.3, kas: 1.5, kulak: 1.3, kafa: [.74, .74, .92], dudak: '#7a4436', iris: { renk: '#d9a52a', renk2: '#5a2c08', kapak: '#83543c', bebek: .5, yatik: .4 } },
    kafaSonra: s => { s.elips([0, -.5, .72], [.3, .2, .26], { k: .15 }); s.ayna(x => { s.zincir([[.17 * x, -.5, .92, .055], [.18 * x, -.85, .98, .042], [.17 * x, -1.15, .92, .006]], { renk: '#efe6cf', k: .015 }); s.zincir([[.6 * x, -.1, .3, .1], [.62 * x, -.5, .25, .13], [.45 * x, -.85, .3, .06]], { renk: '#4a2a1c', k: .08 }); });
      s.elips([0, .78, -.1], [1.75, .12, 1.6], { renk: sap, k: .02 }); s.elips([0, 1.1, -.12], [.78, .5, .86], { renk: sap, k: .08 }); s.elips([0, 1.68, -.1], [.28, .2, .8], { oy: true, k: .2 }); s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .78, .9, -.12 + Math.cos(a) * .86, .06]; }), { renk: '#b8863a', k: .015, ara: 2 }); } });
  s.varsay({ renk: deri, k: .025 }, () => { s.elips([0, .4, 0], [.215, .225, .16], { kemik: 'gogus' }); s.elips([0, .1, 0], [.18, .2, .14], { kemik: 'kok' }); s.ayna((x, y) => { s.kapsul([.22 * x, .54, 0], [.31 * x, .38, -.03], .088, .08, { kemik: 'kol' + y }); s.kapsul([.1 * x, -.06, 0], [.13 * x, -.5, .05], .112, .085, { kemik: 'but' + y, renk: '#2f3138' }); s.kapsul([.13 * x, -.5, .05], [.13 * x, -.8, .0], .083, .066, { kemik: 'baldir' + y, renk: '#2f3138' }); s.kapsul([.13 * x, -.78, 0], [.13 * x, -.95, -.02], .068, .06, { kemik: 'ayak' + y, renk: sap }); s.kapsul([.13 * x, -.97, -.02], [.14 * x, -.99, .16], .058, .05, { kemik: 'ayak' + y, renk: sap, k: .04 }); }); });
  s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 6.283; return [Math.sin(a) * .19, .02, Math.cos(a) * .15, .03]; }), { renk: '#241a14', k: .012, ara: 2, kemikler: ['kok'] }); s.elips([0, .02, .175], [.05, .04, .02], { renk: '#c9a13b', k: .006, kemik: 'kok' });
  s.elips([0, .28, .26], [.02, .4, .2], { oy: true, k: .02 });
  s.purus = (x, y, z) => y < .64 ? .005 * gur(x * 10, y * 10, z * 10) + .002 * gur(x * 40, y * 40, z * 40) : 0;
  s.boya = ([x, y, z], n, c) => { boyaKat(c, hex('#8a6a4a'), .25 * yum(.2, .6, gur(x * 16, y * 16, z * 16)) * (c[0] < .4 ? 1 : 0)); };
};
