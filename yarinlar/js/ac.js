// veri/*.json paketini açar (sıra araclar/yontu.mjs ile aynı). Arka iş parçacığında çalışır ki dönen model takılmasın.
export async function coz(yazi) {
  const s = atob(yazi), sik = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) sik[i] = s.charCodeAt(i);
  return new Uint8Array(await new Response(new Blob([sik]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
}
export async function ac(tampon) {
  const b = JSON.parse(new TextDecoder().decode(tampon)), d = await coz(b.ag);
  delete b.ag;
  const { n, m } = b; let o = 0; const al = k => d.subarray(o, o += k);
  const yer = new Float32Array(n * 3), nor = new Int8Array(n * 4), renk = new Uint8Array(n * 4), ki = new Uint8Array(n * 4), ka = new Uint8Array(n * 4), yuz = new Uint16Array(m);
  for (let e = 0; e < 3; e++) { const A = al(n), B = al(n), k = b.boy[e] / 16383; for (let i = 0, v = 0; i < n; i++) { const z = A[i] | B[i] << 8; v += z & 1 ? -(z + 1 >> 1) : z >> 1; yer[i * 3 + e] = b.alt[e] + v * k; } }
  for (let e = 0; e < 3; e++) { const A = al(n); for (let i = 0, v = 0; i < n; i++) { v = v + A[i] << 24 >> 24; nor[i * 4 + e] = v * 2; } }
  for (let e = 0; e < 4; e++) { const A = al(n); for (let i = 0, v = 0; i < n; i++) { v = v + A[i] & 255; renk[i * 4 + e] = v * 4.047; } }
  for (let e = 0; e < 4; e++) { const A = al(n); for (let i = 0; i < n; i++) ki[i * 4 + e] = A[i]; }
  ka.fill(255); for (let e = 1; e < 4; e++) { const A = al(n); for (let i = 0; i < n; i++) { const w = A[i] * 17; ka[i * 4 + e] = w; ka[i * 4] -= w; } }
  { const A = al(m), B = al(m); for (let i = 0, t = 0; i < m; i++) { const k = A[i] | B[i] << 8; yuz[i] = k ? t - k : t++; } }
  return Object.assign(b, { yer, nor, renk, ki, ka, yuz });
}
if (typeof document === 'undefined') onmessage = async ({ data: [no, tampon] }) => {
  try { const b = await ac(tampon); postMessage([no, b], [b.yer, b.nor, b.renk, b.ki, b.ka, b.yuz].map(x => x.buffer)); } catch (h) { postMessage([no, null, String(h)]); }
};
