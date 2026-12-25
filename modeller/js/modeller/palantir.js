import * as THREE from 'three';
import { torna, purus } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.position.y = 0.12;
  nesne.add(ic);

  // Karartılmış cam küre: yansımayı standart malzeme verir, içini gölgelendirici doldurur
  const u = { doku: { value: purus(256, 6, 5) }, zaman: { value: 0 }, goz: { value: 0 }, bak: { value: new THREE.Vector2() } };
  const cam = new THREE.MeshStandardMaterial({ color: '#07080c', roughness: 0.05, metalness: 0, emissive: '#fff' });
  cam.duman = u.doku.value; // malzemeyle birlikte bellekten silinsin
  cam.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = 'varying vec3 vN,vYer,vMerkez,vGoz;\n' + s.vertexShader.replace('#include <fog_vertex>', `
      vN = position; vYer = (modelViewMatrix*vec4(position,1.)).xyz; vMerkez = (modelViewMatrix*vec4(0.,0.,0.,1.)).xyz;
      vGoz = (vec4(-vYer,0.)*modelViewMatrix).xyz; // bakış yönü, küre eksenlerinde`);
    s.fragmentShader = `uniform sampler2D doku;uniform float zaman,goz;uniform vec2 bak;varying vec3 vN,vYer,vMerkez,vGoz;
      float n2(vec2 p){return textureLod(doku,p,0.).r;} // sabit düzey: açı dönüşünde çizgi oluşmasın
      ` + s.fragmentShader.replace('#include <emissivemap_fragment>', `
      {
        vec3 p = normalize(vN), g = normalize(refract(-normalize(vGoz), p, .72));
        // Duman: ışın boyunca altı katmandan örnek
        float boy = -2. * dot(g, p), duman = 0., kor = 0.;
        for (int i = 0; i < 6; i++) {
          float t = (float(i) + .6) / 6.;
          vec3 q = p + g * boy * t;
          float a = zaman * .07 + q.y * .9; // tepeye doğru burulur
          q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;
          float w = n2(q.xy * .22 + vec2(zaman * .008, 0.)) - .47;
          float d = n2(q.xy * .34 + w * .5 + vec2(0., zaman * .013)) * .5 + n2(q.zy * .31 - w * .4 + .37) * .5;
          d = smoothstep(.46, .74, d) * smoothstep(1., .55, length(q));
          duman += d * (1. - t * .55); kor += d * t;
        }
        vec3 c = mix(vec3(.10, .15, .34), vec3(.5, .62, .95), clamp(duman * .7, 0., 1.)) * duman * .3 + vec3(.012, .018, .04);
        c = mix(c, vec3(.75, .13, .02) * duman * .34 + vec3(.5, .1, .01) * kor * .12, goz);

        // Göz: hep izleyene dönük
        vec2 e = (vYer - vMerkez).xy * 1.12 - bak;
        float r = length(e), aci = atan(e.y, e.x) / 6.2832;
        float ak = max(goz, .001), kapak = .44 * ak * (1. - pow(abs(e.x) / .84, 1.7));
        float lif = n2(vec2(aci * 2., r * .35 - zaman * .10)) * .6 + n2(vec2(aci * 5. + .3, r * .8 - zaman * .19)) * .4;
        float dil = n2(vec2(e.x * .55, e.y * .4 - zaman * .16)) - .45;
        float icte = smoothstep(-.05, .07, kapak - abs(e.y) + dil * .16);
        float isi = clamp(1.25 - r * 1.35 + (lif - .5) * 1.7, 0., 1.6);
        vec3 ates = vec3(1.7, .16, .01) * smoothstep(.0, .4, isi) + vec3(1.2, .75, .02) * smoothstep(.35, .95, isi) + vec3(.7, .8, .4) * smoothstep(.95, 1.5, isi);
        float yarik = .085 * (1. - pow(min(abs(e.y) / (.43 * ak), 1.), 1.6));
        ates *= smoothstep(yarik - .01, yarik + .05, abs(e.x) + (lif - .5) * .015);
        float cevre = exp(-max(length(e * vec2(.75, 1.25)) - .28, 0.) * 3.6) * (.5 + 1.1 * lif);
        c += (ates * icte + vec3(.95, .17, .015) * cevre * (1. - icte) * .75) * smoothstep(0., .35, goz);
        totalEmissiveRadiance = c;
      }`);
  };
  ic.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), cam));

  // Kaide: karartılmış tunçtan halka ve küreyi tutan dört pençe
  const tunc = new THREE.MeshStandardMaterial({ color: '#6d6152', metalness: 1, roughness: 0.36 });
  ic.add(new THREE.Mesh(torna([[0, -1.32], [.74, -1.32], [.8, -1.29], [.8, -1.24], [.7, -1.2], [.62, -1.12], [.6, -1.02], [.66, -.96], [.68, -.9], [.64, -.86], [.56, -.88], [.5, -1.0], [0, -1.05]], 96), tunc));
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + Math.PI / 4;
    const yol = new THREE.CatmullRomCurve3([[.78, -1.26], [.92, -1.05], [.93, -.82], [.955, -.62], [.985, -.44], [1.0, -.3]].map(([r, y]) => new THREE.Vector3(r * Math.sin(a), y, r * Math.cos(a))));
    const g = new THREE.TubeGeometry(yol, 40, 1, 10), p = g.attributes.position, v = new THREE.Vector3(), m = new THREE.Vector3();
    for (let j = 0; j <= 40; j++) { // uca doğru incelir
      yol.getPointAt(j / 40, m);
      const k = 0.075 * (1 - 0.86 * (j / 40) ** 1.6);
      for (let q = 0; q <= 10; q++) { const n = j * 11 + q; v.fromBufferAttribute(p, n).sub(m).multiplyScalar(k).add(m); p.setXYZ(n, v.x, v.y, v.z); }
    }
    g.computeVertexNormals();
    ic.add(new THREE.Mesh(g, tunc));
  }
  const isik = new THREE.PointLight('#ff6a1c', 0, 0, 1.5);
  isik.position.set(0, -0.7, 1.7);
  const sahne = new THREE.Group();
  sahne.add(isik);

  let acik = false, ugultu = null, ates = null, kac = 0;
  const hedef = new THREE.Vector2();
  return {
    nesne, sahne,
    yaricap: 1.34,
    durus: [0.16, 0.4, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#565e72 0%,#2c303c 48%,#101218 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#6a2410 0%,#2c0d08 48%,#0b0403 100%)',
    eylem: {
      ac: 'İçine bak', kapat: 'Gözünü kaçır', not: 'Uzakları gösterir. Ama bakarken seni de gören biri vardır.',
      degistir(d) { acik = d; if (azHareket) { u.goz.value = +d; isik.intensity = d ? 7 : 0; } },
    },
    sesVer(d) {
      if (d) {
        ugultu = ses.ugultu({ teller: [['sawtooth', 41, .5], ['sawtooth', 41.6, .5], ['triangle', 61.5, .35], ['sine', 123.4, .22]], suz: 260, titre: [0.35, .4] });
        ugultu.hiz(0.6, 0.001); ugultu.hiz(1, 0.9); ugultu.guc(0.42, 0.7);
        ates = ses.dongu('ates', 0.55); ates.guc(0.5, 0.9);
      } else { ugultu?.hiz(0.5, 0.4); ugultu?.dur(0.4); ates?.dur(0.3); ugultu = ates = null; }
    },
    guncelle(sn, gecen) {
      if (azHareket) return false;
      u.zaman.value = gecen;
      u.goz.value = THREE.MathUtils.damp(u.goz.value, +acik, acik ? 2 : 4, sn);
      // Göz arada bir başka yere bakar
      if ((kac -= sn) < 0) { kac = 0.8 + Math.random() * 2; hedef.set((Math.random() - .5) * .26, (Math.random() - .5) * .12); if (Math.random() < .45) hedef.set(0, 0); }
      u.bak.value.lerp(hedef, Math.min(1, 6 * sn));
      isik.intensity = u.goz.value * (7 + 1.5 * Math.sin(gecen * 7.3) + Math.sin(gecen * 17));
      return true; // duman hep akar
    },
  };
}
