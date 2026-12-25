import * as THREE from 'three';
import { snitchYap } from './altin-snitch.js';
import { kivilcimlar } from '../parca.js';

const TUR = 5, CEZA = 1; // kaç yakalama, boşa dokunuşun eklediği saniye
const yaz = s => s.toFixed(1).replace('.', ',');

export function kur({ ses, alan, eylemKapat, ipucu, bilgi }) {
  const nesne = new THREE.Group(), { ic, kanat } = snitchYap(), govde = new THREE.Group();
  const OLCEK = 0.3;
  govde.scale.setScalar(OLCEK);
  govde.add(ic);
  nesne.add(govde);
  const sahne = kivilcimlar({ sayi: 60, renk: '#ffe9a8', genis: 1.6, boy: 1.8, tane: 0.9 });

  const yer = new THREE.Vector2(), hiz = new THREE.Vector2(), hedef = new THREE.Vector2(), v = new THREE.Vector2();
  let oynuyor = false, tur = 0, sure = 0, ceza = 0, bekle = 0, yakalandi = 0, viz = null, kacis = 0, titre = 0, enIyi = 0, sonYazi = '';
  try { enIyi = +localStorage.getItem('snitch-en-iyi') || 0; } catch {}
  const KURAL = `Uçan Snitch’e dokun, ${TUR} kez yakala. Boşa dokunuş ${CEZA} saniye ekler.`;
  ipucu(KURAL);

  const sinir = () => { const a = alan(); return { x: Math.max(0.2, a.x - 0.42), y: Math.max(0.2, a.y - 0.3) }; };
  function yeniHedef(uzak = 0.8) {
    const s = sinir();
    for (let i = 0; i < 12; i++) {
      hedef.set((Math.random() * 2 - 1) * s.x, (Math.random() * 2 - 1) * s.y);
      if (hedef.distanceTo(yer) > uzak) break;
    }
  }
  function bitir() {
    const toplam = sure + ceza, rekor = !enIyi || toplam < enIyi;
    if (rekor) { enIyi = toplam; try { localStorage.setItem('snitch-en-iyi', toplam.toFixed(2)); } catch {} }
    ipucu(rekor ? `${yaz(toplam)} saniye. Yeni rekorun bu!` : `${yaz(toplam)} saniye. En iyi süren ${yaz(enIyi)} saniye.`);
    oynuyor = false;
    if (rekor) ses.cal('parilti', { guc: 0.8, gecikme: 0.15 });
    eylemKapat();
  }

  const model = {
    nesne, sahne,
    yaricap: 1.75,
    durus: [0.15, 0, 0],
    zemin: 'radial-gradient(100% 70% at 50% 40%,#4f8fbb 0%,#2a628c 46%,#143a5a 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 36%,#7db7d9 0%,#3a7eae 46%,#17466c 100%)',
    eylem: {
      ac: 'Başla', kapat: 'Bırak', not: '',
      degistir(d) {
        if (d) { oynuyor = true; tur = 0; sure = ceza = 0; bekle = 0.15; kacis = 0.35; yakalandi = 0; sonYazi = ''; this.ac = 'Yeniden oyna'; yeniHedef(); }
        else if (oynuyor) { oynuyor = false; ipucu(KURAL); }
      },
    },
    sesVer(d) {
      if (d) { ses.onYukle('metal', 'kanat', 'savrulma', 'parilti'); viz?.dur(); viz = ses.vizilti({ orta: 1700, vurus: 26 }); viz.guc(0.2, 0.2); ses.cal('kanat', { guc: 0.7, hiz: 1.5 }); }
      else { viz?.dur(0.2); viz = null; }
    },
    dokun({ x, y, birim }) {
      if (!oynuyor || yakalandi > 0 || kacis > 0) return; // yeni havalanmışken dokunuş sayılmaz: aynı yere art arda basmak işe yaramasın
      const uzak = v.set(x, y).distanceTo(yer);
      if (uzak < Math.max(46 * birim, OLCEK * 1.25)) {
        tur++;
        yakalandi = tur < TUR ? 0.75 : 0.9;
        hiz.set(0, 0);
        titre = 1;
        sahne.position.set(yer.x, yer.y, 0);
        viz?.guc(0, 0.05);
        ses.cal('metal', { guc: 0.8, hiz: 1.3 }); ses.cal('parilti', { guc: 0.5, hiz: 1 + tur * 0.12 });
      } else {
        ceza += CEZA;
        ses.cal('savrulma', { guc: 0.35, hiz: 1.7 });
        if (uzak < 1) { bekle = 0; yeniHedef(1); } // yakınına vurunca ürküp kaçar
      }
    },
    guncelle(sn, z) {
      titre *= Math.exp(-3 * sn);
      sahne.ayarla(z * 6, titre > 0.03 ? titre : 0);
      let acikKanat = 1;
      if (oynuyor && yakalandi > 0) {
        yakalandi -= sn;
        acikKanat = 0.15;
        if (yakalandi <= 0) {
          if (tur >= TUR) bitir();
          else { bekle = 0; kacis = 0.35; yeniHedef(1); viz?.guc(0.2, 0.05); }
        }
      } else if (oynuyor) {
        sure += sn;
        kacis -= sn;
        bekle -= sn;
        const kalan = v.copy(hedef).sub(yer), d = kalan.length();
        // Her tur daha hızlı uçar, daha kısa durur
        if (bekle > 0) hiz.multiplyScalar(Math.exp(-7 * sn));
        else if (d < 0.12) { bekle = Math.max(0.12, 0.62 - tur * 0.1) * (0.6 + Math.random() * 0.8); yeniHedef(); }
        else hiz.lerp(kalan.multiplyScalar(Math.min(2.6 + tur * 0.65, d * 7) / d), Math.min(1, (5 + tur) * sn));
        yer.addScaledVector(hiz, sn);
      } else {
        // Oyun dışında ortada süzülür
        yer.lerp(v.set(0.12 * Math.sin(z * 1.3), 0.1 * Math.sin(z * 2.1)), Math.min(1, 3 * sn));
        hiz.set(0, 0);
      }
      const s = sinir();
      yer.set(THREE.MathUtils.clamp(yer.x, -s.x, s.x), THREE.MathUtils.clamp(yer.y, -s.y, s.y));
      const hareketli = yakalandi > 0 ? 0 : 1;
      govde.position.set(yer.x + 0.03 * Math.sin(z * 5.1) * hareketli, yer.y + 0.035 * Math.sin(z * 7.3) * hareketli, 0);
      govde.rotation.set(-hiz.y * 0.12, hiz.x * 0.16, -hiz.x * 0.13);
      govde.scale.setScalar(OLCEK * (1 + 0.35 * titre));
      this.p = THREE.MathUtils.damp(this.p ?? 1, acikKanat, 14, sn);
      kanat(this.p, this.p * (0.12 + 0.62 * Math.sin(z * 34)));
      viz?.hiz(1 + Math.min(0.6, hiz.length() * 0.1));
      if (oynuyor) {
        const y = `${tur} / ${TUR} · ${yaz(sure + ceza)} sn`;
        if (y !== sonYazi) bilgi(sonYazi = y);
      }
      return true;
    },
  };
  kanat(1, 0);
  return model;
}
