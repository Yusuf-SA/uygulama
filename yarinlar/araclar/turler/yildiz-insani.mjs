import { insan, etek } from '../insan.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Yıldız İnsanı: yukarı doğru genişleyen uzun kafa, yorgun yüz; kuşaklı ceket, dizde biten pantolon, çizgili çorap
export default s => { s.hucre = .022; s.sik = [{ konum: [0, .8, .14], r: .14, hucre: .013 }]; const bez = '#d8ccb2', koyu = '#3a3630';
  insan(s, { ten: '#a98a6c', yuzRenk: '#c9ab8a', pel: [0, .02, 0], bel: [0, .2, 0], gog: [0, .38, 0], boy: [0, .55, .01], bas: [0, .82, .05], rBoy: .046, rGog: [.15, .18, .1], rBel: [.11, .12, .085], rPel: [.12, .11, .1],
    omuz: [.17, .47, 0], dirsek: [.27, .2, -.03], bilek: [.13, .05, .19], pYon: [-.6, -.25, .35], pUz: .11, pKal: .013, kalca: [.075, -.04, 0], diz: [.085, -.46, .03], ayak: [.09, -.88, -.03], rBut: [.07, .045, .03], ayakUz: .15, kafaBoy: .155,
    kafaOnce: s => { s.elips([0, .62, -.12], [.86, .8, .95], { k: .4 }); s.elips([0, 1.12, -.18], [.93, .74, 1.0], { k: .5 }); },
    kafa: { goz: .13, gozX: .36, gozZ: .72, ara: .42, burun: 1.2, agiz: .24, agizY: -.62, cene: .75, kas: .8, kulak: .9, yanak: .8, dudak: '#5a3a30', iris: { renk: '#5a4632', renk2: '#1c120a', kapak: '#a8876a', bebek: .42 } } });
  s.varsay({ renk: bez, k: .025 }, () => {
    s.elips([0, .37, 0], [.165, .19, .122], { kemik: 'gogus' }); s.elips([0, .18, 0], [.128, .14, .108], { kemik: 'gogus' }); s.elips([0, .02, 0], [.132, .1, .115], { kemik: 'kok' });
    s.ayna((x, y) => { s.kapsul([.1 * x, .49, 0], [.17 * x, .47, 0], .06, .066, { kemik: 'gogus' });
      s.zincir([[.17 * x, .47, 0, .07], [.23 * x, .33, -.02, .058], [.27 * x, .2, -.03, .054]], { kemikler: ['kol' + y] }); s.zincir([[.27 * x, .2, -.03, .054], [.21 * x, .13, .08, .05], [.15 * x, .07, .155, .046]], { kemikler: ['onkol' + y] }); s.kapsul([.16 * x, .076, .145], [.145 * x, .064, .165], .053, .053, { kemik: 'onkol' + y, k: .008 }); // kol ağzı
      s.zincir([[.11 * x, .545, -.06, .03], [.1 * x, .5, .07, .032], [.035 * x, .36, .135, .028], [.012 * x, .24, .125, .018]], { kemikler: ['gogus'], k: .012 }); // açık yaka
      s.zincir([[.075 * x, -.04, 0, .088], [.085 * x, -.25, .02, .08], [.087 * x, -.47, .03, .064]], { kemikler: ['but' + y], renk: '#b9a98c' }); s.kapsul([.087 * x, -.47, .03], [.087 * x, -.52, .025], .068, .066, { kemik: 'baldir' + y, renk: '#b9a98c', k: .01 });
      s.kapsul([.09 * x, -.9, -.02], [.1 * x, -.945, .12], .045, .044, { kemik: 'ayak' + y, renk: '#e8e0cc' }); });
    s.kapsul([-.1, .52, -.075], [.1, .52, -.075], .035, .035, { kemik: 'gogus' }); });
  etek(s, { ust: .06, alt: -.32, r0: .115, r1: .185, renk: bez, yas: .85, kat: 5 }); s.elips([0, -.25, .2], [.028, .32, .09], { oy: true, k: .02 });
  s.zincir(Array.from({ length: 17 }, (_, i) => { const a = i / 16 * 6.283; return [Math.sin(a) * .132, .095, Math.cos(a) * .115, .03]; }), { renk: '#a89676', k: .008, ara: 1, kemikler: ['kok'] });
  s.elips([0, .43, .125], [.035, .13, .03], { oy: true, k: .015 });
  s.purus = (x, y, z) => y > .56 ? 0 : .004 * gur(x * 12, y * 9, z * 12);
  s.boya = ([x, y, z], n, c, ao) => {
    if (y > .55) { boyaKat(c, hex('#ead9be'), .7 * yum(.88, 1, y)); boyaKat(c, hex('#8a6a50'), .6 * yum(.03, 0, Math.abs(fbm(x * 7, y * 7, z * 7, 3))) * yum(.86, .95, y)); boyaKat(c, hex('#7a5a48'), .45 * yum(.77, .7, y) * yum(.02, .1, z)); return; }
    if (y < -.515 && y > -.9 && c[0] < .75) { boyaKat(c, hex(Math.sin(y * 62) > 0 ? '#2f2b27' : '#6a6258'), 1); return; }
    if (c[0] > .6) { boyaKat(c, hex('#8f7f64'), .5 * yum(.75, .4, ao) + .25 * yum(.1, .5, fbm(x * 6, y * 6, z * 6))); boyaKat(c, hex(koyu), .75 * yum(.008, .003, Math.abs(x)) * yum(.02, .06, z) * yum(.35, .3, y) * yum(.1, .13, y)); } };
};
