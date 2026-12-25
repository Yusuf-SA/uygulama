import * as THREE from 'three';

// a ile b arasını rastgele kırarak şimşek çizgisi üretir
export function kir(a, b, kaos, kat) {
  let n = [a, b];
  for (let k = 0; k < kat; k++, kaos *= 0.52) {
    const y = [n[0]];
    for (let i = 1; i < n.length; i++) {
      const o = n[i - 1].clone().lerp(n[i], 0.35 + Math.random() * 0.3);
      o.x += (Math.random() - 0.5) * kaos; o.y += (Math.random() - 0.5) * kaos * 0.6; o.z += (Math.random() - 0.5) * kaos * 0.3;
      y.push(o, n[i]);
    }
    n = y;
  }
  return n;
}

// Kameraya dönük parlak şeritler. Kamera hep z ekseninde durduğu için şeritler XY düzleminde açılır.
export class Simsek extends THREE.Mesh {
  constructor(parca = 700) {
    const g = new THREE.BufferGeometry(), yuz = [];
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(parca * 12), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('kenar', new THREE.BufferAttribute(new Float32Array(parca * 4).map((_, i) => i % 2 * 2 - 1), 1));
    for (let i = 0; i < parca; i++) { const k = i * 4; yuz.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    g.setIndex(yuz);
    super(g, new THREE.ShaderMaterial({
      uniforms: { guc: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'attribute float kenar;varying float k;void main(){k=kenar;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float guc;varying float k;
        void main(){float c=smoothstep(.16,.05,abs(k)),h=exp(-k*k*7.)*.5*(1.-abs(k));
        gl_FragColor=vec4(mix(vec3(.32,.55,1.),vec3(.93,.97,1.),c),min(c+h,1.)*guc);}`,
    }));
    this.parca = parca;
    this.frustumCulled = false;
    this.renderOrder = 3;
    this.temizle();
  }
  temizle() { this.n = 0; this.geometry.setDrawRange(0, 0); }
  cizgi(nokta, en) {
    const d = this.geometry.attributes.position, dik = nokta.map((_, i) => {
      const a = nokta[Math.max(0, i - 1)], b = nokta[Math.min(nokta.length - 1, i + 1)], x = b.x - a.x, y = b.y - a.y, u = Math.hypot(x, y) || 1;
      const w = en * (1 - 0.6 * i / nokta.length);
      return [-y / u * w, x / u * w];
    });
    for (let i = 1; i < nokta.length && this.n < this.parca; i++, this.n++) {
      [i - 1, i].forEach((q, s) => {
        const p = nokta[q], [x, y] = dik[q], k = this.n * 4 + s * 2;
        d.setXYZ(k, p.x - x, p.y - y, p.z); d.setXYZ(k + 1, p.x + x, p.y + y, p.z);
      });
    }
    d.needsUpdate = true;
    this.geometry.setDrawRange(0, this.n * 6);
  }
  set guc(g) { this.material.uniforms.guc.value = g; this.visible = g > 0.01; }
}
