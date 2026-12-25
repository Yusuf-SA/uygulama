// Oyunun kuralları ve ekonomisi. Ekranla ilgisi yok; dengeyi değiştirmek için AYAR yeterli.
globalThis.Mantik = (() => {
  const AYAR = {
    enUst: 11,            // son uçağın seviyesi
    hucre: 20,            // toplam park yeri
    baslangicHucre: 12,   // baştan açık park yeri
    gelirCarpani: 2.15,   // her seviye bir öncekinden kaç kat kazandırır
    fiyatTaban: 100,      // Cessna fiyatı
    fiyatSeviye: 4.6,     // seviye başına fiyat katı
    fiyatArtis: 1.12,     // her satın almada fiyat artışı
    magazaFarki: 4,       // en iyi uçağın kaç seviye altı satın alınabilir
    cevrimdisiSaat: 2,    // en fazla kaç saat çevrimdışı gelir birikir
    cevrimdisiOran: 0.5
  };

  // Yükseltmeler: fiyat(n) = n. seviyeden n+1'e geçme bedeli
  const YUKSELTME = {
    hiz:   { enCok: 8, fiyat: n => 300 * 5.5 ** n },
    sinif: { enCok: 5, fiyat: n => 20000 * 12 ** n },
    gelir: { enCok: 10, fiyat: n => 800 * 5 ** n }
  };

  const yeni = () => ({
    v: 1,
    hucre: [1, 1, ...Array(AYAR.hucre - 2).fill(0)],
    para: 100, enIyi: 1, alinan: Array(AYAR.enUst + 1).fill(0),
    yuk: { hiz: 0, sinif: 0, gelir: 0 },
    teslim: 0, zaman: Date.now(), ses: true, birlesme: 0, bitti: false
  });

  const acikHucre = s => Math.min(AYAR.hucre, AYAR.baslangicHucre + 2 * Math.max(0, s.enIyi - 3));
  const hucreSeviyesi = i => 3 + Math.ceil((i + 1 - AYAR.baslangicHucre) / 2); // hangi seviyede açılır
  const gelirKati = s => 1 + 0.25 * s.yuk.gelir;
  const ucakGeliri = (s, n) => AYAR.gelirCarpani ** (n - 1) * gelirKati(s);
  const gelir = s => s.hucre.reduce((t, n) => t + (n ? ucakGeliri(s, n) : 0), 0);
  const teslimSuresi = s => 6 - 0.45 * s.yuk.hiz;
  const teslimSeviyesi = s => 1 + s.yuk.sinif;
  const magazaSeviyesi = s => Math.max(1, s.enIyi - AYAR.magazaFarki);
  const fiyat = (s, n) => Math.ceil(AYAR.fiyatTaban * AYAR.fiyatSeviye ** (n - 1) * AYAR.fiyatArtis ** s.alinan[n]);
  const satisFiyati = n => Math.floor(AYAR.fiyatTaban * AYAR.fiyatSeviye ** (n - 1) * 0.25);
  const yukFiyati = (s, k) => s.yuk[k] >= YUKSELTME[k].enCok ? null : Math.ceil(YUKSELTME[k].fiyat(s.yuk[k]));
  // Teslimat sınıfı, en iyi uçağın 4 altını geçemez
  const yukKilitli = (s, k) => k === 'sinif' && s.yuk.sinif + 2 > s.enIyi - AYAR.magazaFarki;

  const bosYer = s => {
    const bos = [];
    for (let i = 0; i < acikHucre(s); i++) if (!s.hucre[i]) bos.push(i);
    return bos;
  };
  const koy = (s, n) => {
    const bos = bosYer(s);
    if (!bos.length) return -1;
    const i = bos[Math.floor(Math.random() * bos.length)];
    s.hucre[i] = n;
    return i;
  };

  // dt saniye ilerletir; yeni uçak indiyse park yerini döndürür, yoksa -1
  const ilerlet = (s, dt) => {
    s.para += gelir(s) * dt;
    // Park doluyken sayaç durur; yer açılınca oyuncunun satın almaya vakti kalsın
    if (!bosYer(s).length) { s.teslim = 0; return -1; }
    const sure = teslimSuresi(s);
    s.teslim = Math.min(sure, s.teslim + dt);
    if (s.teslim < sure) return -1;
    const i = koy(s, teslimSeviyesi(s));
    s.teslim = 0;
    return i;
  };

  // a'daki uçağı b'ye götürür: 'birles' | 'tasi' | 'degis' | null
  const hamle = (s, a, b) => {
    const h = s.hucre;
    if (a === b || !h[a] || b < 0 || b >= acikHucre(s)) return null;
    if (h[a] === h[b] && h[a] < AYAR.enUst) {
      h[b]++; h[a] = 0; s.birlesme++;
      return 'birles';
    }
    const sonuc = h[b] ? 'degis' : 'tasi';
    [h[a], h[b]] = [h[b], h[a]];
    return sonuc;
  };

  const satinAl = (s, n) => {
    const f = fiyat(s, n);
    if (n > magazaSeviyesi(s) || s.para < f || !bosYer(s).length) return -1;
    s.para -= f; s.alinan[n]++;
    return koy(s, n);
  };
  const sat = (s, i) => {
    const p = satisFiyati(s.hucre[i]);
    s.hucre[i] = 0; s.para += p;
    return p;
  };
  const yukselt = (s, k) => {
    const f = yukFiyati(s, k);
    if (f === null || yukKilitli(s, k) || s.para < f) return false;
    s.para -= f; s.yuk[k]++;
    return true;
  };
  const cevrimdisi = (s, sn) => gelir(s) * Math.min(sn, AYAR.cevrimdisiSaat * 3600) * AYAR.cevrimdisiOran;

  // Kayıtlı oyunu doğrular; bozuksa null
  const yukle = o => {
    if (!o || o.v !== 1 || !Array.isArray(o.hucre)) return null;
    const s = yeni(), say = (x, d, ust = Infinity) => Number.isFinite(x) ? Math.min(ust, Math.max(0, x)) : d;
    s.hucre = s.hucre.map((_, i) => Math.floor(say(o.hucre[i], 0, AYAR.enUst)));
    s.alinan = s.alinan.map((_, i) => Math.floor(say(o.alinan?.[i], 0)));
    for (const k in s.yuk) s.yuk[k] = Math.floor(say(o.yuk?.[k], 0, YUKSELTME[k].enCok));
    s.para = say(o.para, 0); s.teslim = say(o.teslim, 0); s.birlesme = say(o.birlesme, 0);
    s.enIyi = Math.max(1, Math.floor(say(o.enIyi, 1, AYAR.enUst)), ...s.hucre);
    s.zaman = say(o.zaman, Date.now()); s.ses = o.ses !== false; s.bitti = !!o.bitti;
    return s;
  };

  return { AYAR, YUKSELTME, yeni, yukle, acikHucre, hucreSeviyesi, ucakGeliri, gelir, teslimSuresi, teslimSeviyesi,
    magazaSeviyesi, fiyat, satisFiyati, yukFiyati, yukKilitli, bosYer, ilerlet, hamle, satinAl, sat, yukselt, cevrimdisi };
})();
