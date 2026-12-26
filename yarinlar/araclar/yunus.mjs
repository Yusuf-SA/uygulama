// Yüzücü soyunun ortak bedeni: dik duran, balinamsı gövde; kollar yüzgeç, bacaklar kuyruk yüzgeci
export function yunus(s, { ten, bas = [0, .74, .1], karin = 1 }) {
  const Q = [[0, .02, -.02, .245], [0, -.3, .0, .185], [0, -.6, .02, .115], [0, -.82, -.02, .07], [0, -.93, -.03, .055]];
  s.kemik('kok', null, [0, .05, 0]); s.kemik('gogus', 'kok', [0, .28, 0]); s.kemik('bas', 'gogus', [0, .56, .02]); [1, 2, 3].forEach((i, j) => s.kemik('q' + j, j ? 'q' + (j - 1) : 'kok', Q[i].slice(0, 3)));
  s.zincir([[...bas, .15], [0, .56, .02, .205], [0, .3, -.03, .245 * karin], ...Q], { renk: ten, k: .06, kemikler: ['bas', 'gogus', 'kok', 'kok', 'q0', 'q1', 'q2'], ara: 14 });
  s.zincir([[0, .34, -.18, .07], [0, .22, -.36, .05], [0, .04, -.5, .016]], { renk: ten, k: .1, kemikler: ['gogus'], ara: 5 }); s.zincir([[0, .14, -.18, .05], [0, .08, -.34, .035], [0, .03, -.48, .012]], { renk: ten, k: .08, kemikler: ['gogus'], ara: 5 });
  s.ayna((x, y) => { s.kemik('kuy' + y, 'q2', [.03 * x, -.92, -.03]); for (let i = 0; i < 4; i++) { const a = i / 3; s.zincir([[.02 * x, -.9, -.03, .045], [(.16 + .06 * a) * x, -.96 - .1 * a, -.01 + .02 * a, .032], [(.4 - .1 * a) * x, -.98 - .22 * a, .05 + .04 * a, .009]], { renk: ten, k: .05, kemikler: ['kuy' + y], ara: 5 }); } });
}
