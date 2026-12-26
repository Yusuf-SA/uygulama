import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
import { yuz } from '../yuz.mjs';
// Yassı İnsan: ezici kütle çekiminde dil balığı gibi yatmış; iki gözü de yukarı bakar
export default s => {
  s.hucre = .026; s.esneme = .08; s.sik = [{ konum: [.05, -.05, .5], r: .26, hucre: .014 }];
  s.kemik('kok', null, [0, -.2, -.1]); s.kemik('gogus', 'kok', [0, -.2, .15]); s.kemik('bas', 'gogus', [0, -.16, .42]);
  const ten = '#b7836f';
  s.varsay({ renk: ten, k: .16 }, () => {
    s.elips([0, -.24, -.3], [.52, .13, .45], { kemik: 'kok' }); s.elips([.05, -.23, .12], [.6, .16, .4], { kemik: 'gogus' }); s.elips([0, -.12, -.1], [.2, .12, .5], { kemik: 'kok' });
    s.ayna(x => { for (let i = 0; i < 5; i++) s.kapsul([.12 * x, -.1, .2 - i * .13], [.48 * x, -.2, .24 - i * .15], .03, .025, { kemik: i < 2 ? 'gogus' : 'kok', k: .06 }); });
  });
  const K = [['k1', 'gogus', [.5, -.22, .3], [.95, -.12, .42], [1.2, -.3, .75], .1], ['k2', 'gogus', [-.5, -.24, .25], [-.86, -.16, .3], [-1.08, -.32, .5], .075], ['k3', 'kok', [.42, -.26, -.5], [.78, -.2, -.66], [.98, -.33, -.95], .085], ['k4', 'kok', [-.42, -.26, -.5], [-.76, -.2, -.7], [-.92, -.33, -1.0], .085]];
  for (const [n, u, a, b, c, r] of K) { s.kemik(n + 'a', u, a); s.kemik(n + 'b', n + 'a', b); s.kemik(n + 'c', n + 'b', c); const w = Math.sign(a[0]);
    s.varsay({ renk: ten, k: .06 }, () => { s.kapsul(a, b, r * 1.25, r * .8, { kemik: n + 'a', k: .1 }); s.kapsul(b, c, r * .8, r * .55, { kemik: n + 'b' });
      for (let i = 0; i < 5; i++) { const A = (i - 2) * .38 + Math.atan2(c[0] - b[0], c[2] - b[2]), L = .24 * r / .085; s.zincir([[...c, r * .5], [c[0] + Math.sin(A) * L * .55, c[1] + .02, c[2] + Math.cos(A) * L * .55, r * .3], [c[0] + Math.sin(A) * L, c[1] - .03, c[2] + Math.cos(A) * L, r * .18]], { kemikler: [n + 'c'], k: .025, ara: 2 }); } }); }
  // yamuk yüz: yukarı dönük, bir gözü öbüründen büyük
  s.icinde({ konum: [.04, -.13, .62], olcek: .24, donme: [-.95, .1, .22] }, () => s.varsay({ kemik: 'bas', renk: '#c08d78' }, () => {
    s.elips([0, .3, -.1], [.95, .8, .5], { k: .3 }); s.elips([0, -.35, .1], [.75, .6, .45], { k: .3 });
    s.kapsul([.05, .1, .4], [.16, -.3, .52], .1, .13, { k: .14 }); s.kapsul([-.7, .42, .25], [.75, .52, .3], .1, .12, { k: .15 });
    for (const [x, y, g, d] of [[-.38, .12, .19, -.25], [.45, .2, .27, .15]]) { const c = [x, y, .33]; s.kure(c, g * 1.22, { k: .09 }); s.elips([x, y, .33 + g], [g * .92, g * .55, g * .8], { oy: true, k: .02, donme: [0, 0, d] }); s.goz(c, g, { ek: { renk: '#8a6a3a', renk2: '#2e1c0a', kapak: '#9b6c5a' } }); }
    s.zincir([[-.4, -.66, .38, .05], [-.1, -.58, .5, .08], [.2, -.66, .5, .085], [.55, -.52, .32, .05]], { k: .05, renk: '#94504a' }); s.zincir([[-.38, -.78, .36, .05], [0, -.8, .48, .09], [.5, -.68, .32, .05]], { k: .05, renk: '#94504a' }); s.zincir([[-.38, -.72, .47, .02], [0, -.69, .6, .028], [.52, -.6, .43, .02]], { oy: true, k: .02 });
  }));
  s.purus = (x, y, z) => .008 * Math.abs(gur(x * 9, y * 9, z * 9)) + (z > .45 ? 0 : .003 * gur(x * 24, y * 24, z * 24)) - .003;
  s.boya = ([x, y, z], n, c, ao) => { boyaKat(c, hex('#6e4a4c'), .65 * yum(.05, .45, fbm(x * 4, y * 4, z * 4))); boyaKat(c, hex('#e4bfa4'), .6 * yum(0, -.7, n[1])); boyaKat(c, hex('#d8a86c'), .5 * yum(.25, .5, gur(x * 11, y * 11, z * 11)) * yum(0, .6, n[1]) * yum(.5, .4, z)); };
};
