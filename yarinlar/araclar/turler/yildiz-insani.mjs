import { yuz } from '../yuz.mjs';
import { fbm, gur, yum, boyaKat, hex } from '../yontu.mjs';
// Yıldız İnsanı: kocaman kafatası, ince boyun, göğüs hizasında biten büst
export default s => {
  s.hucre = .03; s.sik = [{ konum: [0, .5, .5], r: .62, hucre: .0165 }];
  s.kemik('govde', null, [0, -1, 0]); s.kemik('boyun', 'govde', [0, -.62, -.08]); s.kemik('bas', 'boyun', [0, -.12, -.02]);
  const ten = '#c79a80', giysi = '#22303c';
  s.varsay({ kemik: 'govde', renk: giysi, k: .16 }, () => {
    s.elips([0, -1.4, -.06], [.6, .55, .32]);
    s.ayna(x => { s.kure([.6 * x, -1.16, -.1], .165); s.kapsul([.14 * x, -.9, -.1], [.58 * x, -1.1, -.1], .11, .13); s.kapsul([.62 * x, -1.2, -.1], [.68 * x, -1.9, -.08], .155, .13, { k: .1 }); s.elips([.24 * x, -1.32, .14], [.24, .2, .12]); });
    // dik yaka
    for (const [y, r, q] of [[-.86, .225, .05], [-.8, .205, .045], [-.74, .195, .04]]) s.zincir(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * Math.PI * 2; return [Math.sin(a) * r, y - .05 * Math.cos(a), -.09 + Math.cos(a) * r * .95, q]; }), { ara: 2, k: .025 });
    s.elips([0, -2.25, .1], [1.5, .72, 1.3], { oy: true, k: .015 });
  });
  s.varsay({ kemik: 'boyun', renk: ten, k: .1 }, () => {
    s.kapsul([0, -.95, -.1], [0, -.05, -.08], .155, .15);
    s.ayna(x => s.kapsul([.05 * x, -.82, .08], [.2 * x, -.12, -.1], .035, .05, { k: .08 }));
  });
  s.icinde({ konum: [0, .36, .02], olcek: .62 }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .85, -.32], [1.02, .95, 1.12], { k: .35 });
    s.ayna(x => s.elips([.55 * x, .95, -.35], [.55, .62, .8], { k: .3 }));
    yuz(s, { goz: .2, gozX: .37, gozZ: .66, ara: .46, burun: .55, agiz: .19, cene: .8, kas: .7, kulak: .85, yanak: .85, dudak: '#a4655a', iris: { renk: '#5f8fa8', renk2: '#1d3440', kapak: '#a87a66' } });
  }));
  s.purus = (x, y, z) => y > -.5 ? .006 * gur(x * 9, y * 9, z * 9) * yum(.7, 1.2, y) : y < -.7 ? -.012 * Math.max(yum(.012, .002, Math.abs(Math.abs(x) - .2 - .1 * (y + 1.2))), yum(.01, .002, Math.abs(x)) * yum(-.95, -1, y)) * yum(-.92, -1, y) * yum(0, .1, z) : 0;
  s.boya = (p, n, c, ao) => {
    const [x, y, z] = p;
    if (y < -.72 && c[2] > c[0]) {
      boyaKat(c, hex('#c9a45a'), yum(.03, .02, Math.abs(Math.abs(x) - .2 - .1 * (y + 1.2))) * yum(-.95, -1, y) * yum(0, .1, z) + yum(-.715, -.7, y - .05 * z));
      boyaKat(c, hex('#141d26'), yum(.25, .27, Math.abs(x) - .1 * (y + 1.2)) * .6);
    } else if (y > -.7) {
      boyaKat(c, hex('#b8604e'), .5 * yum(.25, .05, Math.hypot(x * .9, y - .17, z - .7)) + .22 * yum(.3, .1, Math.hypot(Math.abs(x) - .3, y - .2, z - .5)));
      const d = Math.abs(fbm(x * 2.2 + 3, y * 2.2, z * 2.2, 3)); // şakak damarları
      boyaKat(c, hex('#7d6f86'), .55 * yum(.035, .0, d) * yum(.55, .95, y));
      boyaKat(c, hex('#8f5e4a'), .35 * yum(.15, .5, fbm(x * 7, y * 7, z * 7)));
    }
  };
};
