import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Böcek Yüzlü: yana bakan yuvarlak gözler, aşağı doğru daralan zırh levhaları, uçta katlanmış ağız; yukarı açılan yelpaze başlık
export default s => { s.hucre = .03; s.esneme = .07; const ten = '#c79a7c', bas = '#6a2f28', bez = '#4a201c'; s.sik = [{ konum: [0, .05, .2], r: .52, hucre: .018 }];
  s.kemik('gogus', null, [0, -.95, 0]); s.kemik('boyun', 'gogus', [0, -.62, 0]); s.kemik('bas', 'boyun', [0, -.15, -.02]);
  s.zincir([[0, -.95, -.02, .24], [0, -.55, -.02, .17], [0, -.15, -.04, .17]], { renk: ten, k: .1, kemikler: ['boyun'] });
  s.varsay({ renk: ten, kemik: 'gogus', k: .1 }, () => { s.elips([0, -1.1, -.02], [.6, .3, .26]);  });
  s.varsay({ renk: bez, kemik: 'gogus', k: .02 }, () => { s.zincir([[-.62, -1.12, -.02, .16], [-.3, -.98, -.02, .235], [0, -.98, .0, .25], [.3, -.98, -.02, .235], [.62, -1.12, -.02, .16]], { k: .06 }); s.elips([0, -1.3, -.02], [.72, .36, .3], { k: .1 }); s.zincir(Array.from({ length: 15 }, (_, i) => { const a = i / 14 * 6.283; return [Math.sin(a) * .235, -.76 - .035 * Math.cos(a), -.02 + Math.cos(a) * .2, .04]; }), { ara: 2, k: .03 }); }); s.elips([0, -2.0, 0], [2, .65, 1.6], { oy: true, k: .02 });
  s.icinde({ konum: [0, .24, .02], olcek: .42 }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .25, -.15], [.74, .62, .78], { k: .3 }); s.zincir([[0, .2, .25, .52], [0, -.3, .4, .43], [0, -.85, .42, .33], [0, -1.35, .36, .22], [0, -1.75, .3, .08]], { k: .2, ara: 5 });
    s.ayna((x, y) => { gozYap(s, [.62 * x, .2, .36], .21, { on: [.55 * x, .04, .85], ara: .92, sis: 1.24, k: .08, ek: { renk: '#8a5a34', renk2: '#2a120a', kapak: '#a87a60', bebek: .46, ak: '#efe2cc', aci: [1.35, 1.2] } });
      // yüz zırhı: üst üste binen dar levhalar
      s.zincir([[.13 * x, .42, .6, .17], [.2 * x, .0, .68, .2], [.17 * x, -.42, .74, .18], [.06 * x, -.76, .78, .11]], { k: .1 }); s.zincir([[.46 * x, -.12, .42, .18], [.38 * x, -.55, .52, .18], [.24 * x, -.95, .6, .13]], { k: .1 });
      s.kemik('cene' + y, 'bas', [.34 * x, -.6, .3]); s.varsay({ kemik: 'cene' + y }, () => { s.zincir([[.4 * x, -.5, .3, .2], [.34 * x, -.95, .4, .21], [.2 * x, -1.38, .46, .15], [.05 * x, -1.74, .44, .03]], { k: .05, ara: 5 }); s.zincir([[.13 * x, -.86, .7, .13], [.11 * x, -1.2, .66, .11], [.03 * x, -1.52, .58, .045]], { k: .04, renk: '#a8705a', ara: 4 }); }); });
    s.kapsul([0, .3, .76], [0, -.6, .92], .035, .05, { k: .06 }); s.zincir([[0, -.95, .9, .025], [0, -1.6, .72, .02]], { oy: true, k: .02 });
    // başlık: rulo kenar, yukarı açılan yelpaze
    s.zincir(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * 6.283; return [Math.sin(a) * .74, .62 + .1 * Math.cos(a), -.12 + Math.cos(a) * .72, .13]; }), { renk: '#8a4a3a', k: .06, ara: 2 });
    const M = 34; for (let i = 0; i < M; i++) { const a = i / M * 6.283, q = Math.sin(a), c = Math.cos(a); s.zincir([[q * .6, .7, -.12 + c * .56, .12], [q * .74, 1.15, -.12 + c * .62, .1], [q * 1.12, 1.72 - .06 * c, -.12 + c * .72, .075]], { renk: bas, k: .05, ara: 3 }); } s.elips([0, 1.15, -.12], [.78, .5, .6], { renk: bas, k: .05 });
  }));
  s.purus = (x, y, z) => y > .56 ? .008 * Math.sin(Math.atan2(x, z + .05) * 42) * yum(.56, .66, y) : .003 * gur(x * 14, y * 14, z * 14);
  s.boya = ([x, y, z], n, c, ao) => { if (c[0] < .48) { boyaKat(c, hex('#a05a48'), y > .5 ? .6 * yum(.0, .8, Math.sin(Math.atan2(x, z + .05) * 42)) * yum(.8, .4, 1 - ao) : .2 * yum(.2, .6, gur(x * 9, y * 9, z * 9))); return; } boyaKat(c, hex('#8a4c3c'), .75 * yum(.72, .4, ao) + .35 * yum(.05, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex('#ecd0b2'), .45 * yum(.6, .95, n[2]) * yum(-.6, -.3, y)); boyaKat(c, hex('#7a3f34'), .5 * yum(.02, .0, Math.abs(fbm(x * 5, y * 3, z * 5, 3))) * yum(-.5, -.3, y)); };
};
