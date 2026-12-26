import { gozYap } from '../yuz.mjs';
import { gur, yum, boyaKat, hex, fbm } from '../yontu.mjs';
// Koloniler: duvar gibi örülmüş, derisi birbirine kaynaşmış insan karoları; kiminde göz, kiminde yarık, birinde kıvrık bir uzuv
export const KARO = [[-.68, -.4, .16, .92], [-.4, .42, .5, .92], [.42, .68, .5, .92], [-.4, .16, -.4, .5], [.16, .68, -.12, .5], [-.68, -.4, -.42, .16], [.16, .68, -.7, -.12], [-.68, -.2, -.92, -.42], [-.2, .16, -.92, -.4], [.16, .68, -.92, -.7]];
const GOZ = [[-.55, .36, .03], [-.02, .64, .046], [.32, .62, .032], [-.12, .3, .046], [-.54, -.02, .042], [.42, .04, .03], [.29, -.22, .034], [-.45, -.56, .036], [-.05, -.52, .036], [.54, .78, .026], [.54, -.5, .03]];
const YARIK = [[-.6, .82, -.56, .5], [.12, .6, .32, .86], [.36, .12, .54, .4], [.3, -.5, .56, -.16], [-.62, -.3, -.42, -.08], [-.52, -.84, -.32, -.66], [-.03, -.86, -.03, -.62], [.3, -.86, .5, -.76], [.5, .56, .62, .66], [-.3, .84, -.18, .64]];
export default s => { s.hucre = .024; s.esneme = .16; s.purusB = 0; const ten = '#c79a7c';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.kemik(`b${i}${j}`, null, [(i - 1) * .44, (j - 1) * .6, 0]);
  const yakin = (x, y) => `b${Math.max(0, Math.min(2, Math.round(x / .44) + 1))}${Math.max(0, Math.min(2, Math.round(y / .6) + 1))}`;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) { const x = -.68 + (i + .5) * 1.36 / 6, y = -.92 + (j + .5) * 1.84 / 8; s.blok([x, y, 0], [.13, .13, .17], .05, { renk: ten, k: .03, kemik: yakin(x, y) }); }
  s.varsay({ renk: ten }, () => {
    KARO.forEach(([a, b, c, d]) => { const x = (a + b) / 2, y = (c + d) / 2; for (const z of [1, -1]) s.elips([x, y, .13 * z], [(b - a) * .5, (d - c) * .5, .085], { k: .06, kemik: yakin(x, y) }); });
    YARIK.forEach(([a, b, c, d]) => { const m = [(a + c) / 2, (b + d) / 2], o = yakin(...m), l = Math.hypot(c - a, d - b), n = [-(d - b) / l * .03, (c - a) / l * .03]; for (const q of [1, -1]) s.zincir([[a, b, .185, .012], [m[0] + n[0] * q * .55, m[1] + n[1] * q * .55, .203, .017], [c, d, .185, .012]], { k: .03, kemikler: [o], ara: 4 }); s.zincir([[a, b, .218, .005], [m[0], m[1], .222, .011], [c, d, .218, .005]], { oy: true, k: .012, kemikler: [o], ara: 4 }); });
    GOZ.forEach(([x, y, g], i) => { gozYap(s, [x, y, .2 - g * .3], g * 1.4, { on: [0, 0, 1], ara: .8, sis: 1.2, k: .035, egim: gur(i * 3.1, 2, 1) * .5, ek: { renk: ['#6a4a2c', '#4a5a5a', '#5a6a3a'][i % 3], renk2: '#1a0e08', kapak: '#a87a62', bebek: .42, kapali: true } }); s.gozler[s.gozler.length - 1].kemik = s.kemikNo(yakin(x, y)); }); });
  s.zincir([[.6, -.02, .16, .035], [.65, .06, .24, .034], [.6, .12, .3, .03], [.53, .08, .31, .025], [.54, .01, .28, .016]], { renk: '#b98066', k: .03, ara: 5, kemikler: ['b21'] });
  const kenar = (x, y) => { let m = 1; for (const [a, b, c, d] of KARO) m = Math.min(m, Math.max(a - x, x - b, c - y, y - d) < .03 ? Math.min(Math.abs(x - a) + (y < c || y > d ? 1 : 0), Math.abs(x - b) + (y < c || y > d ? 1 : 0), Math.abs(y - c) + (x < a || x > b ? 1 : 0), Math.abs(y - d) + (x < a || x > b ? 1 : 0)) : 1); return m; };
  s.purus = (x, y, z) => { const w = .008 * gur(x * 9, y * 9, 1), e = kenar(x + w, y + w), dis = Math.max(Math.abs(x) - .64, Math.abs(y) - .88); return .0025 * gur(x * 13, y * 13, z * 13) - .02 * yum(.021, .0, e) * (dis > 0 ? .4 : 1) + (dis > -.02 ? .007 * gur(x * 7, y * 7, z * 7) : 0); };
  s.boya = ([x, y, z], n, c, ao) => { const e = kenar(x, y); boyaKat(c, hex('#6e3f30'), .6 * yum(.016, .002, e) + .55 * yum(.6, .3, ao)); boyaKat(c, hex('#b06a50'), .25 * yum(.05, .55, fbm(x * 5, y * 5, z * 5))); boyaKat(c, hex('#efc9a8'), .5 * yum(.1, .6, gur(x * 4 + 5, y * 4, z * 4))); for (const [a, b, g] of GOZ) boyaKat(c, hex('#9a5444'), .3 * yum(g * 2, g, Math.hypot(x - a, y - b)) * (z > 0 ? 1 : 0)); };
};
