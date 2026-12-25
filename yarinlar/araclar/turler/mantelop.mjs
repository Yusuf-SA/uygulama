import { yuz } from '../yuz.mjs';
import { fbm, gur, yum, boyaKat, hex } from '../yontu.mjs';
// Mantelop: ince bacaklı otlak hayvanı bedeninde hüzünlü bir insan yüzü
export default s => {
  s.hucre = .026; s.sik = [{ konum: [0, 1.0, .98], r: .24, hucre: .0125 }]; s.esneme = .07;
  s.kemik('kok', null, [0, .1, -.4]); s.kemik('gogus', 'kok', [0, .14, .1]); s.kemik('boyun', 'gogus', [0, .3, .48]); s.kemik('boyun2', 'boyun', [0, .62, .68]); s.kemik('bas', 'boyun2', [0, .92, .8]);
  s.kemik('kuyruk', 'kok', [0, .2, -.86]);
  s.ayna((x, y) => {
    s.kemik('on1' + y, 'gogus', [.17 * x, .02, .36]); s.kemik('on2' + y, 'on1' + y, [.18 * x, -.38, .3]); s.kemik('on3' + y, 'on2' + y, [.17 * x, -.8, .33]);
    s.kemik('ar1' + y, 'kok', [.17 * x, .06, -.6]); s.kemik('ar2' + y, 'ar1' + y, [.2 * x, -.28, -.46]); s.kemik('ar3' + y, 'ar2' + y, [.19 * x, -.56, -.78]);
  });
  const ten = '#b9835c', tirnak = '#3b2a22', sac = '#3a241c';
  s.varsay({ renk: ten, k: .14, kemik: 'kok' }, () => {
    s.elips([0, .08, -.56], [.235, .27, .32]);
    s.elips([0, .05, -.18], [.21, .22, .4], { k: .2 });
    s.elips([0, .06, .26], [.235, .32, .34], { kemik: 'gogus', k: .2 });
    s.kapsul([0, .27, -.7], [0, .31, .3], .06, .1, { k: .16, kemik: 'gogus' });
    s.zincir([[0, .16, .4, .23], [0, .42, .58, .165], [0, .68, .7, .115], [0, .92, .78, .088]], { kemikler: ['gogus', 'boyun', 'boyun2'], k: .14 });
    s.ayna(x => s.kapsul([.05 * x, .24, .58], [.09 * x, .86, .78], .04, .03, { kemik: 'boyun', k: .06 }));
    s.ayna(x => { for (let i = 0; i < 5; i++) s.kapsul([.17 * x, .22, .22 - i * .11], [.15 * x, -.14, .3 - i * .12], .025, .02, { k: .06, kemik: i < 3 ? 'gogus' : 'kok' }); });
  });
  s.ayna((x, y) => s.varsay({ renk: ten, k: .07 }, () => {
    s.elips([.17 * x, .08, .36], [.1, .25, .17], { kemik: 'gogus', k: .1, donme: [.25, 0, 0] });
    s.kapsul([.18 * x, .0, .36], [.185 * x, -.38, .3], .1, .062, { kemik: 'on1' + y });
    s.kure([.185 * x, -.39, .31], .064, { kemik: 'on2' + y });
    s.kapsul([.185 * x, -.4, .3], [.175 * x, -.8, .33], .05, .034, { kemik: 'on2' + y });
    s.kapsul([.175 * x, -.8, .33], [.175 * x, -.92, .4], .042, .04, { kemik: 'on3' + y, k: .04 });
    s.elips([.17 * x, .02, -.58], [.13, .27, .23], { kemik: 'ar1' + y, k: .1 });
    s.kapsul([.18 * x, .0, -.56], [.2 * x, -.28, -.46], .14, .085, { kemik: 'ar1' + y });
    s.kapsul([.2 * x, -.28, -.46], [.19 * x, -.56, -.78], .085, .042, { kemik: 'ar2' + y });
    s.kapsul([.19 * x, -.55, -.8], [.185 * x, -.84, -.68], .042, .034, { kemik: 'ar3' + y, k: .05 });
    s.kapsul([.185 * x, -.84, -.68], [.185 * x, -.92, -.62], .04, .04, { kemik: 'ar3' + y, k: .04 });
    // iki parmaktan toynak
    for (const q of [-1, 1]) { s.elips([.175 * x + q * .024, -.965, .425], [.026, .05, .058], { kemik: 'on3' + y, k: .008, renk: tirnak, donme: [-.3, 0, 0] }); s.elips([.185 * x + q * .024, -.965, -.6], [.026, .05, .058], { kemik: 'ar3' + y, k: .008, renk: tirnak, donme: [-.3, 0, 0] }); }
  }));
  s.icinde({ konum: [0, 1.02, .9], olcek: .235, donme: [.1, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: '#c58d69' }, () => {
    yuz(s, { goz: .17, gozX: .37, gozZ: .7, ara: .46, burun: 1.1, agiz: .25, cene: 1.25, kas: .9, kulak: 0, kafa: [.72, .8, .92], dudak: '#95584a', iris: { renk: '#4a2f1a', renk2: '#170b05', kapak: '#9a6a50', bebek: .5 } });
    s.ayna(x => { s.kapsul([.62 * x, .15, -.25], [1.25 * x, .3, -.5], .12, .16, { k: .1 }); s.kapsul([1.2 * x, .29, -.48], [1.6 * x, .25, -.55], .15, .03, { k: .08 }); s.kapsul([.85 * x, .22, -.2], [1.45 * x, .29, -.42], .07, .05, { oy: true, k: .08 }); });
  }));
  // yele
  const r = (n => () => (n = n * 16807 % 2147483647) / 2147483647)(11);
  for (let i = 0; i < 34; i++) { const t = i / 33, a = (r() - .5) * 1.5, y = 1.2 - t * .85, z = .93 - .5 * t - .06 * Math.sin(t * 3), w = .07 + .09 * r(), u = .17 + .16 * r(), K = t < .3 ? 'bas' : t < .65 ? 'boyun2' : t < .85 ? 'boyun' : 'gogus';
    s.zincir([[a * .09, y, z - .02, .045], [a * .19, y - u * .1, z - .1 - w * .5, .034], [a * .24, y - u * .75, z - .12 - w, .022], [a * .26, y - u * 1.35, z - .09 - w, .006]], { kemikler: [K], renk: sac, k: .018, ara: 2 }); }
  s.zincir([[0, .22, -.84, .045], [0, .16, -.97, .035], [0, -.02, -1.04, .03]], { kemikler: ['kuyruk'], k: .05 });
  for (let i = 0; i < 7; i++) s.zincir([[0, .0, -1.03, .03], [(r() - .5) * .1, -.16, -1.08 + (r() - .5) * .08, .028], [(r() - .5) * .14, -.4 - r() * .1, -1.06 + (r() - .5) * .1, .005]], { kemikler: ['kuyruk'], renk: sac, k: .02, ara: 2 });
  s.purus = (x, y, z) => z > .82 && y > .85 ? 0 : .004 * gur(x * 16, y * 16, z * 16);
  s.boya = (p, n, c) => {
    const [x, y, z] = p; if (c[0] < .35) { boyaKat(c, hex('#6a4431'), .5 * yum(.1, .5, gur(x * 50, y * 8, z * 50))); return; }
    const yz = z > .84 && y > .82;
    if (!yz) {
      boyaKat(c, hex('#7a4a32'), .75 * yum(.12, .32, y - .15 * z) * yum(.62, .4, y));
      boyaKat(c, hex('#ead2b4'), .8 * yum(-.3, -.9, n[1]) * yum(-.35, -.1, y));
      const b = Math.sin(z * 26 + 2.4 * gur(x * 4, y * 4, z * 4) + y * 5); // sağrıda çizgiler
      boyaKat(c, hex('#5a3423'), .65 * yum(.35, .75, b) * yum(-.25, -.5, z) * yum(-.35, -.05, y));
      boyaKat(c, hex('#4a3026'), .8 * yum(-.5, -.85, y));
    } else boyaKat(c, hex('#a4553f'), .4 * yum(.09, .03, Math.hypot(x, y - .97, z - 1.12)) + .25 * yum(.07, .02, Math.hypot(Math.abs(x) - .09, y - .97, z - 1.03)));
    boyaKat(c, hex('#8d5a3e'), .3 * yum(.05, .5, fbm(x * 9, y * 9, z * 9)));
  };
};
