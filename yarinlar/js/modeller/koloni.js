import { bedenKur, deri, bakisKur, damp } from '../beden.js';

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .55, gozenek: 46, kabart: .9, parlak: .25, sizma: '#b0281c', sizmaGuc: .7 }));
  const { k } = b, bak = bakisKur(b.gozler, kamera, { kirp: false });
  let ac = 0, hedef = 0, nabiz = null, vur = 0;
  b.gozler.forEach((g, i) => { g.hizK = 2.2 + (i * 7 % 5) * .9; g.gec = (i * 13 % 9) * .13; g.kirpT = 1 + i * .7; });
  let gecen = 0;
  return {
    nesne: b.nesne, yaricap: 1.36, durus: [.06, -.42, 0],
    zemin: 'radial-gradient(60vmax 30vmax at 70% 24%,#f0d2a0 0,#d79b78 26%,transparent 66%),linear-gradient(#8a6a72,#a8655a 48%,#5e2f35 78%,#2a1319)',
    zemin2: 'radial-gradient(60vmax 60vmax at 50% 42%,#a8433c 0,#5e1c26 46%,transparent 80%),#260a12',
    isik: { renk: '#fff0e0', guc: 2.9, arka: '#ff9f8a', arkaGuc: 2 },
    eylem: { ac: 'Uyandır', kapat: 'Uyut', not: 'Hepsinin aklı yerindeydi. Ceza buydu.', degistir: a => { hedef = a ? 1 : 0; gecen = 0; } },
    sesVer(a) { nabiz?.dur(.5); nabiz = null; if (a) { nabiz = ses.ugultu({ teller: [['sine', 49, .6], ['triangle', 51.5, .3]], suz: 180, titre: [.6, .25] }); nabiz.guc(.35, .8); } },
    guncelle(sn, t) {
      gecen += sn; ac = damp(ac, hedef, 2, sn);
      const e = vur; vur = (t * (.75 + ac * .4)) % 1; if (vur < e && ac > .4) (ses.gum({ guc: .8 }), setTimeout(() => ses.gum({ guc: .5, f0: 74 }), 230));
      const at = Math.exp(-vur * 7) + .6 * Math.exp(-Math.abs(vur - .28) * 12);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const o = k[`b${i}${j}`], f = i * 1.9 + j * 1.3;
        o.position.z = Math.sin(t * .9 + f) * .014; o.scale.setScalar(1 + Math.sin(t * .9 + f) * .008 + at * .022 * (.4 + ac)); o.rotation.set(Math.sin(t * .6 + f) * .02, Math.cos(t * .7 + f) * .02, 0); }
      for (const g of b.gozler) {
        g.kirpT -= sn; if (g.kirpT < -.16) g.kirpT = 2 + Math.random() * 5;
        g.hedefAcik = hedef && gecen > g.gec ? (g.kirpT < 0 ? 0 : 1) : hedef ? 0 : (g.gec < .3 ? .8 : .12); g.hizK = g.kirpT < .25 ? 22 : 4;
      }
      bak(sn, 1);
      return true;
    },
  };
}
