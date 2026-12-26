import { bedenKur, deri, bakisKur, damp } from '../beden.js';

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .78, gozenek: 34, kabart: 1.1, parlak: 0, sizmaGuc: .25 }));
  const { k } = b, bak = bakisKur(b.gozler, kamera);
  b.ag.position.set(0, .08, -.1);
  let yuru = 0, hedef = 0, faz = 0, adim = -1;
  const bacak = (u, y, f) => { // kaldır, ileri at, bas
    const s = Math.sin(f), kalk = Math.max(0, Math.cos(f)) * yuru;
    k[u + '1' + y].rotation.x = -s * .3 * yuru - kalk * .12;
    k[u + '2' + y].rotation.x = kalk * (u === 'on' ? .75 : .6);
    k[u + '3' + y].rotation.x = -kalk * .3 + s * .22 * yuru;
  };
  return {
    nesne: b.nesne, yaricap: 1.3, durus: [.06, -.42, 0],
    zemin: 'radial-gradient(60vmax 34vmax at 74% 34%,#ffdf9e 0,#f0b060 18%,transparent 60%),linear-gradient(#a5623d 0,#d08a4c 40%,#8a4a30 66%,#33201b)',
    zemin2: 'radial-gradient(60vmax 40vmax at 60% 40%,#ffd9a0 0,#e58d4a 22%,transparent 64%),linear-gradient(#7a3b35,#c96f3f 45%,#7c3a2a 70%,#2a1716)',
    isik: { renk: '#ffe2b4', guc: 3.4, arka: '#ffb36b', arkaGuc: 2.4 },
    eylem: { ac: 'Yürüt', kapat: 'Durdur', not: 'Boyu kırk metreyi bulurdu. Türün sonunu bir buzul çağı getirdi.', degistir: a => { hedef = a ? 1 : 0; } },
    guncelle(sn, t) {
      yuru = damp(yuru, hedef, 2.4, sn);
      faz += sn * 2.1 * yuru;
      const n = Math.floor(faz / Math.PI * 2);
      if (n !== adim && yuru > .5) { adim = n; ses.gum({ guc: .9, f0: 78, f1: 30, sure: .2, hisir: .35 }); }
      bacak('on', 'L', faz); bacak('ar', 'R', faz + .6); bacak('on', 'R', faz + Math.PI); bacak('ar', 'L', faz + Math.PI + .6);
      k.kok.position.y = k.kok.userData.ev.y + Math.abs(Math.sin(faz)) * .025 * yuru;
      k.kok.rotation.z = Math.sin(faz) * .035 * yuru;
      k.gogus.rotation.z = -Math.sin(faz) * .05 * yuru; k.gogus.scale.setScalar(1 + Math.sin(t * 1.1) * .008);
      k.boyun.rotation.set(Math.sin(t * .5) * .05 + Math.sin(faz * 2) * .05 * yuru, Math.sin(t * .33) * .12, 0);
      k.bas.rotation.set(Math.sin(t * .5 + .8) * .06, Math.sin(t * .33 + .5) * .14, Math.sin(t * .27) * .05);
      for (let i = 1; i <= 4; i++) k['d' + i].rotation.set(Math.sin(t * 1.1 - i * .7) * .09 * i ** .5 + Math.sin(faz * 2 - i) * .06 * yuru, 0, Math.sin(t * .8 - i * .6) * .12 + Math.sin(faz - i * .6) * .12 * yuru);
      bak(sn);
      return true;
    },
  };
}
