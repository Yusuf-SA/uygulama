// İnsandan gelen türlerin ortak yüzü. Yerel ölçü: kafa yarıçapı ~1, yüz +Z'ye bakar.
export function yuz(s, a = {}) {
  const { goz = .16, gozX = .33, gozY = -.02, gozZ = .7, ara = .5, burun = 1, agiz = .24, agizY = -.6, cene = 1, kas = 1,
    kulak = 1, dudak = '#a8584c', ten = s.v.renk, kafa = [.78, .84, .95], kafaY = .36, kafaZ = -.12, yanak = 1, iris = {} } = a;
  s.varsay({ k: .22, renk: ten }, () => {
    s.elips([0, kafaY, kafaZ], kafa);
    s.elips([0, -.3, .22], [.54, .62, .6]);
    s.kure([0, -.62 - .24 * cene, .56], .17 * cene + .03);
    s.ayna(x => {
      s.kapsul([.5 * x, -.3, .02], [.16 * x, -.58 - .24 * cene, .5], .17, .15);
      s.elips([.44 * x, -.22, .5], [.2 * yanak, .15, .2 * yanak], { k: .18 });
      s.kapsul([.1 * x, gozY + goz * 1.15, .84], [.52 * x, gozY + goz * 1.2, .6], .075 * kas, .085 * kas, { k: .14 });
    });
    // burun
    s.kapsul([0, .1, .82], [0, -.26, .86 + .16 * burun], .06, .085, { k: .12 });
    s.ayna(x => s.kure([.095 * x, -.29, .86 + .06 * burun], .07, { k: .06 }));
    s.ayna(x => s.elips([.05 * x, -.37, .9 + .09 * burun], [.03, .035, .045], { oy: true, k: .03 }));
    // göz çukuru, kapak, aralık (göz küresi derinin içine gömülü durur)
    s.ayna(x => {
      const c = [gozX * x, gozY, gozZ];
      s.kure([gozX * x, gozY, gozZ + goz * 1.25], goz * .95, { oy: true, k: .14 });
      s.kure(c, goz * 1.19, { k: .07 });
      s.kapsul([c[0] - goz * .9 * x, c[1] + goz * .35, c[2] + goz * .62], [c[0] + goz * .95 * x, c[1] + goz * .3, c[2] + goz * .3], goz * .3, goz * .3, { k: .06 }); // kapak kıvrımı
      s.elips([c[0], c[1] - goz * .03, c[2] + goz], [goz * .9, goz * ara, goz * .8], { oy: true, k: .012, donme: [0, 0, .12 * x] });
      s.goz(c, goz, { ek: iris });
    });
    // ağız
    s.elips([0, agizY, .72], [agiz * 1.25, .17, .16], { k: .14 });
    const yay = (y, z, r, ic) => [-1, -.5, 0, .5, 1].map(t => [t * agiz, agizY + y * (1 - t * t) + (ic || 0) * (1 - Math.abs(t)) * 0, .84 + z - .15 * t * t, r * (1 - .6 * t * t)]);
    s.zincir(yay(.05, .02, .042), { k: .035, renk: dudak, ara: 3 });
    s.zincir(yay(-.055, .015, .05), { k: .035, renk: dudak, ara: 3 });
    s.zincir(yay(0, .07, .014), { oy: true, k: .02, ara: 3 });
    if (kulak) s.ayna(x => {
      s.elips([.76 * x, -.05, -.05], [.06, .25 * kulak, .15 * kulak], { k: .06, donme: [0, .45 * x, -.12 * x] });
      s.elips([.83 * x, -.03, -.02], [.05, .15 * kulak, .08 * kulak], { oy: true, k: .05, donme: [0, .45 * x, -.12 * x] });
    });
  });
}
// Derinin içine gömülü tek göz: kapak kabartısı + aralık + küre. `on` bakış yönü, `ara` aralığın yüksekliği.
export function gozYap(s, c, g, { on = [0, 0, 1], ara = .62, sis = 1.2, k = .07, egim = 0, ek = {} } = {}) {
  const m = Math.hypot(...on), u = on.map(q => q / m);
  s.kure(c, g * sis, { k });
  s.elips(c.map((q, i) => q + u[i] * g), [g * .93, g * ara, g * .85], { oy: true, k: .012, donme: [-Math.asin(u[1]), Math.atan2(u[0], u[2]), egim] });
  s.goz(c, g, { on: u, ek });
}
