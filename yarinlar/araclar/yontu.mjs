// Yontu: yumuşakça kaynaşan hacimlerden (kapsül, elips) iskeletli, boyalı ağ üretir.
// Türler araclar/turler/ içinde tarif edilir; `node araclar/yap.mjs [tür]` veri/*.json dosyalarını yazar.
import { deflateRawSync } from 'node:zlib';
const { min, max, abs, sqrt, exp, sin, cos, floor, hypot, PI } = Math;
export const kis = (x, a = 0, b = 1) => min(max(x, a), b);
export const kar = (a, b, t) => a + (b - a) * t;
export const yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const boyaKat = (c, r, t) => { t = kis(t); for (let i = 0; i < 3; i++) c[i] = kar(c[i], r[i], t); };

const karma = (x, y, z) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
};
export function gur(x, y, z) { // -1..1 değer gürültüsü
  const ix = floor(x), iy = floor(y), iz = floor(z), f = t => t * t * t * (t * (t * 6 - 15) + 10);
  const u = f(x - ix), v = f(y - iy), w = f(z - iz), k = (a, b, c) => karma(ix + a, iy + b, iz + c);
  return 2 * kar(kar(kar(k(0, 0, 0), k(1, 0, 0), u), kar(k(0, 1, 0), k(1, 1, 0), u), v),
    kar(kar(k(0, 0, 1), k(1, 0, 1), u), kar(k(0, 1, 1), k(1, 1, 1), u), v), w) - 1;
}
export const fbm = (x, y, z, n = 4) => { let s = 0, g = .5; for (let i = 0; i < n; i++) { s += g * gur(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; g /= 2; } return s; };

function matris([x, y, z]) { // R = Ry * Rx * Rz
  const a = cos(x), b = sin(x), c = cos(y), d = sin(y), e = cos(z), f = sin(z);
  return [c * e + d * b * f, -c * f + d * b * e, d * a, a * f, a * e, -b, -d * e + c * b * f, d * f + c * b * e, c * a];
}
const carp = (m, n) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(m[i * 3] * n[j] + m[i * 3 + 1] * n[3 + j] + m[i * 3 + 2] * n[6 + j]); return r; };
const uygula = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[3] * p[0] + m[4] * p[1] + m[5] * p[2], m[6] * p[0] + m[7] * p[1] + m[8] * p[2]];

export class Yontu {
  constructor() {
    this.parcalar = []; this.kemikler = []; this.gozler = []; this.noktalar = {};
    this.d = { konum: [0, 0, 0], olcek: 1, m: matris([0, 0, 0]) };
    this.v = { k: .08, renk: [.8, .6, .5], kemik: 0 };
    this.znSay = 0; this.purus = null; this.boya = null; this.hucre = .024; this.kaba = 1.15; this.sik = []; this.esneme = .06;
  }
  // Yerel dönüşüm içinde çalış
  icinde({ konum = [0, 0, 0], olcek = 1, donme = [0, 0, 0] }, f) {
    const e = this.d;
    this.d = { konum: this.nokta(konum), olcek: e.olcek * olcek, m: carp(e.m, matris(donme)) };
    f(); this.d = e;
  }
  nokta(p) { const q = uygula(this.d.m, p), { konum: k, olcek: o } = this.d; return [k[0] + q[0] * o, k[1] + q[1] * o, k[2] + q[2] * o]; }
  varsay(v, f) { const e = this.v; this.v = { ...e, ...this.coz(v) }; f(); this.v = e; }
  coz(v) { const r = { ...v }; if (typeof r.renk === 'string') r.renk = hex(r.renk); if (typeof r.kemik === 'string') r.kemik = this.kemikNo(r.kemik); return r; }
  kemik(ad, ust, konum) { this.kemikler.push({ ad, ust: ust == null ? -1 : this.kemikNo(ust), konum: this.nokta(konum) }); }
  kemikNo(ad) { const i = this.kemikler.findIndex(k => k.ad === ad); if (i < 0) throw new Error('kemik yok: ' + ad); return i; }
  isaret(ad, p, kemik) { this.noktalar[ad] = { konum: this.nokta(p), kemik: this.coz({ kemik }).kemik }; }
  ekle(p, s) { const v = { ...this.v, ...this.coz(s || {}) }; this.parcalar.push({ ...p, zn: s?.zn, k: v.k * this.d.olcek, renk: v.renk, kemik: v.kemik, oy: !!v.oy, boyasiz: !!v.boyasiz }); }

  kapsul(a, b, ra, rb, s) {
    const o = this.d.olcek, A = this.nokta(a), B = this.nokta(b); ra *= o; rb *= o;
    const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], l2 = dx * dx + dy * dy + dz * dz || 1e-9;
    this.ekle({ kutu: [0, 1, 2].map(i => [min(A[i] - ra, B[i] - rb), max(A[i] + ra, B[i] + rb)]),
      f: (x, y, z) => { const px = x - A[0], py = y - A[1], pz = z - A[2], t = kis((px * dx + py * dy + pz * dz) / l2);
        return hypot(px - dx * t, py - dy * t, pz - dz * t) - (ra + (rb - ra) * t); } }, s);
  }
  kure(c, r, s) { this.elips(c, [r, r, r], s); }
  elips(c, r, s = {}) {
    const o = this.d.olcek, C = this.nokta(c), m = carp(this.d.m, matris(s.donme || [0, 0, 0])), [a, b, e] = r.map(x => x * o), R = max(a, b, e), n = min(a, b, e);
    this.ekle({ kutu: C.map(x => [x - R, x + R]), f: (x, y, z) => {
      const X = x - C[0], Y = y - C[1], Z = z - C[2];
      const p = (m[0] * X + m[3] * Y + m[6] * Z) / a, q = (m[1] * X + m[4] * Y + m[7] * Z) / b, w = (m[2] * X + m[5] * Y + m[8] * Z) / e;
      const k0 = sqrt(p * p + q * q + w * w), k1 = sqrt((p / a) ** 2 + (q / b) ** 2 + (w / e) ** 2);
      return k1 < 1e-6 ? -n : k0 * (k0 - 1) / k1; } }, s);
  }
  // Köşesi yuvarlatılmış kutu: yarı boylar [a, b, e], köşe yarıçapı r
  blok(c, h, r, s = {}) {
    const o = this.d.olcek, C = this.nokta(c), m = carp(this.d.m, matris(s.donme || [0, 0, 0])), [a, b, e] = h.map(x => x * o - r * o), R = hypot(...h) * o;
    this.ekle({ kutu: C.map(x => [x - R, x + R]), f: (x, y, z) => { const X = x - C[0], Y = y - C[1], Z = z - C[2];
      const p = abs(m[0] * X + m[3] * Y + m[6] * Z) - a, q = abs(m[1] * X + m[4] * Y + m[7] * Z) - b, w = abs(m[2] * X + m[5] * Y + m[8] * Z) - e;
      return hypot(max(p, 0), max(q, 0), max(w, 0)) + min(max(p, q, w), 0) - r * o; } }, s);
  }
  // Noktalardan geçen yumuşak boru: [x, y, z, yarıçap]; kemikler: her aralık için kemik adı
  zincir(n, { kemikler, renkler, ara = 4, ...s } = {}) {
    const al = i => n[kis(i, 0, n.length - 1)], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    let e = n[0]; const zn = ++this.znSay;
    for (let i = 0; i < n.length - 1; i++) for (let j = 1; j <= ara; j++) {
      const t = j / ara, y = [0, 1, 2, 3].map(q => cr(al(i - 1)[q], al(i)[q], al(i + 1)[q], al(i + 2)[q], t));
      this.kapsul(e, y, e[3], max(y[3], .001), { ...s, zn, ...(renkler ? { renk: renkler(i + (j - .5) / ara) } : {}), ...(kemikler ? { kemik: kemikler[min(i, kemikler.length - 1)] } : {}) });
      e = y;
    }
  }
  ayna(f) { f(1, 'L'); f(-1, 'R'); }
  goz(c, r, s = {}) { this.gozler.push({ konum: this.nokta(c), r: r * this.d.olcek, on: uygula(this.d.m, s.on || [0, 0, 1]), ust: uygula(this.d.m, [0, 1, 0]), kemik: this.coz({ kemik: s.kemik ?? this.v.kemik }).kemik, ...s.ek }); }

  mesafe(L, x, y, z) {
    let d = 1e3;
    for (let i = 0; i < L.length; i++) {
      const p = L[i], k = p.k; let e = p.f(x, y, z);
      if (p.zn) while (i + 1 < L.length && L[i + 1].zn === p.zn) { const q = L[++i].f(x, y, z); if (q < e) e = q; } // zincirin halkaları kendi aralarında şişmez
      if (p.oy) { const h = k > 0 ? max(k - abs(d + e), 0) / k : 0; d = max(d, -e) + h * h * k * .25; }
      else { const h = k > 0 ? max(k - abs(d - e), 0) / k : 0; d = min(d, e) - h * h * k * .25; }
    }
    return d;
  }
  alan(L, x, y, z) { const d = this.mesafe(L, x, y, z); return this.purus && abs(d) < .1 ? d - this.purus(x, y, z) : d; }

  // Eksen boyunca değişken aralıklı ızgara: yüz gibi ince işli yerler sıklaşır
  eksen(e) {
    const al = i => this.parcalar.filter(p => !p.oy).map(p => p.kutu[e][i]);
    const a = min(...al(0)) - .08, b = max(...al(1)) + .08, r = [];
    for (let x = a; x < b;) {
      r.push(x);
      let h = this.hucre;
      for (const s of this.sik) { const u = max(abs(x - s.konum[e]) - s.r, 0) / (s.r * .8 + .05); h = min(h, kar(s.hucre, this.hucre, yum(0, 1, u))); }
      x += h * this.kaba;
    }
    r.push(b); while ((r.length - 1) % 8) r.push(r.at(-1) + this.hucre);
    return Float64Array.from(r);
  }

  uret() {
    const X = this.eksen(0), Y = this.eksen(1), Z = this.eksen(2), nx = X.length, ny = Y.length, nz = Z.length, B = 8;
    const V = new Float32Array(nx * ny * nz).fill(9), id = (i, j, k) => (k * ny + j) * nx + i;
    const bloklar = [];
    const purT = this.purus ? .06 : 0;
    // Önce iri bloklarda uzaktaki hacimleri ele, sonra 8'lik bloklara in
    const iri = new Map(), IRI = 32, son = (E, n, i) => E[min(i, n - 1)];
    const aday = (i, j, k) => { const a = i / IRI | 0, b = j / IRI | 0, c = k / IRI | 0, q = a + ',' + b + ',' + c; if (iri.has(q)) return iri.get(q);
      const x0 = X[a * IRI], x1 = son(X, nx, a * IRI + IRI), y0 = Y[b * IRI], y1 = son(Y, ny, b * IRI + IRI), z0 = Z[c * IRI], z1 = son(Z, nz, c * IRI + IRI);
      const R = hypot(x1 - x0, y1 - y0, z1 - z0) / 2, m = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], d = this.mesafe(this.parcalar, ...m);
      const L = this.parcalar.filter(p => p.f(...m) < max(d, 0) + R * 3 + p.k * 2 + .35); iri.set(q, L); return L; };
    for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) {
      const cx = (X[i] + X[i + B]) / 2, cy = (Y[j] + Y[j + B]) / 2, cz = (Z[k] + Z[k + B]) / 2, A = aday(i, j, k);
      const R = hypot(X[i + B] - X[i], Y[j + B] - Y[j], Z[k + B] - Z[k]) / 2;
      const d = this.mesafe(A, cx, cy, cz);
      if (abs(d) > R * 1.6 + purT + .02) { if (d < 0) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = id(i + a, j + b, k + c); if (V[q] === 9) V[q] = -9; } continue; }
      const L = A.filter(p => p.f(cx, cy, cz) < (p.oy ? R * 2 + .1 : max(d, 0) + R * 3) + p.k * 2 + .06);
      L.gen = A.filter(p => p.f(cx, cy, cz) < R + .3); // gölge için daha geniş çevre
      bloklar.push([i, j, k, L]);
      for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = id(i + a, j + b, k + c); if (abs(V[q]) === 9) V[q] = this.alan(L, X[i + a], Y[j + b], Z[k + c]); }
    }
    const no = new Map(), yer = [], liste = [];
    for (const [bi, bj, bk, L] of bloklar) for (let k = bk; k < bk + B; k++) for (let j = bj; j < bj + B; j++) for (let i = bi; i < bi + B; i++) {
      let mask = 0, n = 0, sx = 0, sy = 0, sz = 0;
      const v = []; for (let q = 0; q < 8; q++) { v.push(V[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]); if (v[q] < 0) mask |= 1 << q; }
      if (!mask || mask === 255) continue;
      for (let q = 0; q < 8; q++) for (const e of [1, 2, 4]) if (!(q & e)) {
        const r = q | e; if ((v[q] < 0) === (v[r] < 0)) continue;
        const t = v[q] / (v[q] - v[r]);
        sx += (q & 1) + (e === 1 ? t : 0); sy += (q >> 1 & 1) + (e === 2 ? t : 0); sz += (q >> 2) + (e === 4 ? t : 0); n++;
      }
      no.set(id(i, j, k), yer.length);
      yer.push([kar(X[i], X[i + 1], sx / n), kar(Y[j], Y[j + 1], sy / n), kar(Z[k], Z[k + 1], sz / n)]); liste.push(L);
    }
    const yuz = [];
    for (const [bi, bj, bk] of bloklar) for (let k = bk; k < bk + B; k++) for (let j = bj; j < bj + B; j++) for (let i = bi; i < bi + B; i++) {
      const a = V[id(i, j, k)] < 0;
      const dort = (b, p, q, r, s) => { if (a === b) return; const w = [p, q, r, s].map(t => no.get(t)); if (w.some(t => t === undefined)) return; a ? yuz.push(w[0], w[1], w[2], w[0], w[2], w[3]) : yuz.push(w[0], w[2], w[1], w[0], w[3], w[2]); };
      if (j && k) dort(V[id(i + 1, j, k)] < 0, id(i, j - 1, k - 1), id(i, j, k - 1), id(i, j, k), id(i, j - 1, k));
      if (i && k) dort(V[id(i, j + 1, k)] < 0, id(i - 1, j, k - 1), id(i - 1, j, k), id(i, j, k), id(i, j, k - 1));
      if (i && j) dort(V[id(i, j, k + 1)] < 0, id(i - 1, j - 1, k), id(i, j - 1, k), id(i, j, k), id(i - 1, j, k));
    }
    // İçerde kalan kopuk parçaları at
    const kok = yer.map((_, i) => i), bul = i => { while (kok[i] !== i) i = kok[i] = kok[kok[i]]; return i; };
    for (let i = 0; i < yuz.length; i += 3) { kok[bul(yuz[i])] = bul(yuz[i + 1]); kok[bul(yuz[i + 1])] = bul(yuz[i + 2]); }
    const say = new Map(); yer.forEach((_, i) => say.set(bul(i), (say.get(bul(i)) || 0) + 1));
    const kalan = yer.map((_, i) => say.get(bul(i)) > 60), yeni = []; let N = 0;
    kalan.forEach((k, i) => { yeni[i] = k ? N++ : -1; });
    const yz = yuz.filter((_, i) => kalan[yuz[i - i % 3]]).map(i => yeni[i]);

    const pos = new Float32Array(N * 3), nor = new Int8Array(N * 4), renk = new Uint8Array(N * 4), ki = new Uint8Array(N * 4), ka = new Uint8Array(N * 4);
    const yon = []; for (let i = 0; i < 14; i++) { const y = 1 - (i + .5) / 14 * 1.0, r = sqrt(1 - y * y), a = i * 2.39996; yon.push([r * cos(a), y, r * sin(a)]); }
    yer.forEach((p, i0) => {
      if (!kalan[i0]) return;
      const i = yeni[i0], L = liste[i0]; let [x, y, z] = p, n;
      const egim = (h) => { const g = [this.alan(L, x + h, y, z) - this.alan(L, x - h, y, z), this.alan(L, x, y + h, z) - this.alan(L, x, y - h, z), this.alan(L, x, y, z + h) - this.alan(L, x, y, z - h)], l = hypot(...g) || 1; return [g.map(q => q / l), l / (2 * h)]; };
      for (let q = 0; q < 2; q++) { const [g, l] = egim(.002), d = this.alan(L, x, y, z) / max(l, .5), s = kis(d, -.018, .018); x -= g[0] * s; y -= g[1] * s; z -= g[2] * s; }
      n = egim(.0025)[0];
      // Ortam gölgesi: yüzeyden yarım küre boyunca uzaklık örnekleri
      const t = abs(n[1]) < .9 ? [0, 1, 0] : [1, 0, 0]; let u = [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]]; const ul = hypot(...u); u = u.map(q => q / ul);
      const w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
      let k = 0, kt = 0;
      for (const y0 of yon) { const D = [0, 1, 2].map(q => u[q] * y0[0] + n[q] * y0[1] + w[q] * y0[2]);
        for (const h of [.03, .09, .24]) { const e = this.mesafe(L.gen, x + D[0] * h, y + D[1] * h, z + D[2] * h); k += kis((h * y0[1] - e) / (h * y0[1])) * y0[1]; kt += y0[1]; } }
      const ao = kis(1 - k / kt * 1.25);
      // Renk ve kemik: yakındaki hacimlerin ağırlıklı karışımı
      const c = [0, 0, 0], ag = new Map(); let top = 0, topK = 0;
      const ds = L.map(q => q.oy ? 9 : q.f(x, y, z)), dm = min(...ds);
      L.forEach((q, j) => { if (q.oy) return; const e = ds[j] - dm;
        const a = exp(-e * 42); if (!q.boyasiz) { c[0] += q.renk[0] * a; c[1] += q.renk[1] * a; c[2] += q.renk[2] * a; top += a; }
        const b = exp(-e / this.esneme * 2.2); if (b > .004) ag.set(q.kemik, max(ag.get(q.kemik) || 0, b)); });
      for (let q = 0; q < 3; q++) c[q] /= top || 1;
      this.boya?.([x, y, z], n, c, ao);
      const s = [...ag].sort((a, b) => b[1] - a[1]).slice(0, 4); topK = s.reduce((a, b) => a + b[1], 0);
      let kalanA = 255; s.forEach(([b, a], q) => { ki[i * 4 + q] = b; const W = q === s.length - 1 ? kalanA : min(kalanA, Math.round(a / topK * 255)); ka[i * 4 + q] = W; kalanA -= W; });
      pos.set([x, y, z], i * 3); for (let q = 0; q < 3; q++) { nor[i * 4 + q] = Math.round(n[q] * 127); renk[i * 4 + q] = Math.round(kis(c[q]) * 255); }
      renk[i * 4 + 3] = Math.round(ao * 255);
    });
    const alt = [9e9, 9e9, 9e9], ust = [-9e9, -9e9, -9e9]; for (let i = 0; i < N * 3; i++) { alt[i % 3] = min(alt[i % 3], pos[i]); ust[i % 3] = max(ust[i % 3], pos[i]); }
    const boy = ust.map((u, i) => u - alt[i]), y3 = p => p.map(t => +t.toFixed(4));
    // Paket: noktalar ilk kullanım sırasına dizilir, art arda gelenlerin farkı yazılır; böylece çok iyi sıkışır
    const sira = [], yeniNo = new Int32Array(N).fill(-1), kod = [];
    for (const i of yz) { if (yeniNo[i] < 0) { kod.push(0); yeniNo[i] = sira.length; sira.push(i); } else kod.push(sira.length - yeniNo[i]); }
    const n = sira.length, zz = v => v < 0 ? -v * 2 - 1 : v * 2, duz = [], iki = d => { duz.push(Uint8Array.from(d, v => v & 255), Uint8Array.from(d, v => v >> 8)); };
    for (let e = 0; e < 3; e++) { let o = 0; iki(sira.map(i => { const v = Math.round((pos[i * 3 + e] - alt[e]) / boy[e] * 16383), f = zz(v - o); o = v; return f; })); }
    const fark = f => { let o = 0; duz.push(Uint8Array.from(sira, i => { const v = f(i), d = v - o; o = v; return d & 255; })); };
    for (let e = 0; e < 3; e++) fark(i => nor[i * 4 + e] / 2 | 0);
    for (let e = 0; e < 4; e++) fark(i => renk[i * 4 + e] >> 2);
    for (let e = 0; e < 4; e++) duz.push(Uint8Array.from(sira, i => ki[i * 4 + e]));
    for (let e = 0; e < 3; e++) duz.push(Uint8Array.from(sira, i => ka[i * 4 + 1 + e] >> 4));
    iki(kod.map(k => k & 65535)); 
    const bas = { n, m: yz.length, alt: y3(alt), boy: y3(boy), kemikler: this.kemikler.map(k => ({ ...k, konum: y3(k.konum) })),
      gozler: this.gozler.map(g => ({ ...g, konum: y3(g.konum), on: y3(g.on), ust: y3(g.ust), r: +g.r.toFixed(4) })), noktalar: this.noktalar };
    if (n > 65535) throw new Error('çok nokta: ' + n);
    return { n, ucgen: yz.length / 3, bas, veri: deflateRawSync(Buffer.concat(duz), { level: 9 }) };
  }
}
