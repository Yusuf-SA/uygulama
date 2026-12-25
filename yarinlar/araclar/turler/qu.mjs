import { fbm, gur, yum, boyaKat, hex } from '../yontu.mjs';
// Qu: havada duran, böceği andıran ama etten bir beden; boğumlu kuyruk, ince kollar
export default s => {
  s.hucre = .024; s.sik = [{ konum: [0, .72, .3], r: .26, hucre: .015 }]; s.esneme = .05;
  s.kemik('govde', null, [0, .2, 0]); s.kemik('boyun', 'govde', [0, .42, .06]); s.kemik('bas', 'boyun', [0, .62, .16]);
  const kuy = [[0, -.02, -.06, .17], [0, -.3, -.16, .15], [0, -.58, -.18, .125], [0, -.84, -.08, .105], [0, -1.02, .12, .085], [0, -1.04, .36, .068], [0, -.9, .54, .052], [0, -.72, .56, .038], [0, -.62, .44, .024], [0, -.66, .34, .008]];
  for (let i = 0; i < 8; i++) s.kemik('ku' + i, i ? 'ku' + (i - 1) : 'govde', kuy[i].slice(0, 3));
  s.ayna((x, y) => { for (const [n, a] of [['a', 0], ['b', 1]]) {
    s.kemik(n + '1' + y, 'govde', [.15 * x, .28 - a * .18, .1]); s.kemik(n + '2' + y, n + '1' + y, [(.46 - a * .06) * x, .16 - a * .24, .22]); s.kemik(n + '3' + y, n + '2' + y, [(.4 - a * .12) * x, -.02 - a * .3, .56 - a * .08]); }
    s.isaret('kan1' + y, [.09 * x, .36, -.1], 'govde'); s.isaret('kan2' + y, [.09 * x, .2, -.15], 'govde'); });
  const ten = '#a9b08f', koyu = '#4d3b57';
  s.varsay({ renk: ten, k: .09, kemik: 'govde' }, () => {
    s.elips([0, .24, 0], [.2, .24, .2]); s.elips([0, .3, -.1], [.16, .17, .13]); s.elips([0, .06, .0], [.15, .16, .15]);
    s.ayna(x => { s.elips([.1 * x, .26, .11], [.09, .15, .08]); s.elips([.1 * x, .3, -.13], [.06, .13, .06]); });
    s.zincir([[0, .38, .02, .1], [0, .52, .09, .06], [0, .62, .16, .065]], { kemikler: ['boyun'], k: .07 });
    kuy.forEach((p, i) => { const q = kuy[i + 1]; if (!q) return; const K = 'ku' + Math.min(i, 7); // boğumlar
      for (let j = 0; j < 2; j++) { const t = j / 2, u = (j + 1) / 2, m = (a, w) => p[a] + (q[a] - p[a]) * w; s.kapsul([0, m(1, t), m(2, t)], [0, m(1, (t + u) / 2), m(2, (t + u) / 2)], m(3, t) * 1.03, m(3, u) * .9, { kemik: K, k: .022 }); } });
  });
  s.zincir([[0, -.6, .47, .02], [0, -.68, .36, .012], [0, -.76, .37, .003]], { kemikler: ['ku7'], renk: koyu, k: .02 });
  s.ayna((x, y) => { for (const [n, a] of [['a', 0], ['b', 1]]) s.varsay({ renk: ten, k: .035 }, () => {
    const o = [.15 * x, .28 - a * .18, .1], d = [(.46 - a * .06) * x, .16 - a * .24, .22], b = [(.4 - a * .12) * x, -.02 - a * .3, .56 - a * .08];
    s.kapsul(o, d, .06, .032, { kemik: n + '1' + y, k: .06 }); s.kure(d, .038, { kemik: n + '2' + y }); s.kapsul(d, b, .032, .02, { kemik: n + '2' + y });
    s.elips(b, [.034, .03, .045], { kemik: n + '3' + y });
    for (const [q, w, u] of [[-.06, .05, .2], [0, .07, .23], [.06, .04, .2], [.075 * -x, -.05, .12]]) s.zincir([[b[0], b[1], b[2], .02], [b[0] + q * .7, b[1] + w * .6, b[2] + u * .45, .015], [b[0] + q * 1.2, b[1] + w * .3, b[2] + u * .8, .013], [b[0] + q * 1.3, b[1] - w * 1.1, b[2] + u, .004]], { kemikler: [n + '3' + y], k: .012, ara: 3, renk: u < .15 ? ten : '#7d7a72' });
  }); });
  // baş: arkaya uzanan kafatası, yana bakan iki iri göz, gagamsı ağız
  s.icinde({ konum: [0, .72, .22], olcek: .22, donme: [.12, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: ten, k: .18 }, () => {
    s.elips([0, .22, -.15], [.6, .62, .85]); s.elips([0, .5, -.75], [.42, .42, .8], { k: .3, donme: [.4, 0, 0] });
    s.elips([0, -.2, .45], [.36, .42, .5]);
    s.zincir([[0, -.05, .7, .24], [0, -.24, 1.05, .16], [0, -.55, 1.28, .08], [0, -.8, 1.28, .02]], { renk: koyu, k: .12 });
    s.ayna(x => { s.zincir([[.2 * x, -.42, .55, .12], [.17 * x, -.72, .82, .08], [.05 * x, -.86, .98, .025]], { renk: koyu, k: .06 });
      s.kapsul([.18 * x, .5, .52], [.7 * x, .42, .1], .1, .12, { k: .14 });
      const c = [.5 * x, .1, .26], g = .36, on = [.78 * x, .06, .62], m = Math.hypot(...on), u = on.map(q => q / m);
      s.kure(c, g * 1.17, { k: .1 }); s.elips(c.map((q, i) => q + u[i] * g), [g * .92, g * .74, g * .92], { oy: true, k: .03 });
      s.goz(c, g, { on: u, ek: { renk: '#e2a53a', renk2: '#6a1f2c', bebek: .62, yatik: .35, ak: '#8c2f3a', kapak: '#7f8468', sinir: .3, aci: [1.25, 1.1] } });
      s.zincir([[.16 * x, .72, .3, .05], [.3 * x, 1.15, .5, .035], [.5 * x, 1.4, .2, .028], [.6 * x, 1.3, -.4, .012]], { k: .06, renk: koyu, ara: 5 }); });
  }));
  s.purus = (x, y, z) => .004 * gur(x * 18, y * 18, z * 18) + (y < -.02 && Math.abs(x) < .2 ? .003 * Math.sin(Math.atan2(x, .001 + Math.abs(z)) * 14) : 0);
  s.boya = (p, n, c, ao) => {
    const [x, y, z] = p;
    if (Math.abs(x) < .24 && y < .42) { boyaKat(c, hex('#5a3f63'), .75 * yum(.02, -.09, z) * yum(-.35, .1, y)); boyaKat(c, hex('#d9cf9e'), .55 * yum(.1, .2, z) * yum(-.1, .1, y)); }
    boyaKat(c, hex('#6b4b6e'), .75 * yum(.1, .45, fbm(x * 6 + 4, y * 6, z * 6)) * yum(.5, -.4, y) + .4 * yum(.8, .98, y));
    boyaKat(c, hex('#3c2c45'), .7 * yum(.75, .45, ao) * (y < 0 ? 1 : .4));
    boyaKat(c, hex('#d8d9b0'), .3 * yum(.15, .5, gur(x * 24, y * 24, z * 24)));
  };
};
