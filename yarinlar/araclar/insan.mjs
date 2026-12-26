import { yuz } from './yuz.mjs';
// İki kol iki bacak üstüne kurulu türlerin ortak bedeni. Ölçüler türden türe değişir, kemik adları aynı kalır:
// kok, gogus, boyun, bas, kol/onkol/el + L/R, but/baldir/ayak + L/R
export function insan(s, a = {}) {
  const o = { ten: '#c08a6c', k: .1, pel: [0, 0, 0], bel: [0, .2, 0], gog: [0, .42, 0], boy: [0, .62, 0], bas: [0, .84, .05],
    omuz: [.2, .54, 0], dirsek: [.34, .22, -.03], bilek: [.38, -.08, .08], kalca: [.1, -.06, 0], diz: [.13, -.5, .06], ayak: [.13, -.94, -.03],
    rPel: [.15, .13, .11], rBel: [.12, .12, .09], rGog: [.18, .2, .13], rBoy: .055, rKol: [.062, .045, .028], rBut: [.09, .058, .034],
    parmak: 4, pUz: .16, pKal: .014, pYon: [0, -1, .25], ayakUz: .17, ayakGen: .05, ayakPar: 0, tirnak: null, kafa: {}, kafaBoy: .17, kafaDon: [.05, 0, 0], ...a };
  const X = (p, x) => [p[0] * x, p[1], p[2]], ar = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
  s.kemik('kok', null, o.pel); s.kemik('gogus', 'kok', o.bel); s.kemik('boyun', 'gogus', o.boy); s.kemik('bas', 'boyun', ar(o.boy, o.bas, .7));
  s.varsay({ renk: o.ten, k: o.k }, () => {
    s.elips(o.pel, o.rPel, { kemik: 'kok' }); s.elips(o.bel, o.rBel, { kemik: 'gogus', k: o.k * 1.4 }); s.elips(o.gog, o.rGog, { kemik: 'gogus', k: o.k * 1.4 });
    s.kapsul(ar(o.gog, o.boy, .6), o.boy, o.rBoy * 1.5, o.rBoy, { kemik: 'gogus' }); s.kapsul(o.boy, ar(o.boy, o.bas, .85), o.rBoy, o.rBoy * .95, { kemik: 'boyun', k: o.k * .7 });
    s.ayna((x, y) => {
      const om = X(o.omuz, x), di = X(o.dirsek, x), bi = X(o.bilek, x), ka = X(o.kalca, x), dz = X(o.diz, x), ay = X(o.ayak, x), [a, b, c] = o.rKol, [d, e, f] = o.rBut;
      s.kemik('kol' + y, 'gogus', om); s.kemik('onkol' + y, 'kol' + y, di); s.kemik('el' + y, 'onkol' + y, bi);
      s.kemik('but' + y, 'kok', ka); s.kemik('baldir' + y, 'but' + y, dz); s.kemik('ayak' + y, 'baldir' + y, ay);
      s.kapsul(ar(o.gog, om, .45), om, a * 1.2, a * 1.05, { kemik: 'gogus' });
      s.zincir([[...om, a], [...ar(om, di, .45), a * .98], [...di, b]], { kemikler: ['kol' + y], k: .05 });
      s.zincir([[...di, b], [...ar(di, bi, .3), b * 1.08], [...bi, c]], { kemikler: ['onkol' + y], k: .04 });
      s.zincir([[...ka, d], [...ar(ka, dz, .4), d * .95], [...dz, e]], { kemikler: ['but' + y], k: .07 });
      s.zincir([[...dz, e], [...ar(dz, ay, .3).map((v, i) => i === 2 ? v - e * .3 : v), e * 1.02], [...ay, f]], { kemikler: ['baldir' + y], k: .045 });
      if (o.parmak) { // el ve parmaklar
        const v = o.pYon, m = Math.hypot(...v), u = v.map(q => q / m), U = o.pUz, r = o.pKal;
        s.elips(bi.map((q, i) => q + u[i] * U * .25), [r * 1.6, U * .3 + r, r * 2.7], { kemik: 'el' + y, k: .025, donme: [Math.atan2(-u[2], -u[1]) * -1, 0, 0] });
        for (let i = 0; i < o.parmak; i++) { const q = (i - (o.parmak - 1) / 2) / Math.max(1, o.parmak - 1), P = (t, w) => bi.map((h, j) => h + u[j] * U * t + (j === 2 ? q * U * w * Math.abs(u[1]) + 0 : 0) + (j === 1 ? q * U * w * Math.abs(u[2]) : 0) + (j === 0 ? -x * U * .13 * t * t : 0));
          s.zincir([[...P(.3, .5), r * 1.15], [...P(.68, .8), r], [...P(1, .95), r * .85], [...P(1.22, .9), r * .35]], { kemikler: ['el' + y], k: .012, ara: 2 });
          if (o.tirnak) s.kapsul(P(1.05, .95), P(1.42, .85), r * .7, .002, { kemik: 'el' + y, k: .006, renk: o.tirnak }); }
        s.zincir([[...bi.map((h, j) => h + u[j] * U * .15), r * 1.2], [bi[0] - x * U * .25, bi[1] + u[1] * U * .4, bi[2] + u[2] * U * .4 + U * .3, r], [bi[0] - x * U * .3, bi[1] + u[1] * U * .7, bi[2] + u[2] * U * .7 + U * .33, r * .4]], { kemikler: ['el' + y], k: .015, ara: 2 });
      }
      if (o.ayakUz) { const L = o.ayakUz, g = o.ayakGen, uc = [ay[0] + x * g * .3, ay[1] - f * 1.1, ay[2] + L];
        if (!o.ayakPar) { s.kapsul([ay[0], ay[1] - f * .6, ay[2] - f * .5], uc, f * 1.05, g * .62, { kemik: 'ayak' + y, k: .04 }); s.elips([uc[0], uc[1] - g * .1, uc[2] - g * .3], [g, g * .48, g * 1.1], { kemik: 'ayak' + y, k: .03 }); }
        else for (let i = 0; i < o.ayakPar; i++) { const q = (i - (o.ayakPar - 1) / 2) * g; s.zincir([[...ay, f], [ay[0] + q * .9, ay[1] - f * .6, ay[2] + L * .45, g * .42], [ay[0] + q * 1.5, ay[1] - f * 1.3, ay[2] + L, g * .3]], { kemikler: ['ayak' + y], k: .02, ara: 3 }); if (o.tirnak) s.kapsul([ay[0] + q * 1.5, ay[1] - f * 1.2, ay[2] + L], [ay[0] + q * 1.6, ay[1] - f * 1.6, ay[2] + L * 1.3], g * .24, .003, { kemik: 'ayak' + y, k: .006, renk: o.tirnak }); }
      }
    });
  });
  if (o.kafa) { s.icinde({ konum: o.bas, olcek: o.kafaBoy, donme: o.kafaDon }, () => s.varsay({ kemik: 'bas', renk: o.yuzRenk || o.ten }, () => { o.kafaOnce?.(s); if (typeof o.kafa === 'function') o.kafa(s); else yuz(s, o.kafa); o.kafaSonra?.(s); }));
    s.sik.push({ konum: s.nokta([o.bas[0], o.bas[1], o.bas[2] + o.kafaBoy * .35]), r: o.kafaBoy * 1.05 * s.d.olcek, hucre: o.kafaBoy * .058 * s.d.olcek }); }
}
// Bele sarılı kumaş: üstten alta genişleyen, kıvrımlı etek
export function etek(s, { ust, alt, r0, r1, renk, kemik = 'kok', yas = .8, kat = 9 }) {
  const M = 30; for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2, w = 1 + .06 * Math.sin(a * kat); s.kapsul([Math.sin(a) * r0, ust, Math.cos(a) * r0 * yas], [Math.sin(a) * r1 * w, alt, Math.cos(a) * r1 * yas * w], .034, .03, { kemik, renk, k: .06 }); }
}
export const rasgele = n => () => (n = n * 16807 % 2147483647) / 2147483647;
// Kıl/tüy demeti: kok(i, r) → [başlangıç, yön, boy]
export function kil(s, n, kok, { renk, kemik, kal = .02, k = .015, tohum = 7 }) {
  const r = rasgele(tohum);
  for (let i = 0; i < n; i++) { const [a, d, u] = kok(i, r); s.zincir([[...a, kal], [a[0] + d[0] * u * .5, a[1] + d[1] * u * .5, a[2] + d[2] * u * .5, kal * .8], [a[0] + d[0] * u, a[1] + d[1] * u - u * .12, a[2] + d[2] * u, .002]], { renk, k, ara: 2, kemikler: [typeof kemik === 'function' ? kemik(i) : kemik] }); }
}
