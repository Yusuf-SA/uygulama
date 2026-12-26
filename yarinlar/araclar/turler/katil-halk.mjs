import { yuz } from '../yuz.mjs';
import { kil } from '../insan.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Katil Halk: uzamış insan yüzü, çeneyi aşan kılıç dişler, sivri kulak, benekli boyun; dikişli geniş şapka, omuz örtüsü, pençesinde boynuz
export default s => { s.hucre = .038; s.esneme = .1; const ten = '#a99468', bez = '#c3b083', sap = '#6d5a3c', sac = '#2f261b'; s.sik = [{ konum: [0, .2, .42], r: .42, hucre: .023 }, { konum: [-.25, -.45, .72], r: .2, hucre: .018 }];
  s.kemik('gogus', null, [0, -.9, 0]); s.kemik('boyun', 'gogus', [0, -.5, -.02]); s.kemik('bas', 'boyun', [0, .0, .0]);
  s.zincir([[0, -.9, -.06, .27], [0, -.5, -.04, .225], [0, -.1, .0, .22], [0, .1, .02, .22]], { renk: ten, k: .1, kemikler: ['boyun'] });
  s.icinde({ konum: [0, .22, .05], olcek: .4, donme: [.02, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    yuz(s, { goz: .13, gozX: .34, gozZ: .74, ara: .5, burun: 1.9, agiz: .3, agizY: -.52, cene: 1.5, kas: 1.3, kulak: 0, kafa: [.72, .74, .92], dudak: '#8a6a48', iris: { renk: '#8a7a3a', renk2: '#2c240c', kapak: '#8c7850', bebek: .42 } });
    s.elips([0, -.4, .72], [.34, .3, .36], { k: .2 }); s.zincir([[-.32, -.5, .8, .1], [0, -.44, 1.05, .13], [.32, -.5, .8, .1]], { k: .1 }); s.zincir([[-.36, -.6, .84, .02], [0, -.6, 1.16, .03], [.36, -.6, .84, .02]], { oy: true, k: .03 }); // öne çıkık ağız
    s.zincir([[-.24, -.74, .82, .08], [0, -.75, 1.02, .1], [.24, -.74, .82, .08]], { k: .08, renk: '#8a6a48' });
    s.ayna(x => { s.zincir([[.27 * x, -.5, .95, .075], [.28 * x, -.8, 1.03, .062], [.27 * x, -1.15, 1.0, .042], [.25 * x, -1.42, .9, .005]], { renk: '#efe6cc', k: .015, ara: 5 });
      s.zincir([[.7 * x, -.12, -.1, .13], [.88 * x, .1, -.2, .15], [.98 * x, .3, -.32, .09], [1.02 * x, .5, -.42, .015]], { k: .08 }); s.zincir([[.8 * x, -.08, .0, .06], [.94 * x, .12, -.08, .09], [1.0 * x, .3, -.22, .04]], { oy: true, k: .06 }); // sivri kulak
      s.zincir([[.1 * x, -.85, .92, .07], [.12 * x, -1.15, .98, .055], [.05 * x, -1.5, .95, .035], [.1 * x, -1.75, 1.0, .005]], { k: .04, renk: '#4a3c28', ara: 5 }); });
    // şapka
    s.elips([0, .66, -.08], [1.72, .075, 1.72], { renk: sap, k: .12, donme: [.07, 0, 0] }); s.zincir(Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283; return [Math.sin(a) * 1.66, .66 + .2 * Math.sin(a) ** 2 - .07 * Math.cos(a), -.08 + Math.cos(a) * 1.66, .075]; }), { renk: sap, k: .2, ara: 2 });
    s.zincir([[0, .7, -.12, .74], [0, 1.0, -.14, .66], [0, 1.26, -.16, .56]], { renk: sap, k: .1 }); s.elips([0, 1.98, -.16], [.34, .3, .9], { oy: true, k: .3 }); s.zincir(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * 6.283; return [Math.sin(a) * .74, .72, -.12 + Math.cos(a) * .74, .05]; }), { renk: '#4a3a24', k: .02, ara: 2 });
  }));
  s.ayna(x => kil(s, 36, (i, r) => { const a = 1.5 + r() * 1.6, h = r(); return [[Math.sin(a) * (.27 + .02 * r()) * x, .44 - h * .36, .02 + Math.cos(a) * .32], [Math.sin(a) * .3 * x, -1, Math.cos(a) * .3], .16 + r() * .1]; }, { renk: sac, kemik: 'bas', kal: .034, k: .03, tohum: 19 }));
  // örtü: göğsü saran kat kat kumaş
  s.varsay({ renk: bez, kemik: 'gogus', k: .05 }, () => { s.elips([0, -1.15, -.06], [.86, .56, .48]); for (let j = 0; j < 4; j++) { const R = .3 + j * .14, y0 = -.57 - j * .125; s.zincir(Array.from({ length: 17 }, (_, i) => { const a = i / 16 * 6.283; return [Math.sin(a) * R * 1.12, y0 - .07 * Math.cos(a) * (1 + j * .3) + .02 * Math.sin(a * 5 + j), -.04 + Math.cos(a) * R * .92, .1]; }), { ara: 3, k: .1 }); } });
  s.elips([0, -1.95, 0], [2, .6, 1.6], { oy: true, k: .02 });
  // boynuz tutan pençeli el
  s.kemik('kolR', 'gogus', [-.55, -.98, .3]); s.kemik('elR', 'kolR', [-.36, -.6, .6]);
  s.zincir([[-.6, -1.1, .25, .15], [-.48, -.86, .46, .12], [-.36, -.6, .6, .075]], { renk: ten, k: .05, kemikler: ['kolR'] }); s.elips([-.34, -.52, .62], [.075, .1, .055], { renk: ten, k: .03, kemik: 'elR' });
  for (let i = 0; i < 4; i++) { const q = -.055 + i * .037; s.zincir([[-.34 + q, -.46, .62, .028], [-.35 + q * 1.4, -.36, .66, .025], [-.32 + q * 1.3, -.3, .74, .022], [-.27 + q, -.33, .8, .017]], { renk: ten, k: .012, kemikler: ['elR'], ara: 3 }); s.kapsul([-.27 + q, -.33, .8], [-.235 + q, -.4, .84], .015, .002, { renk: '#4a3a26', k: .004, kemik: 'elR' }); }
  s.zincir([[-.29, -.56, .66, .035], [-.22, -.5, .74, .028], [-.2, -.42, .8, .02]], { renk: ten, k: .015, kemikler: ['elR'], ara: 3 });
  s.zincir([[-.4, -.42, .74, .062], [-.24, -.52, .8, .062], [-.06, -.5, .86, .05], [.05, -.36, .88, .034], [.06, -.2, .86, .004]], { renk: '#4a3c2c', k: .012, kemikler: ['elR'], ara: 6 });
  s.purus = (x, y, z) => y > .3 && c0(x, y, z) ? .003 * gur(x * 26, y * 26, z * 26) : .004 * gur(x * 9, y * 9, z * 9); const c0 = (x, y) => y > .46;
  s.boya = ([x, y, z], n, c, ao) => { const L = c[0]; if (L > .82) { boyaKat(c, hex('#a08a5a'), .5 * yum(-.05, .1, y)); return; } if (L < .33) { boyaKat(c, hex('#6a5a40'), .35 * yum(.1, .6, gur(x * 50, y * 9, z * 50))); return; }
    if (Math.abs(L - .427) < .03 && y > .3) { boyaKat(c, hex('#3c3020'), .8 * yum(.012, .004, Math.abs(x + .1 * gur(3, y * 5, 1))) * yum(.5, .6, y) * yum(-.45, -.1, z) + .4 * yum(.1, .5, fbm(x * 5, y * 5, z * 5))); return; }
    if (y < .1 && L < .72) { const b = Math.hypot(x, z) > .15 ? gur(x * 17, y * 17, z * 17) : 0; boyaKat(c, hex('#5a4628'), .8 * yum(.32, .5, b) * yum(-.05, -.15, y - .2 * z)); } boyaKat(c, hex('#6e5836'), .45 * yum(.0, .5, fbm(x * 5, y * 5, z * 5)) + .45 * yum(.65, .35, ao)); boyaKat(c, hex('#e0cf9f'), .3 * yum(.5, .95, n[2])); };
};
