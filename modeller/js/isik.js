import * as THREE from 'three';

// Metal ve parlak yüzeylerin yansıtacağı stüdyo: karanlık oda, birkaç ışık kutusu.
export function studyoKur(renderer) {
  const oda = new THREE.Scene();
  oda.add(new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      // Yumuşak geçişli zemin ışığı: üst aydınlık, önden geniş dolgu, alttan sıcak sekme
      fragmentShader: `varying vec3 p;
        float leke(vec3 y,float k){return exp(k*(dot(normalize(p),normalize(y))-1.));}
        void main(){
          float h=p.y*.5+.5;
          vec3 c=mix(vec3(.07,.05,.035),vec3(.5,.48,.45),h*h);
          c+=vec3(1.,.95,.86)*1.5*leke(vec3(-.55,.3,1.),11.);
          c+=vec3(1.,.78,.5)*.75*leke(vec3(.5,-1.,.5),7.);
          c+=vec3(1.,.9,.72)*.35*leke(vec3(.7,.1,.8),6.);
          gl_FragColor=vec4(c,1.);
        }`,
    })));
  const kutu = (x, y, z, en, boy, guc, renk = '#fff') => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(en, boy),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(renk).multiplyScalar(guc), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    oda.add(m);
  };
  kutu(-3, 9, 4, 9, 5, 7, '#fff6e6');      // tepe, ana ışık
  kutu(-10, 2, 3, 2.2, 11, 6, '#ffffff');  // sol şerit
  kutu(10, 3, -1, 3, 9, 4, '#ffe2b8');     // sağ, sıcak
  kutu(4, 1.5, 11, 1.2, 6, 3, '#ffffff');  // ön, ince
  kutu(0, 4, -11, 12, 3, 2.5, '#dfe9ff');  // arka
  const pmrem = new THREE.PMREMGenerator(renderer);
  const doku = pmrem.fromScene(oda, 0.03, 0.1, 100).texture;
  pmrem.dispose();
  oda.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
  return doku;
}
