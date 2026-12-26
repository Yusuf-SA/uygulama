import { insan } from '../insan.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Avcı: öne eğik, benekli iri gövde; geriye yatık kulak boynuzları, kanca burun, ardına kadar açık dişli ağız, kancalı parmaklar
export default s => { s.hucre = .0205; const ten = '#c99a6c', boynuz = '#6a4a34', agiz = '#6a1f1c';
  insan(s, { ten, pel: [0, -.02, -.16], rPel: [.155, .15, .15], bel: [0, .2, -.07], rBel: [.135, .16, .12], gog: [0, .44, .08], rGog: [.19, .2, .165], boy: [0, .64, .24], rBoy: .095, bas: [0, .86, .42], omuz: [.225, .54, .12], dirsek: [.37, .2, .1], bilek: [.29, .2, .46], rKol: [.08, .056, .04], pYon: [0, .3, 1], parmak: 4, pUz: .17, pKal: .02, tirnak: '#3a2a20', kalca: [.1, -.1, -.16], diz: [.15, -.46, .08], ayak: [.14, -.82, -.2], rBut: [.13, .075, .045], ayakPar: 3, ayakUz: .25, ayakGen: .065, kafaBoy: .2, kafaDon: [-.12, 0, 0],
    kafa: s => { s.elips([0, .32, -.2], [.64, .6, .85], { k: .3 }); s.elips([0, -.05, .32], [.5, .48, .5], { k: .3 }); s.elips([0, -.2, .68], [.36, .2, .34], { k: .2 });
      s.zincir([[0, .34, .7, .09], [0, .22, .96, .12], [0, .04, 1.13, .115], [0, -.08, 1.08, .07]], { k: .12, ara: 5 }); // kanca burun
      s.ayna(x => { s.kapsul([.08 * x, .42, .76], [.56 * x, .46, .5], .1, .09, { k: .12 }); gozYap(s, [.33 * x, .22, .62], .135, { on: [.45 * x, .05, 1], ara: .62, egim: .25 * x, ek: { renk: '#d8a02c', renk2: '#6a3408', kapak: '#a87a52', bebek: .3, ak: '#efe2c4' } }); s.elips([.075 * x, -.04, 1.08], [.035, .05, .06], { oy: true, k: .03 });
        s.elips([.42 * x, -.12, .42], [.16, .13, .26], { k: .15 });
        // geriye savrulan kulak boynuzları
        s.zincir([[.42 * x, .5, -.3, .17], [.56 * x, .82, -.75, .14], [.62 * x, 1.0, -1.35, .09], [.6 * x, .92, -1.95, .012]], { k: .1, renkler: i => i > .7 ? boynuz : ten, ara: 5 }); s.zincir([[.5 * x, .28, -.42, .13], [.72 * x, .46, -.9, .1], [.78 * x, .48, -1.4, .012]], { k: .1, renkler: i => i > .8 ? boynuz : ten, ara: 5 }); });
      s.elips([0, -.48, .55], [.32, .24, .52], { oy: true, k: .08 });
      s.kemik('cene', 'bas', [0, -.2, .05]);
      s.ayna(x => s.zincir([[.42 * x, -.22, .06, .16], [.38 * x, -.62, .22, .14], [.26 * x, -.9, .55, .11], [.1 * x, -.96, .8, .1]], { k: .05, kemikler: ['cene'], ara: 5 })); s.elips([0, -.98, .74], [.2, .14, .16], { k: .1, kemik: 'cene' }); s.elips([0, -.86, .42], [.26, .06, .4], { k: .06, kemik: 'cene', renk: agiz }); s.zincir([[0, -.72, .15, .12], [0, -.72, .45, .13], [0, -.76, .68, .07]], { k: .03, kemikler: ['cene'], renk: '#b0524a' });
      // dişler
      for (let i = 0; i < 9; i++) { const t = (i - 4) / 4, z = 1.0 - .34 * t * t, kp = Math.abs(Math.abs(t) - .5) < .01; s.kapsul([t * .33, -.32, z - .06], [t * .32, -.46 - (kp ? .16 : 0), z - .04], .042, .008, { renk: '#efe3c6', k: .006 }); s.kapsul([t * .27, -.86, .86 - .28 * t * t], [t * .27, -.73 + (kp ? .1 : 0), .87 - .28 * t * t], .038, .008, { renk: '#efe3c6', k: .006, kemik: 'cene' }); } } });
  s.sik.at(-1).r = .26; s.sik.push({ konum: [0, .22, .62], r: .12, hucre: .019 });
  for (let i = 0; i < 9; i++) { const t = i / 8; s.elips([0, .1 + t * .56, -.21 + t * .2], [.035, .035, .03], { renk: ten, k: .06, kemik: t < .35 ? 'kok' : 'gogus' }); }
  s.purus = (x, y, z) => .004 * gur(x * 12, y * 12, z * 12) + .0025 * gur(x * 30, y * 30, z * 30);
  // benekler: her küçük hücrede rastgele kaymış bir nokta
  const O = .09, benek = (x, y, z) => { let m = 9; const a = Math.floor(x / O), b = Math.floor(y / O), e = Math.floor(z / O); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const r = q => .5 + .38 * gur((a + i) * 3.7 + q * 9.1, (b + j) * 5.3 + q, (e + k) * 4.1 - q); m = Math.min(m, Math.hypot(x - (a + i + r(1)) * O, y - (b + j + r(2)) * O, z - (e + k + r(3)) * O)); } return m; };
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] > .85) { boyaKat(c, hex('#9a7a4a'), .4 * yum(.8, .4, ao)); return; } const L = c[0]; if (L < .6) { boyaKat(c, hex('#2e1e18'), .5 * yum(.0, .5, gur(x * 30, y * 30, z * 9))); return; }
    if (y > .55 && y < .84 && z > .42 && Math.abs(x) < .07 && ao < .45) { boyaKat(c, hex(agiz), .85); return; }
    boyaKat(c, hex('#e6c396'), .6 * yum(.1, .9, n[2] - .3 * n[1]) ); boyaKat(c, hex('#8a5a3a'), .5 * yum(.0, .5, fbm(x * 5, y * 5, z * 5)) + .5 * yum(.65, .3, ao)); const arka = yum(.45, -.25, n[2] - .5 * n[1]) * yum(-.75, -.5, y); boyaKat(c, hex('#3c2418'), .85 * yum(.025, .015, benek(x, y, z)) * Math.max(arka, .55)); };
};
