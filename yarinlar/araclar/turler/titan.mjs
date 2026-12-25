import { yuz } from '../yuz.mjs';
import { fbm, gur, yum, kis, boyaKat, hex } from '../yontu.mjs';
// Titan: dev otçul; elleri ayak olmuş, alt dudağı hortuma dönüşmüş
export default s => {
  s.hucre = .031; s.sik = [{ konum: [0, .62, 1.22], r: .2, hucre: .011 }]; s.esneme = .1;
  s.kemik('kok', null, [0, 0, -.4]); s.kemik('gogus', 'kok', [0, .05, .1]); s.kemik('boyun', 'gogus', [0, .25, .72]); s.kemik('bas', 'boyun', [0, .6, 1.02]);
  s.kemik('d1', 'bas', [0, .36, 1.34]); s.kemik('d2', 'd1', [0, .1, 1.46]); s.kemik('d3', 'd2', [0, -.2, 1.47]); s.kemik('d4', 'd3', [0, -.46, 1.42]);
  s.ayna((x, y) => {
    s.kemik('on1' + y, 'gogus', [.34 * x, -.02, .5]); s.kemik('on2' + y, 'on1' + y, [.4 * x, -.48, .44]); s.kemik('on3' + y, 'on2' + y, [.4 * x, -.86, .5]);
    s.kemik('ar1' + y, 'kok', [.3 * x, -.1, -.62]); s.kemik('ar2' + y, 'ar1' + y, [.37 * x, -.5, -.5]); s.kemik('ar3' + y, 'ar2' + y, [.36 * x, -.86, -.66]);
  });
  const ten = '#8f7763';
  s.varsay({ renk: ten, k: .2, kemik: 'kok' }, () => {
    s.elips([0, .0, -.52], [.42, .42, .5], { k: .2 });
    s.elips([0, .02, .18], [.5, .5, .62], { kemik: 'gogus', k: .3 });
    s.kapsul([0, .4, -.45], [0, .5, .42], .1, .16, { kemik: 'gogus', k: .25 });
    s.zincir([[0, .28, .5, .34], [0, .42, .78, .25], [0, .58, 1.0, .19]], { kemikler: ['gogus', 'boyun'], k: .2 });
    s.ayna(x => s.kapsul([.06 * x, .6, .98], [.2 * x, .2, .7], .05, .06, { kemik: 'boyun', k: .1 }));
  });
  s.ayna((x, y) => {
    s.varsay({ renk: ten, k: .14 }, () => {
      s.elips([.36 * x, .05, .46], [.2, .32, .24], { kemik: 'gogus', k: .2 });
      s.kapsul([.36 * x, 0, .5], [.41 * x, -.48, .44], .2, .135, { kemik: 'on1' + y });
      s.kapsul([.41 * x, -.48, .44], [.4 * x, -.88, .5], .14, .115, { kemik: 'on2' + y });
      s.elips([.4 * x, -.95, .54], [.17, .1, .19], { kemik: 'on3' + y, k: .1 });
      s.kapsul([.27 * x, -.88, .5], [.24 * x, -.8, .56], .05, .03, { kemik: 'on3' + y, k: .06 }); // başparmak
      s.elips([.27 * x, -.06, -.58], [.23, .36, .32], { kemik: 'ar1' + y, k: .2 });
      s.kapsul([.3 * x, -.12, -.58], [.38 * x, -.5, -.48], .23, .15, { kemik: 'ar1' + y });
      s.kapsul([.38 * x, -.5, -.48], [.36 * x, -.86, -.66], .15, .11, { kemik: 'ar2' + y });
      s.elips([.36 * x, -.95, -.58], [.16, .1, .23], { kemik: 'ar3' + y, k: .1 });
    });
    for (let i = 0; i < 4; i++) { const a = (i - 1.5) * .42;
      s.elips([.4 * x + Math.sin(a) * .15, -.975, .54 + Math.cos(a) * .165], [.042, .052, .04], { kemik: 'on3' + y, k: .015, renk: '#4a3a2e' });
      s.elips([.36 * x + Math.sin(a) * .14, -.975, -.58 + Math.cos(a) * .2], [.038, .048, .045], { kemik: 'ar3' + y, k: .015, renk: '#4a3a2e' }); }
  });
  s.icinde({ konum: [0, .66, 1.12], olcek: .27, donme: [.12, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .1, -.5], [.68, .7, .8], { k: .4 });
    s.zincir([[0, 1.0, .1, .1], [0, .98, -.5, .16], [0, .6, -1.1, .2]], { k: .4 });
    s.ayna(x => { s.zincir([[.6 * x, .1, -.15, .1], [.95 * x, .12, -.3, .09], [1.12 * x, -.2, -.38, .1], [.98 * x, -.55, -.3, .05]], { k: .12 }); s.elips([.98 * x, -.12, -.2], [.1, .26, .12], { oy: true, k: .1 }); });
    yuz(s, { goz: .15, gozX: .36, gozZ: .73, ara: .5, burun: 1.3, agiz: .3, agizY: -.62, cene: .6, kas: 1.5, kulak: 0, kafa: [.76, .7, .9], kafaY: .25, dudak: '#7a5446', iris: { renk: '#5a3b1c', renk2: '#1c0f06', kapak: '#6d5747', bebek: .42 } });
  }));
  s.zincir([[0, .46, 1.3, .1], [0, .36, 1.4, .095], [0, .1, 1.49, .08], [0, -.2, 1.48, .066], [0, -.44, 1.43, .055], [0, -.58, 1.52, .042], [0, -.56, 1.6, .03]], { kemikler: ['d1', 'd1', 'd2', 'd3', 'd4', 'd4'], renk: '#95705e', k: .05, ara: 5 });
  // kaide
  s.varsay({ kemik: 'kok', boyasiz: false }, () => {});
  s.purus = (x, y, z) => {
    const b = yum(1.1, .8, z) * .7 + .3;
    const v = gur(x * 4, y * 4, z * 4) * 1.6, h = Math.abs(gur(x * 5 + v, y * 21 + v, z * 5)) * .6 + Math.abs(gur(x * 13, y * 34, z * 13 + v)) * .4; // enine deri kırışıkları
    const buk = yum(.25, .0, Math.abs(y + .48)) * yum(-.2, -.35, y); // diz ve dirsekte katlar
    const hal = z > 1.24 && y < .45 ? .006 * Math.sin(y * 95) * yum(.45, .3, y) : 0;
    return b * (.017 * h - .006 + .008 * gur(x * 3.5, y * 3.5, z * 3.5) + buk * .012 * Math.sin(y * 60 + 2 * v)) * (z > 1.02 && y > .45 ? .25 : 1) + hal;
  };
  s.boya = (p, n, c, ao) => {
    const [x, y, z] = p, f = fbm(x * 3, y * 3, z * 3);
    boyaKat(c, hex('#5e4a3d'), .75 * yum(.1, .7, n[1]) * yum(-.1, .3, y));
    boyaKat(c, hex('#b89a80'), .5 * yum(-.2, -.8, n[1]) + .35 * yum(.1, .5, f));
    boyaKat(c, hex('#4b3a31'), .5 * yum(-.6, -1, y) + .5 * yum(.1, -.4, f));
    boyaKat(c, hex('#a5695a'), .35 * yum(.3, .1, Math.hypot(x, y - .6, z - 1.35)));
  };
};
