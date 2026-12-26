import { yunus } from '../yunus.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Alet Yetiştiren: burnu göğe bakan Yüzücü soyu; ensesinde püsküllü canlı, omzunda yaşayan koşum, elinde yetişmiş zıpkın
export default s => { s.hucre = .024; s.esneme = .06; const ten = '#7f898d', canli = '#d8d3c0'; s.sik = [{ konum: [0, .8, .16], r: .24, hucre: .013 }];
  yunus(s, { ten, bas: [0, .76, .08] });
  s.icinde({ konum: [0, .8, .1], olcek: .24, donme: [-.62, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .05, -.15], [.7, .66, .85], { k: .4 }); s.zincir([[0, -.02, .3, .52], [0, -.08, .8, .38], [0, -.05, 1.2, .25], [0, .02, 1.42, .13]], { k: .3 });
    s.ayna(x => { gozYap(s, [.5 * x, .2, .35], .14, { on: [.85 * x, .15, .5], ara: .6, ek: { renk: '#e4ecec', renk2: '#6a8088', kapak: '#8a9598', bebek: .3 } }); s.elips([.09 * x, .14, 1.46], [.035, .05, .05], { oy: true, k: .03 }); });
    const g = t => [Math.sin(t) * .52, -.22 + .1 * Math.abs(t / 1.8) ** 2, .35 + Math.cos(t) * 1.06]; s.zincir(Array.from({ length: 13 }, (_, i) => [...g(-1.7 + i / 12 * 3.4), .034]), { oy: true, k: .03, ara: 2 });
  }));
  // ensedeki solunum canlısı: yengeç gibi gövde, geriye dökülen dokunaçlar (ince uçlar tarayıcıda)
  s.varsay({ renk: canli, kemik: 'bas', k: .02 }, () => { s.elips([0, .97, -.12], [.075, .045, .09]); s.elips([0, .99, -.2], [.05, .04, .06]); s.ayna(x => { for (let i = 0; i < 3; i++) s.zincir([[.05 * x, .96, -.06 - i * .05, .018], [.13 * x, .95, -.05 - i * .06, .014], [.17 * x, .87, -.04 - i * .05, .008]], { ara: 3 }); }); });
  s.isaret('puskul', [0, .99, -.24], 'bas');
  s.ayna((x, y) => { s.kemik('kol' + y, 'gogus', [.19 * x, .36, .04]); s.kemik('onkol' + y, 'kol' + y, [.3 * x, .06, .14]); s.kemik('el' + y, 'onkol' + y, [.22 * x, .0, .38]);
    s.varsay({ renk: ten, k: .04 }, () => { s.zincir([[.18 * x, .36, .04, .085], [.27 * x, .2, .08, .07], [.3 * x, .06, .14, .05]], { kemikler: ['kol' + y], k: .08 }); s.kapsul([.3 * x, .06, .14], [.22 * x, .0, .38], .046, .03, { kemik: 'onkol' + y }); s.zincir([[.3 * x, .05, .12, .04], [.36 * x, -.06, .04, .03], [.38 * x, -.16, -.04, .006]], { kemikler: ['onkol' + y], k: .05 });
      for (const [a, w] of [[-.04, .02], [-.01, .045], [.03, .035]]) s.zincir([[.22 * x, .0, .38, .026], [(.21 + a) * x, .02 + w, .45, .017], [(.18 + a * .6) * x, -.0 + w, .5, .007]], { kemikler: ['el' + y], k: .015, ara: 3 }); });
    // omuzdan geçen yaşayan koşum
    s.varsay({ renk: canli, k: .025, kemik: 'gogus' }, () => { s.zincir(Array.from({ length: 12 }, (_, i) => { const a = i / 11 * 6.283; return [(.215 + .06 * Math.cos(a)) * x + .02 * x, .3 + .19 * Math.cos(a), .02 + .19 * Math.sin(a), .024]; }), { ara: 2 }); s.zincir([[.24 * x, .14, -.06, .03], [.24 * x, -.02, -.04, .085], [.2 * x, -.16, .0, .06], [.17 * x, -.26, .04, .01]], { ara: 4 }); }); });
  s.varsay({ renk: '#c9b98f', kemik: 'elL', k: .015 }, () => { s.zincir([[.3, -.3, .3, .02], [.22, .0, .44, .024], [.13, .3, .58, .02], [.05, .56, .7, .012], [.01, .72, .78, .002]], { ara: 5 }); s.elips([.24, -.08, .4], [.045, .08, .05], { k: .04 }); for (let i = 0; i < 3; i++) s.zincir([[.22 - i * .03, .02 + i * .1, .45 + i * .05, .012], [.3 - i * .02, .0 + i * .1, .5 + i * .05, .009], [.33 - i * .02, .06 + i * .1, .5 + i * .05, .003]], { ara: 3 }); });
  s.zincir([[-.22, .0, .42, .024], [-.26, -.14, .46, .024], [-.2, -.27, .44, .022], [-.09, -.27, .42, .019], [-.07, -.17, .42, .015], [-.13, -.15, .43, .007]], { renk: '#c9b98f', k: .015, ara: 5, kemikler: ['elR'] });
  s.purus = (x, y, z) => .0025 * gur(x * 15, y * 15, z * 15);
  s.boya = ([x, y, z], n, c, ao) => { const yas = c[0] > c[2] * 1.05; if (yas) { boyaKat(c, hex('#8a7a58'), .55 * yum(.1, .6, gur(x * 26, y * 26, z * 26)) + .5 * yum(.7, .4, ao)); return; } const f = gur(x * 6, y * 6, z * 6); boyaKat(c, hex('#46545c'), .75 * yum(.05, .7, -n[2] + .3 * f)); boyaKat(c, hex('#bcc4c2'), .6 * yum(.2, .8, n[2] + .25 * f)); boyaKat(c, hex('#74828a'), .4 * yum(.15, .5, fbm(x * 11, y * 6, z * 11))); };
};
