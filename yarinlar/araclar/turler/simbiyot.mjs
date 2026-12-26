import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Simbiyot: konağın başına oturmuş küçük canlı; iki lobu tepede, kolları şakaklarda, minik yüzü konağın alnına sarkar
export default s => { s.hucre = .028; s.esneme = .08; const ten = '#6d868f', sim = '#5f747b'; s.sik = [{ konum: [0, .15, .25], r: .55, hucre: .0175 }];
  s.kemik('gogus', null, [0, -.95, 0]); s.kemik('boyun', 'gogus', [0, -.7, 0]); s.kemik('bas', 'boyun', [0, -.2, 0]); s.kemik('sim', 'bas', [0, .4, 0]); s.kemik('simYuz', 'sim', [0, .42, .38]);
  s.varsay({ renk: ten, k: .14 }, () => { s.elips([0, -1.2, -.04], [.72, .34, .28], { kemik: 'gogus' }); s.ayna(x => { s.kure([.68 * x, -1.16, -.04], .2, { kemik: 'gogus' }); s.kapsul([.1 * x, -.42, -.02], [.24 * x, -.98, .06], .05, .06, { kemik: 'boyun', k: .1 }); }); s.zincir([[0, -1.05, -.04, .27], [0, -.7, -.02, .2], [0, -.25, -.04, .2]], { kemikler: ['boyun'] }); });
  s.elips([0, -2.0, 0], [2, .72, 1.6], { oy: true, k: .02 });
  s.icinde({ konum: [0, .12, .02], olcek: .46 }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .4, -.15], [.8, .72, .85], { k: .3 }); s.elips([0, -.15, .2], [.66, .5, .58], { k: .3 }); s.elips([0, -.62, .3], [.3, .24, .32], { k: .3 });
    s.ayna(x => { gozYap(s, [.42 * x, .16, .56], .155, { on: [.25 * x, -.02, .95], ara: .5, egim: .16 * x, ek: { renk: '#3a3a34', renk2: '#101010', kapak: '#8799a0', bebek: .5, ak: '#dfe6e2' } });
      s.kapsul([.62 * x, -.02, .42], [.3 * x, -.28, .66], .1, .1, { k: .12 }); s.zincir([[.5 * x, -.36, .5, .11], [.3 * x, -.52, .62, .1]], { k: .12 }); s.elips([.1 * x, -.18, .87], [.05, .1, .08], { oy: true, k: .03, donme: [0, 0, .3 * x] });
      s.zincir([[.78 * x, .12, -.1, .1], [.95 * x, .2, -.18, .08], [.98 * x, -.06, -.16, .07], [.82 * x, -.2, -.1, .05]], { k: .06 }); s.elips([.9 * x, .06, -.08], [.05, .1, .06], { oy: true, k: .04 }); });
    s.elips([0, -.12, .72], [.2, .22, .2], { k: .15 });
    const g = t => [t * .5, -.5 + .1 * t * t + .015 * Math.cos(t * 6), .82 - .3 * t * t]; const T = [-1, -.66, -.33, 0, .33, .66, 1]; s.zincir(T.map(t => [...g(t).map((v, i) => i === 1 ? v + .05 : v), .05]), { k: .05, ara: 3 }); s.zincir(T.map(t => [...g(t).map((v, i) => i === 1 ? v - .05 : v), .05]), { k: .05, ara: 3 }); s.zincir(T.map(t => [...g(t).map((v, i) => i === 2 ? v + .05 : v), .022]), { oy: true, k: .025, ara: 3 });
    // üstteki sürücü
    s.varsay({ renk: sim, kemik: 'sim', k: .1 }, () => {
      s.ayna((x, y) => { s.elips([.42 * x, .92, -.05], [.5, .42, .74], { k: .06 }); s.zincir([[.8 * x, .82, .12, .17], [.92 * x, .52, .22, .14], [.86 * x, .24, .3, .1]], { k: .07 }); // yana sarılan kol
        for (let i = 0; i < 4; i++) s.zincir([[.86 * x, .26, .3, .06], [(.8 - i * .05) * x, .12 + i * .06, .42 + i * .02, .042], [(.72 - i * .08) * x, .1 + i * .07, .5 + i * .025, .015]], { k: .025, ara: 3 }); });
      s.varsay({ kemik: 'simYuz', k: .08 }, () => { s.elips([0, .62, .62], [.44, .26, .26]); s.ayna(x => { s.elips([.32 * x, .5, .66], [.16, .13, .14]); s.kapsul([.1 * x, .66, .82], [.36 * x, .62, .72], .05, .05, { k: .05 }); gozYap(s, [.19 * x, .55, .84], .05, { ara: .55, sis: 1.3, k: .03, ek: { renk: '#2a2a28', renk2: '#0a0a0a', kapak: '#5f7076', bebek: .6 } }); });
        s.zincir([[0, .5, .8, .16], [0, .32, .88, .19], [0, .14, .88, .15], [0, .02, .84, .07]], { ara: 5 }); }); // oluklu minik burun
    }); }));
  s.purus = (x, y, z) => { const b = Math.abs(x) < .1 && y > .1 && y < .3 && z > .36 ? .006 * Math.sin(Math.atan2(x, .06) * 26) * yum(.3, .24, y) : 0; return b + .003 * gur(x * 17, y * 17, z * 17) + .006 * Math.abs(gur(x * 7, y * 7, z * 7)) * yum(.35, .5, y); };
  s.boya = ([x, y, z], n, c, ao) => { const S = c[0] < .44; boyaKat(c, hex(S ? '#4f6066' : '#6f8a94'), .6 * yum(.75, .4, ao) + .4 * yum(.0, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex(S ? '#8ea3a5' : '#a5bcc0'), .5 * yum(.5, .95, n[2]) * yum(.0, .4, gur(x * 5, y * 5, z * 5) + .3)); boyaKat(c, hex('#3f5058'), .7 * yum(.028, .008, Math.abs(x)) * yum(.42, .5, y)); };
};
