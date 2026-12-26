import { yunus } from '../yunus.mjs';
import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Yüzücü: köpekbalığını andıran gri gövde, balık gözü, dişli geniş sırıtış; önünde kavuşan iki küçük yüzgeç kol
export default s => { s.agizY = u => .76 + .25 * (-.26 + .2 * Math.abs(u / 1.9) ** 1.6) + .03 + .015 * (1 - Math.cos(u)); s.hucre = .024; s.esneme = .07; const ten = '#6c7077'; s.sik = [{ konum: [0, .74, .22], r: .25, hucre: .0105 }];
  yunus(s, { ten });
  s.icinde({ konum: [0, .76, .12], olcek: .25, donme: [-.12, 0, 0] }, () => s.varsay({ kemik: 'bas', renk: ten }, () => {
    s.elips([0, .1, -.15], [.72, .72, .8], { k: .4 }); s.elips([0, -.1, .5], [.6, .5, .62], { k: .3 }); s.zincir([[0, .2, .8, .24], [0, .26, 1.08, .15], [0, .36, 1.2, .06]], { k: .15 }); // kalkık burun ucu
    s.elips([0, -.5, .45], [.5, .3, .5], { k: .2 });
    s.ayna(x => { gozYap(s, [.5 * x, .22, .42], .16, { on: [.8 * x, .1, .6], ara: .95, sis: 1.25, ek: { renk: '#c9c2a8', renk2: '#4a4538', kapak: '#6f7278', bebek: .42, ak: '#e8e4d4', aci: [1.35, 1.2] } }); s.elips([.1 * x, .24, 1.04], [.03, .04, .05], { oy: true, k: .03 }); s.kapsul([.4 * x, .5, .3], [.62 * x, .42, .22], .07, .07, { k: .1 }); });
    const g = t => [Math.sin(t) * .66, -.26 + .2 * Math.abs(t / 1.9) ** 1.6, .42 + Math.cos(t) * .72]; const T = Array.from({ length: 13 }, (_, i) => -1.9 + i / 12 * 3.8);
    s.zincir(T.map(t => [...g(t).map((v, i) => i === 1 ? v + .15 : v), .06]), { k: .06, ara: 2 }); s.zincir(T.map(t => [...g(t).map((v, i) => i === 1 ? v - .16 : v), .065]), { k: .06, ara: 2 });
    // diş şeridi dudakların arasını tümüyle doldurur; dişler boyayla ayrılır (oyuk açılırsa kenarı kırıntılanır)
    s.zincir(T.map(t => { const p = g(t); return [p[0] * .985, p[1], (p[2] - .42) * .985 + .42, .13]; }), { renk: '#fbf7ea', k: .004, ara: 3 });
  }));
  s.ayna((x, y) => { s.kemik('kol' + y, 'gogus', [.19 * x, .34, .06]); s.kemik('el' + y, 'kol' + y, [.27 * x, .22, .3]); s.varsay({ renk: ten, k: .05 }, () => { s.kapsul([.17 * x, .35, .04], [.27 * x, .22, .3], .085, .055, { kemik: 'kol' + y, k: .09 }); for (let i = 0; i < 4; i++) { const q = i / 3; s.zincir([[.27 * x, .22, .3, .042], [(.24 - .03 * q) * x, .26 - .1 * q, .45, .034], [(.17 - .02 * q) * x, .3 - .15 * q, .62 - .05 * q, .012]], { kemikler: ['el' + y], k: .04, ara: 3 }); } }); });
  s.purus = (x, y, z) => .0025 * gur(x * 16, y * 16, z * 16) * (y > .6 && z > .1 ? .3 : 1);
  s.boya = ([x, y, z], n, c, ao) => {
    const dis = yum(.62, .74, c[0]) * yum(.05, .12, z); let D = 0;
    if (dis > 0) { const u = Math.atan2(x, z - .21); D = Math.max(yum(.965, .995, Math.abs(Math.sin(u * 9))), yum(.0085, .003, Math.abs(y - s.agizY(u)))); }
    const ds = hex('#f4efdd'); boyaKat(ds, hex('#6d6258'), .75 * D);
    c.splice(0, 3, ...hex('#6c7077')); const f = gur(x * 6, y * 6, z * 6); boyaKat(c, hex('#4b4e55'), .8 * yum(.05, .7, -n[2] + .3 * f)); boyaKat(c, hex('#a9aba8'), .7 * yum(.2, .8, n[2] + .25 * f) * yum(-.8, -.4, y)); boyaKat(c, hex('#5d6068'), .4 * yum(.15, .5, fbm(x * 11, y * 5, z * 11)) + .5 * yum(-.7, -1, y)); boyaKat(c, hex('#3a2a2c'), .7 * yum(.5, .25, ao) * yum(.6, .65, y)); boyaKat(c, ds, dis); };
};
