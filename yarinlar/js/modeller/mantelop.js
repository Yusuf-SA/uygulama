import { bedenKur, deri, bakisKur, damp } from '../beden.js';

export function kur({ kamera, veri, ses }) {
  const b = bedenKur(veri, deri({ puruz: .72, gozenek: 90, kabart: .8, parlak: 0, sizmaGuc: .35 }));
  const { k } = b, bak = bakisKur(b.gozler, kamera, { sinir: .4 });
  b.ag.position.set(0, -.12, .03);
  let sarki = 0, hedef = 0, kulak = 0, ezgi = null;
  return {
    nesne: b.nesne, yaricap: 1.36, durus: [.06, -.78, 0],
    zemin: 'radial-gradient(50vmax 26vmax at 22% 30%,#fdf0c4 0,#e9d79a 22%,transparent 64%),linear-gradient(#5f9a98 0,#a9bf97 42%,#7d8a4c 62%,#2f3b22 88%,#1d2616)',
    zemin2: 'radial-gradient(60vmax 40vmax at 30% 34%,#f1c2a0 0,#b9788a 30%,transparent 68%),linear-gradient(#2f3a63,#7a5a7c 46%,#4d4552 66%,#1b1b2a)',
    isik: { renk: '#fff0cf', guc: 3.3, arka: '#c9e6ff', arkaGuc: 1.8 },
    eylem: { ac: 'Şarkısını dinle', kapat: 'Sustur', not: 'Her şeyi hatırlıyor, hiçbir şey yapamıyordu. Kuşaktan kuşağa ağıtlar söylediler.', degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { ezgi?.dur(.4); ezgi = a ? ses.agit() : null; },
    guncelle(sn, t) {
      sarki = damp(sarki, hedef, 1.6, sn);
      const n = Math.sin(t * .8), s = Math.sin(t * 1.35) * sarki;
      k.gogus.scale.setScalar(1 + n * .012 + s * .012);
      k.boyun.rotation.set(.1 + n * .03 - sarki * .28, Math.sin(t * .31) * .16 * (1 - sarki), 0);
      k.boyun2.rotation.set(.05 - sarki * .22 + s * .04, Math.sin(t * .31 + .3) * .14, 0);
      k.bas.rotation.set(-.08 - sarki * .3 + s * .06, Math.sin(t * .31 + .6) * .2 * (1 - sarki * .6) + s * .06, Math.sin(t * .23) * .07);
      k.kuyruk.rotation.set(0, 0, Math.sin(t * 2.3) * .28 * (.5 + .5 * Math.sin(t * .4)));
      kulak = Math.max(0, Math.sin(t * .7)) ** 12; // ara sıra ön ayağını kaldırıp vurur
      k.on1L.rotation.x = -kulak * .5; k.on2L.rotation.x = kulak * .95; k.on3L.rotation.x = kulak * .3;
      k.kok.rotation.z = Math.sin(t * .5) * .012;
      for (const g of b.gozler) g.hedefAcik = 1 - sarki * .62;
      bak(sn);
      return true;
    },
  };
}
