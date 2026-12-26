import * as THREE from 'three';
import { coz } from './ac.js';
// Yansımaların stüdyosu, araclar/studyo.mjs ile önceden hesaplandı (küp kökü alınmış 8 bit, kanal kanal farklar).
export async function studyo() {
  const r = await fetch(new URL('../veri/studyo.json', import.meta.url));
  if (!r.ok) throw new Error('studyo ' + r.status);
  const { en, boy, tepe, d } = await r.json(), a = await coz(d), n = en * boy, y = new Uint16Array(n * 4).fill(THREE.DataUtils.toHalfFloat(1));
  const cevir = Uint16Array.from({ length: 256 }, (_, i) => THREE.DataUtils.toHalfFloat((i / 255) ** 3 * tepe));
  for (let e = 0; e < 3; e++) {
    const s = a.subarray(e * n, e * n + n);
    for (let i = 0; i < n; i++) { s[i] += (s[i - 1] | 0) + (s[i - en] | 0) - (s[i - en - 1] | 0); y[i * 4 + e] = cevir[s[i]]; }
  }
  const t = new THREE.DataTexture(y, en, boy, THREE.RGBAFormat, THREE.HalfFloatType, THREE.CubeUVReflectionMapping);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
