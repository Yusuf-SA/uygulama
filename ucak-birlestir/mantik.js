// Oyunun kuralları ve ekonomisi. Ekranla ilgisi yok; dengeyi değiştirmek için AYAR yeterli.
globalThis.Mantik = (() => {
  const AYAR = {
    enUst: 11,            // son uçağın seviyesi
    hucre: 20,            // toplam park yeri
    baslangicHucre: 12,   // baştan açık park yeri
    gelirCarpani: 2.15,   // her seviye bir öncekinden kaç kat kazandırır
    fiyatTaban: 150,      // Cessna fiyatı
    fiyatSeviye: 6.2,     // seviye başına fiyat katı
    fiyatArtis: 1.14,     // her satın almada fiyat artışı
    magazaFarki: 4,       // en iyi uçağın kaç seviye altı satın alınabilir
    cevrimdisiSaat: 2,    // en fazla kaç saat çevrimdışı gelir birikir
    cevrimdisiOran: 0.5,
    altinSans: 0.06,      // gelen kutunun altın olma ihtimali
    kutuBekleme: 7,       // dokunulmayan kutu kaç saniyede kendi açılır
    komboSure: 3,         // iki birleştirme arasında en çok kaç saniye
    turboSure: 12, turboHiz: 3, turboDolum: 0.09
  };
  // Pistin çevresinde bir tur kaç saniye (jetler hızlı, kargolar ağır). Tur kısaldıkça tur başı para da azalır.
  const TUR = [0, 10, 9, 7.5, 7, 5.5, 5, 7.5, 9, 8, 9, 8.5];

  // Yükseltmeler: fiyat(n) = n. seviyeden n+1'e geçme bedeli
  const YUKSELTME = {
    hiz:   { enCok: 8, fiyat: n => 400 * 6.5 ** n },
    sinif: { enCok: 5, fiyat: n => 40000 * 14 ** n },
    gelir: { enCok: 10, fiyat: n => 1200 * 6 ** n }
  };

  const yeni = () => ({
    v: 1,
    hucre: [1, 1, ...Array(AYAR.hucre - 2).fill(0)],
    para: 150, enIyi: 1, alinan: Array(AYAR.enUst + 1).fill(0),
    yuk: { hiz: 0, sinif: 0, gelir: 0 },
    teslim: 0, zaman: Date.now(), ses: true, muzik: true, birlesme: 0, bitti: false,
    kutu: Array(AYAR.hucre).fill(0),      // 0 açık, 1 kutu, 2 altın kutu
    kutuYas: Array(AYAR.hucre).fill(0),
    faz: Array.from({ length: AYAR.hucre }, (_, i) => (i * .37) % 1), // uçağın turdaki yeri, 0-1
    kuyruk: [],                           // ödül olarak inecek kutular: {n, tur}
    turbo: 0, turboKalan: 0,
    gorevNo: 0, gorev: { tur: 'birles', hedef: 4, yapilan: 0 }
  });

  const acikHucre = s => Math.min(AYAR.hucre, AYAR.baslangicHucre + 2 * Math.max(0, s.enIyi - 3));
  const hucreSeviyesi = i => 3 + Math.ceil((i + 1 - AYAR.baslangicHucre) / 2); // hangi seviyede açılır
  const gelirKati = s => 1 + 0.25 * s.yuk.gelir;
  const ucakGeliri = (s, n) => AYAR.gelirCarpani ** (n - 1) * gelirKati(s);
  const turParasi = (s, n) => ucakGeliri(s, n) * TUR[n];
  const gelir = s => s.hucre.reduce((t, n, i) => t + (n && !s.kutu[i] ? ucakGeliri(s, n) : 0), 0);
  const teslimSuresi = s => 6 - 0.45 * s.yuk.hiz;
  const teslimSeviyesi = s => 1 + s.yuk.sinif;
  const magazaSeviyesi = s => Math.max(1, s.enIyi - AYAR.magazaFarki);
  const fiyat = (s, n) => Math.ceil(AYAR.fiyatTaban * AYAR.fiyatSeviye ** (n - 1) * AYAR.fiyatArtis ** s.alinan[n]);
  // Üretim maliyetinin dörtte biri: bir uçak en ucuz, 4 alt seviyeden 16 uçak alınıp birleştirilerek yapılır.
  // Doğrudan fiyattan hesaplansa "al, birleştir, sat" sınırsız para kazandırırdı.
  const satisFiyati = n => {
    const k = Math.min(n - 1, AYAR.magazaFarki);
    return Math.floor(AYAR.fiyatTaban * AYAR.fiyatSeviye ** (n - 1 - k) * 2 ** k * 0.25);
  };
  const yukFiyati = (s, k) => s.yuk[k] >= YUKSELTME[k].enCok ? null : Math.ceil(YUKSELTME[k].fiyat(s.yuk[k]));
  // Teslimat sınıfı, en iyi uçağın 4 altını geçemez
  const yukKilitli = (s, k) => k === 'sinif' && s.yuk.sinif + 2 > s.enIyi - AYAR.magazaFarki;

  const bosYer = s => {
    const bos = [];
    for (let i = 0; i < acikHucre(s); i++) if (!s.hucre[i]) bos.push(i);
    return bos;
  };
  const koy = (s, n, kutu = 0) => {
    const bos = bosYer(s);
    if (!bos.length) return -1;
    const i = bos[Math.floor(Math.random() * bos.length)];
    s.hucre[i] = n; s.kutu[i] = kutu; s.kutuYas[i] = 0; s.faz[i] = 0;
    return i;
  };

  // dt saniye ilerletir. gelen: inen kutular, acilan: kendiliğinden açılanlar, tur: turunu bitirip para bırakanlar
  const ilerlet = (s, dt, hizKati = 1) => {
    const olay = { gelen: [], acilan: [], tur: [] };
    s.turboKalan = Math.max(0, s.turboKalan - dt);
    s.hucre.forEach((n, i) => {
      if (!n) return;
      if (s.kutu[i]) {
        if ((s.kutuYas[i] += dt) >= AYAR.kutuBekleme) { s.kutu[i] = 0; s.faz[i] = 0; olay.acilan.push(i); }
        return;
      }
      s.faz[i] += dt * hizKati / TUR[n];
      if (s.faz[i] >= 1) {
        s.faz[i] %= 1;
        const para = turParasi(s, n);
        s.para += para; olay.tur.push({ i, para });
      }
    });
    // Park doluyken sayaç durur; yer açılınca oyuncunun satın almaya vakti kalsın
    if (!bosYer(s).length) { s.teslim = 0; return olay; }
    if (s.kuyruk.length) { const k = s.kuyruk.shift(); olay.gelen.push(koy(s, k.n, k.tur)); return olay; }
    s.teslim += dt;
    if (s.teslim < teslimSuresi(s)) return olay;
    s.teslim = 0;
    olay.gelen.push(Math.random() < AYAR.altinSans && s.enIyi > 3 ? koy(s, altinSeviye(s), 2) : koy(s, teslimSeviyesi(s), 1));
    return olay;
  };
  const altinSeviye = s => Math.max(teslimSeviyesi(s) + 1, s.enIyi - 5);
  const kutuAc = (s, i) => {
    if (!s.kutu[i]) return false;
    s.kutu[i] = 0; s.faz[i] = 0;
    return gorevIlerle(s, 'kutu'), true;
  };

  // ---- Kombo, turbo, görev, çark ----
  const komboPara = (s, k) => k < 2 ? 0 : Math.ceil(gelir(s) * .25 * Math.min(k - 1, 8)) + 1;
  const turboDoldur = (s, k) => { if (!s.turboKalan) s.turbo = Math.min(1, s.turbo + AYAR.turboDolum + .02 * Math.min(k, 5)); };
  const turboBas = (s, bedava) => {
    if (!bedava && s.turbo < 1) return false;
    if (!bedava) s.turbo = 0;
    s.turboKalan = AYAR.turboSure;
    if (!bedava) gorevIlerle(s, 'turbo');
    return true;
  };
  const GOREV = ['birles', 'kutu', 'kombo', 'al', 'turbo', 'uret'];
  const gorevKur = s => {
    const g = s.gorevNo, tur = GOREV[g % GOREV.length], kat = Math.floor(g / GOREV.length);
    const hedef = { birles: Math.min(40, 10 + 6 * kat), kutu: Math.min(20, 6 + 3 * kat), kombo: Math.min(5, 3 + kat), al: Math.min(8, 3 + kat), turbo: 1, uret: Math.max(2, s.enIyi - 1) }[tur];
    s.gorev = { tur, hedef, yapilan: 0 };
  };
  const gorevBitti = s => s.gorev.yapilan >= (s.gorev.tur === 'uret' ? 1 : s.gorev.hedef);
  const gorevIlerle = (s, tur, x = 1) => {
    const g = s.gorev;
    if (g.tur !== tur || gorevBitti(s)) return;
    if (tur === 'kombo') g.yapilan = Math.max(g.yapilan, Math.min(x, g.hedef)); // en uzun kombo
    else if (tur === 'uret') { if (x >= g.hedef) g.yapilan = 1; }
    else g.yapilan += x;
  };
  // Çark: sekiz dilim, hepsinin şansı eşit
  const CARK = [{ sn: 30 }, { kutu: 2 }, { sn: 60 }, { turbo: 1 }, { sn: 30 }, { ucak: 1 }, { sn: 60 }, { sn: 180 }];
  const carkPara = (s, sn) => Math.ceil(gelir(s) * sn) + 50;
  const carkUcak = s => Math.max(1, Math.min(s.enIyi - 1, magazaSeviyesi(s)));
  const carkCevir = s => {
    if (!gorevBitti(s)) return -1;
    const k = Math.floor(Math.random() * CARK.length), o = CARK[k];
    if (o.sn) s.para += carkPara(s, o.sn);
    if (o.turbo) turboBas(s, true);
    if (o.kutu) s.kuyruk.push({ n: Math.max(1, Math.min(s.enIyi, altinSeviye(s))), tur: 2 });
    if (o.ucak) s.kuyruk.push({ n: carkUcak(s), tur: 1 });
    s.gorevNo++; gorevKur(s);
    return k;
  };

  // a'daki uçağı b'ye götürür: 'birles' | 'tasi' | 'degis' | null
  const hamle = (s, a, b) => {
    const h = s.hucre;
    if (a === b || !h[a] || b < 0 || b >= acikHucre(s) || s.kutu[a] || s.kutu[b]) return null;
    if (h[a] === h[b] && h[a] < AYAR.enUst) {
      h[b]++; h[a] = 0; s.birlesme++; s.faz[b] = 0;
      gorevIlerle(s, 'birles'); gorevIlerle(s, 'uret', h[b]);
      return 'birles';
    }
    const sonuc = h[b] ? 'degis' : 'tasi';
    [h[a], h[b]] = [h[b], h[a]];
    [s.faz[a], s.faz[b]] = [s.faz[b], s.faz[a]];
    return sonuc;
  };

  const satinAl = (s, n) => {
    const f = fiyat(s, n);
    if (n > magazaSeviyesi(s) || s.para < f || !bosYer(s).length) return -1;
    s.para -= f; s.alinan[n]++; gorevIlerle(s, 'al');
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
    s.zaman = say(o.zaman, Date.now()); s.ses = o.ses !== false; s.muzik = typeof o.muzik === 'boolean' ? o.muzik : s.ses; s.bitti = !!o.bitti;
    // Sonradan eklenen alanlar: eski kayıtlarda yoktur, kutular açılmış sayılır
    s.turbo = say(o.turbo, 0, 1);
    s.gorevNo = Math.floor(say(o.gorevNo, 0));
    if (o.gorev && GOREV.includes(o.gorev.tur)) s.gorev = { tur: o.gorev.tur, hedef: Math.max(1, say(o.gorev.hedef, 5)), yapilan: say(o.gorev.yapilan, 0) };
    if (Array.isArray(o.kuyruk)) s.kuyruk = o.kuyruk.slice(0, 20).map(k => ({ n: Math.max(1, Math.floor(say(k?.n, 1, AYAR.enUst))), tur: k?.tur === 2 ? 2 : 1 }));
    return s;
  };

  return { AYAR, YUKSELTME, TUR, CARK, kutuAc, komboPara, turboDoldur, turboBas, gorevIlerle, gorevBitti, carkPara, carkUcak, carkCevir, yeni, yukle, acikHucre, hucreSeviyesi, ucakGeliri, gelir, teslimSuresi, teslimSeviyesi,
    magazaSeviyesi, fiyat, satisFiyati, yukFiyati, yukKilitli, bosYer, ilerlet, hamle, satinAl, sat, yukselt, cevrimdisi };
})();
