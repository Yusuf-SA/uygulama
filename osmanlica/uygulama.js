{
const ana = document.getElementById("ana"), kok = document.documentElement;
const ZWJ = "\u200d", ZWNJ = "\u200c";

/* ---------- kayıt ---------- */
const ANAHTAR = "osmanlica-v1";
// bitti: {dersNo: yüzde}, kart: {kelime: {k: kutu, g: gün}}, gunler: çalışılan günler
let kayit = { bitti: {}, kart: {}, gunler: [], yazi: "nesih" };
try { kayit = Object.assign(kayit, JSON.parse(localStorage.getItem(ANAHTAR))); } catch {}
const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch {} };
const bugun = () => { const t = new Date(); return Math.round(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5); };
const calisildi = () => { if (!kayit.gunler.includes(bugun())) kayit.gunler.push(bugun()); kaydet(); };
const seri = () => { let g = bugun(), n = 0; if (!kayit.gunler.includes(g)) g--; while (kayit.gunler.includes(g)) { n++; g--; } return n; };

/* ---------- yardımcılar ---------- */
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const coz = s => { const [o, l, a = ""] = s.split("|"); return { o, l, a }; };
const dersKelime = d => [...(d.kelimeler || []), ...(d.kurallar || []).flatMap(k => k[2])].map(coz);
const HEPSI = []; // bütün kelimeler, tekrarsız
DERSLER.forEach((d, i) => dersKelime(d).forEach(k => HEPSI.some(x => x.o === k.o) || HEPSI.push({ ...k, d: i })));
const harfBul = c => HARFLER.find(h => h[0] === c);
// Rika ve talik yazı tiplerinde ڭ yok; elyazmalarındaki gibi düz kef gösterilir.
const goster = w => kayit.yazi === "nesih" ? w : w.replace(/ڭ/g, "ك");
const O = (w, c = "", nesih) => `<span class="o ${nesih ? "n " : ""}${c}" lang="ota">${nesih ? w : goster(w)}</span>`;
const baglar = c => c && c !== ZWNJ && !BAGLANMAZ.includes(c);
const parcala = w => { const h = [...w]; return h.map((c, i) => (i && baglar(h[i - 1]) ? ZWJ : "") + c + (i < h.length - 1 && baglar(c) ? ZWJ : "")); };
const bicimler = c => baglar(c)
  ? [["yalın", c], ["başta", c + ZWJ], ["ortada", ZWJ + c + ZWJ], ["sonda", ZWJ + c]]
  : [["yalın, başta", c], ["ortada, sonda", ZWJ + c]];
const bicimHTML = c => `<div class="bicim">${bicimler(c).map(([a, b]) => `<span>${O(b, "", 1)}${a}</span>`).join("")}</div>`;
const kelimeHTML = l => `<div class="klist">${l.map(k => `<div>${O(k.o)}<b>${k.l}</b>${k.a ? `<small>${k.a}</small>` : ""}</div>`).join("")}</div>`;
const sade = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
const rakam = n => String(n).replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]);
const yaziSec = () => `<div class="sec" role="group" aria-label="Yazı türü">${[["nesih", "Nesih"], ["rika", "Rika"], ["talik", "Talik"]].map(([k, a]) => `<button data-a="yazi" data-v="${k}" aria-pressed="${kayit.yazi === k}">${a}</button>`).join("")}</div>`;

/* ---------- çizimler ---------- */
// Karonun bir köşesi; dört karo yan yana gelince tam bir gül oluşur.
const kose = (a, b, c) => `<path d="M0 0H27A27 27 0 0 1 0 27Z" fill="${a}"/><path d="M0 0C9 2 19 8 21 21C8 19 2 9 0 0Z" fill="${b}"/><path d="M0 0H17A17 17 0 0 1 12 5ZM0 0V17A17 17 0 0 0 5 12Z" fill="${c}"/><path d="M0 34C5 34 8 32 9 28C12 33 7 40 0 40ZM34 0C34 5 32 8 28 9C33 12 40 7 40 0Z" fill="${b}"/>`;
const karo = tur => { const r = { bos: ["#1a43a8", "#d63c26", "#5cc3d0"], bitti: ["#5cc3d0", "#fff", "#d63c26"], sira: ["#fff", "#1a43a8", "#5cc3d0"] }[tur];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${[0, 90, 180, 270].map(d => `<g transform="rotate(${d} 50 50)">${kose(...r)}</g>`).join("")}</svg>`; };
const friz = `<svg class="friz" aria-hidden="true"><defs><pattern id="lale" width="116" height="58" patternUnits="userSpaceOnUse"><path fill="#fff" d="M0 0H116V58H0Z"/><path fill="none" stroke="#128a9c" stroke-width="4" d="M0 58C0 20 58 20 58 58M58 58C58 20 116 20 116 58"/><path fill="#128a9c" d="M58 58C50 48 46 40 47 28C55 36 58 46 58 58C58 46 61 36 69 28C70 40 66 48 58 58Z"/><path fill="#d63c26" d="M58 34C46 30 45 16 50 4C53 9 55 11 58 2C61 11 63 9 66 4C71 16 70 30 58 34Z"/><path fill="#fff" d="M58 29C54 24 55 16 58 11C61 16 62 24 58 29Z"/><g fill="#1a43a8"><path d="M0 16A12 12 0 0 1 0 40ZM116 16A12 12 0 0 0 116 40Z"/></g><g fill="#5cc3d0"><path d="M0 22A6 6 0 0 1 0 34ZM116 22A6 6 0 0 0 116 34Z"/></g></pattern></defs><rect width="100%" height="58" fill="url(#lale)"/></svg>`;

/* ---------- soru üretimi ---------- */
const celdir = (havuz, dogru, al, n = 3) => { // al(x) değeri farklı olan n şık
  const gor = new Set([al(dogru)]), s = []; for (const x of havuz) { if (s.length === n) break; if (!gor.has(al(x))) { gor.add(al(x)); s.push(x); } } return s; };
const secSoru = (soru, buyuk, buyukO, siklar, sikO, dogru, not, w) => { const s = kar(siklar); return { t: "sec", soru, buyuk, buyukO, siklar: s, sikO, d: s.indexOf(dogru), not, w }; };
const benzer = k => kar(HEPSI).sort((a, b) => puan(b, k) - puan(a, k)); // yakın uzunluk, ortak harf
const puan = (x, k) => [...new Set(x.o)].filter(c => k.o.includes(c)).length * 2 - Math.abs(x.o.length - k.o.length) + (x.o[0] === k.o[0] ? 2 : 0) + (x.d <= (k.d ?? 0) ? 3 : 0);
const notu = k => `${k.l}${k.a ? `: ${k.a}` : ""}`;
const okuSoru = k => secSoru("Bu nasıl okunur?", k.o, 1, [k, ...celdir(benzer(k), k, x => x.l)].map(x => x.l), 0, k.l, notu(k), k.o);
const bulSoru = k => secSoru("Hangisi bu kelime?", k.l, 0, [k, ...celdir(benzer(k), k, x => x.o)].map(x => x.o), 1, k.o, notu(k), k.o);
const kurSoru = k => { const h = [...k.o].filter(c => c !== ZWNJ);
  const ek = kar([..."اوهیبتدرلمنسكقگغطصشزحخع"].filter(c => !h.includes(c))).slice(0, 3);
  return { t: "kur", soru: "Harfleri sırayla dizip kelimeyi yazın.", buyuk: k.l, hedef: h.join(""), tas: kar([...h, ...ek]), yer: [], not: notu(k), w: k.o }; };
const harfSoru = (h, i, grup) => { const havuz = [...kar(grup.filter(x => x !== h)), ...kar(HARFLER)];
  if (i % 3 === 0) return secSoru("Bu harfin adı ne?", h[0], 1, [h, ...celdir(havuz, h, x => x[1])].map(x => x[1]), 0, h[1], `${h[1]}, sesi: ${h[2]}`);
  if (i % 3 === 1) { const b = bicimler(h[0]).slice(1), f = b[Math.random() * b.length | 0];
    return secSoru(`Bu, hangi harfin ${f[0]} aldığı biçim?`, f[1], 1, [h, ...celdir(havuz, h, x => x[0])].map(x => x[0]), 1, h[0], `${h[1]}, sesi: ${h[2]}`); }
  return secSoru("Hangisi bu harf?", h[1], 0, [h, ...celdir(havuz, h, x => x[0])].map(x => x[0]), 1, h[0], `${h[1]}, sesi: ${h[2]}`); };
const sayiSoru = n => { const s = String(n), y = new Set(); while (y.size < 3) { const a = [...s]; a[Math.random() * a.length | 0] = String(Math.random() * 10 | 0); const v = String(+a.join("")); if (v !== s && v.length === s.length) y.add(v); }
  return Math.random() < .5 ? secSoru("Bu sayı kaç?", rakam(s), 1, [s, ...y], 0, s, `${s} yılı`.replace(/^(\d{1,3}) yılı$/, "$1")) : secSoru("Bu sayı nasıl yazılır?", s, 0, [s, ...y].map(rakam), 1, rakam(s), `${s} = ${rakam(s)}`); };
const karisik = l => l.map((k, i) => i % 4 === 3 && [...k.o].length < 9 && !/[\s\u0654]/.test(k.o) ? kurSoru(k) : i % 4 === 1 ? bulSoru(k) : okuSoru(k));
const sorular = no => { const d = DERSLER[no], kl = kar(dersKelime(d)).map(k => ({ ...k, d: no }));
  if (d.tekrar) return karisik(kar(HEPSI).slice(0, 20));
  if (d.rakam) return [...[1453, 1299, 1923, 1071, 1335].map(sayiSoru), ...Array.from({ length: 4 }, () => sayiSoru(10 + Math.random() * 90 | 0)), ...karisik(kl.slice(0, 4))];
  if (d.harfler) { const g = [...d.harfler].map(harfBul); return [...kar(g).map((h, i) => harfSoru(h, i, g)), ...karisik(kl.slice(0, 8))]; }
  return karisik(kl.slice(0, 13)); };

/* ---------- durum ---------- */
let S = { gor: "dersler", coz: 0, harf: "ب", sinav: null, kart: null, ara: "", filt: "", metin: 0, acik: [], hepsi: false, yaz: "ب", kilavuz: true };
const siradaki = () => { const i = DERSLER.findIndex((_, i) => kayit.bitti[i] == null); return i; };

/* ---------- görünümler ---------- */
const G = {
  dersler() {
    const n = siradaki(), bit = Object.keys(kayit.bitti).length, s = seri(), [w, l, ses, not] = COZUM[S.coz];
    return `<section class="bant giris"><div class="ic">
      <div><h1>Eski yazıyı okumayı öğrenin</h1>
      <p>Osmanlıca bildiğiniz Türkçedir; yalnızca harfleri başka. On iki kısa derste harfleri, kelimeleri ve ilk metinlerinizi okuyun.</p>
      <a class="dg" href="${n < 0 ? "#okuma" : `#ders-${n + 1}`}">${n < 0 ? "Metin okumaya geç" : bit ? `Devam et: ${DERSLER[n].ad}` : "İlk derse başla"}</a>
      <small>${bit ? `${bit} / ${DERSLER.length} ders bitti${s ? `, ${s} gündür çalışıyorsunuz` : ""}` : "Her derste kısa bir anlatım ve alıştırma var"}</small></div>
      <div class="levha">${O(w, "btn")}
        <div class="parca" aria-label="Kelimenin harfleri, sağdan sola">${parcala(w).map((p, i) => `<span>${O(p, "", 1)}<i>${ses[i]}</i></span>`).join("")}</div>
        <strong>${l}</strong><p>${not}</p>
        <div class="dizi">${yaziSec()}<button class="dg" data-a="coz">Başka kelime</button></div></div>
    </div></section>${friz}
    <section class="bant duvar"><div class="ic"><h2>Dersler</h2><ol class="cini">${DERSLER.map((d, i) => { const b = kayit.bitti[i], t = b != null ? "bitti" : i === n ? "sira" : "bos";
      return `<li class="${t}"><a href="#ders-${i + 1}">${karo(t)}${O(d.simge, "", 1)}<b>${d.ad}</b><small>${b != null ? `%${b} doğru` : i === n ? "Sıradaki ders" : `Ders ${i + 1}`}</small></a></li>`; }).join("")}</ol></div></section>`;
  },
  harfler() {
    const h = harfBul(S.harf), k = coz(h[4]), i = HARFLER.indexOf(h);
    const l = HEPSI.filter(x => x.o.includes(h[0])).slice(0, 4);
    return `<section class="bant ayrinti"><div class="ic">${O(h[0], "dev", 1)}<div>
      <h1>${h[1][0].toLocaleUpperCase("tr") + h[1].slice(1)}</h1><p>Sesi: <b>${h[2]}</b></p>${bicimHTML(h[0])}<p>${h[3]}</p>
      <div class="dizi">${[k, ...l.filter(x => x.o !== k.o)].slice(0, 4).map(x => `<span>${O(x.o)} ${x.l}</span>`).join("<span>·</span>")}</div>
      <div class="dizi"><button class="dg ik" data-a="harf" data-v="${HARFLER[(i + 32) % 33][0]}">Önceki</button><button class="dg ik" data-a="harf" data-v="${HARFLER[(i + 1) % 33][0]}">Sonraki</button><button class="dg" data-a="harfyaz">Bu harfi yaz</button></div>
    </div></div></section>
    <section class="bant"><div class="ic"><h2>33 harf, sağdan sola</h2><div class="tablo">${HARFLER.map(x => `<button data-a="harf" data-v="${x[0]}" aria-pressed="${x === h}">${O(x[0], "", 1)}${x[1]}</button>`).join("")}</div></div></section>`;
  },
  ders(no) {
    if (S.sinav && S.sinav.no === no) return S.sinav.i < S.sinav.s.length ? sinavHTML() : sonHTML();
    const d = DERSLER[no];
    return `<section class="bant"><div class="dar"><a class="geri" href="#dersler">Derslere dön</a><h1>${d.ad}</h1><p>${d.giris}</p>
      ${d.harfler ? `<div>${[...d.harfler].map(harfBul).map(h => `<div class="hrow">${O(h[0], "", 1)}<div><h3>${h[1]}: ${h[2]}</h3><p>${h[3]}</p>${bicimHTML(h[0])}</div></div>`).join("")}</div>` : ""}
      ${d.rakam ? `<div class="klist">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<div>${O(rakam(n), "", 1)}<b>${n}</b></div>`).join("")}</div>` : ""}
      ${(d.kurallar || []).map(k => `<div><h3>${k[0]}</h3><p>${k[1]}</p>${kelimeHTML(k[2].map(coz))}</div>`).join("")}
      ${d.kelimeler ? `<div><h3>Bu dersin kelimeleri</h3>${kelimeHTML(d.kelimeler.map(coz))}</div>` : ""}
      <div class="alt"><button class="dg" data-a="basla" data-v="${no}">Alıştırmaya başla</button></div></div></section>`;
  },
  kelimeler() {
    const k = S.kart, bek = bekleyen().length;
    const ust = k ? (k.i < k.l.length ? (() => { const x = HEPSI.find(y => y.o === k.l[k.i]);
      return `<p>${k.i + 1} / ${k.l.length}</p>${O(x.o, "dev")}<div class="cevap" aria-live="polite">${k.acik ? `<b>${x.l}</b>${x.a}` : ""}</div><div class="dizi">${k.acik ? `<button class="dg ik" data-a="kart" data-v="0">Bilemedim</button><button class="dg" data-a="kart" data-v="1">Bildim</button>` : `<button class="dg" data-a="kartac">Okunuşu göster</button>`}</div>`; })()
      : `<h1>Tekrar bitti</h1><p>${k.l.length} karttan ${k.b} tanesini bildiniz. Bilemedikleriniz yarın yeniden sorulur.</p><br><div class="dizi"><button class="dg" data-a="kartbas">Bir tur daha</button></div>`)
      : `<h1>Kelime tekrarı</h1><p>${bek ? `Bugün tekrar bekleyen ${bek} kelime var.` : "Bugün bekleyen kelime yok; on kelimelik serbest bir tur atabilirsiniz."} Bildiğiniz kelime gitgide daha seyrek sorulur.</p><br><div class="dizi"><button class="dg" data-a="kartbas">${bek ? "Tekrara başla" : "Serbest tur"}</button></div>`;
    return `<section class="bant kart"><div class="ic">${ust}</div></section>
      <section class="bant"><div class="ic"><h2>Sözlük</h2><div class="dizi filt"><input id="ara" type="search" placeholder="Kelime, anlam veya كتاب" aria-label="Sözlükte ara" value="">
      <select id="filt" aria-label="Derse göre süz"><option value="">Bütün dersler</option>${DERSLER.map((d, i) => d.tekrar ? "" : `<option value="${i}" ${S.filt === String(i) ? "selected" : ""}>${d.ad}</option>`).join("")}</select>${yaziSec()}</div><div id="liste"></div></div></section>`;
  },
  okuma() {
    const m = METINLER[S.metin];
    return `<section class="bant"><div class="ic"><h1>Okuma</h1><div class="metin">${METINLER.map((x, i) => `<button data-a="metin" data-v="${i}" aria-pressed="${i === S.metin}">${x.ad}</button>`).join("")}</div>
      <h2>${m.ad}</h2><p>${m.tur}. Önce kendiniz okuyun, takıldığınız kelimeye dokunun.</p>
      <div class="sayfa">${m.satir.map((s, i) => `<div class="satir">${s.split(" + ").map((p, j) => { const [o, l] = p.split("="), id = `${i}-${j}`; return `<button data-a="ac" data-v="${id}" class="${S.hepsi || S.acik.includes(id) ? "acik" : ""}">${O(o)}<i>${l}</i></button>`; }).join("")}</div>`).join("")}</div>
      <div class="dizi"><button class="dg" data-a="hepsi">${S.hepsi ? "Okunuşları gizle" : "Bütün okunuşları göster"}</button>${yaziSec()}</div>
      <details><summary>Açıklama</summary><p>${m.bugun}</p></details></div></section>`;
  },
  yazma() {
    const h = harfBul(S.yaz), k = h ? null : HEPSI.find(x => x.o === S.yaz);
    return `<section class="bant"><div class="ic"><h1>Yazma defteri</h1><p>Soluk biçimin üstünden sağdan sola geçin. Önce gövdeyi çizin, noktaları en sona bırakın.</p>
      <div class="defter"><canvas id="tuval" role="img" aria-label="Yazma alanı"></canvas><aside>
        <b>${h ? h[1] : k.l}</b>${h ? `<p>${h[2]}</p>` : ""}
        <select id="yazsec" aria-label="Yazılacak harf veya kelime"><optgroup label="Harfler">${HARFLER.map(x => `<option value="${x[0]}" ${x[0] === S.yaz ? "selected" : ""}>${x[0]}  ${x[1]}</option>`).join("")}</optgroup><optgroup label="Kelimeler">${HEPSI.filter(x => x.d < 7).map(x => `<option value="${x.o}" ${x.o === S.yaz ? "selected" : ""}>${x.o}  ${x.l}</option>`).join("")}</optgroup></select>
        ${yaziSec()}
        <label class="onay"><input type="checkbox" id="kilavuz" ${S.kilavuz ? "checked" : ""}>Soluk biçimi göster</label>
        <div class="dizi"><button class="dg" data-a="olc">Kontrol et</button><button class="dg ik" data-a="gerial">Geri al</button><button class="dg ik" data-a="sil">Temizle</button><button class="dg ik" data-a="yazson">Sonraki</button></div>
        <p id="sonuc" aria-live="polite"></p></aside></div></div></section>`;
  },
};

const sinavHTML = () => { const q = S.sinav, s = q.s[q.i], c = q.cevap;
  const orta = s.t === "sec"
    ? `<div class="sik">${s.siklar.map((x, i) => `<button data-a="sik" data-v="${i}" ${c != null ? "disabled" : ""} class="${c == null ? "" : i === s.d ? "d" : i === c ? "y" : ""}">${s.sikO ? O(x, "", 1) : x}</button>`).join("")}</div>`
    : `<div class="yuva">${O(s.yer.map(i => s.tas[i]).join(""), "", 1)}</div><div class="tas">${s.tas.map((x, i) => `<button data-a="tas" data-v="${i}" ${c != null || s.yer.includes(i) ? "disabled" : ""}>${O(x, "", 1)}</button>`).join("")}</div>`;
  const iyi = q.iyi, dogruO = s.t === "kur" || s.sikO;
  const cevapMetni = s.t === "kur" ? s.hedef : s.siklar[s.d];
  return `<section class="bant"><div class="dar"><div class="dizi" style="flex-wrap:nowrap"><button class="dg ik" data-a="cik">Çık</button><div class="ray" style="flex:1" role="progressbar" aria-valuenow="${q.i}" aria-valuemax="${q.s.length}" aria-label="İlerleme"><i style="width:${q.i / q.s.length * 100}%"></i></div></div>
    <div class="soru"><h3>${s.soru}</h3>${s.buyukO ? O(s.buyuk, "dev", 1) : `<div class="lat">${s.buyuk}</div>`}${orta}
    <div class="geribil"><div aria-live="polite">${c == null ? "" : `<b class="${iyi ? "iyi" : "kotu"}">${iyi ? "Doğru" : `Doğrusu: ${dogruO ? O(cevapMetni, "", 1) : cevapMetni}`}</b><br>${s.not}`}</div>
    ${c != null ? `<button class="dg" id="devam" data-a="devam">Devam</button>` : s.t === "kur" ? `<span class="dizi"><button class="dg ik" data-a="tasgeri" ${s.yer.length ? "" : "disabled"}>Geri al</button><button class="dg" data-a="kurbitti" ${s.yer.length ? "" : "disabled"}>Kontrol et</button></span>` : ""}</div></div></div></section>`; };

const sonHTML = () => { const q = S.sinav, y = q.yuzde, sonra = q.no + 1 < DERSLER.length;
  return `<section class="bant"><div class="dar son"><div class="dev">%${y}</div><h1>${y >= 70 ? "Ders tamamlandı" : "Bir tur daha iyi gelir"}</h1>
    <p>${y >= 70 ? "Bu dersin kelimeleri tekrar kartlarınıza eklendi." : "Dersi bitirmek için ilk denemede soruların en az %70'ini bilmeniz gerekiyor. Sorulan kelimeler tekrar kartlarınıza eklendi."}</p>
    <div class="dizi">${y >= 70 ? (sonra ? `<a class="dg" href="#ders-${q.no + 2}">Sonraki ders: ${DERSLER[q.no + 1].ad}</a>` : `<a class="dg" href="#okuma">Metin okumaya geç</a>`) : `<button class="dg" data-a="basla" data-v="${q.no}">Yeniden dene</button>`}<a class="dg ik" href="#dersler">Bütün dersler</a></div></div></section>`; };

/* ---------- kelime kartları (Leitner kutuları) ---------- */
const ARA = [0, 1, 2, 4, 8, 16, 32];
const bekleyen = () => Object.keys(kayit.kart).filter(o => kayit.kart[o].g <= bugun() && HEPSI.some(x => x.o === o));
const kartIsle = (o, bildi) => { const k = bildi ? Math.min((kayit.kart[o]?.k ?? 0) + 1, 6) : 1; kayit.kart[o] = { k, g: bugun() + ARA[k] }; };
const listele = () => { const el = document.getElementById("liste"); if (!el) return;
  const a = sade(S.ara.trim()), l = HEPSI.filter(k => (S.filt === "" || k.d === +S.filt) && (!a || sade(k.l).includes(a) || sade(k.a).includes(a) || k.o.includes(S.ara.trim().replace(/ک/g, "ك").replace(/[يى]/g, "ی"))));
  el.innerHTML = l.length ? kelimeHTML(l) : "<p>Bu aramaya uyan kelime yok. Daha kısa bir parça yazmayı deneyin.</p>"; };

/* ---------- yazma ---------- */
let cizgi = []; // [[{x,y}...]...], 0..1 arası
const EN = 800, BOY = 600;
let nokta = null; // örnek biçimin pikselleri
const yazTipi = () => ({ nesih: "Amiri", rika: "Aref Ruqaa", talik: "Noto Nastaliq Urdu" })[kayit.yazi];
const bicimCiz = (ctx, renk) => { const w = goster(S.yaz); ctx.direction = "rtl"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = renk;
  const olc = p => { ctx.font = `${p}px "${yazTipi()}"`; const m = ctx.measureText(w); return [m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, m]; };
  const [g, y] = olc(200), p = Math.min(200 * EN * .72 / g, 200 * BOY * .72 / y, 640), [, , m] = olc(p);
  ctx.fillText(w, EN / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, BOY / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); };
const tuvalCiz = () => { const t = document.getElementById("tuval"); if (!t) return; const c = t.getContext("2d"); c.clearRect(0, 0, EN, BOY);
  c.strokeStyle = "#5cc3d0"; c.lineWidth = 2; c.beginPath(); c.moveTo(20, BOY * .66); c.lineTo(EN - 20, BOY * .66); c.stroke();
  if (S.kilavuz) bicimCiz(c, "#c9d6f3");
  c.fillStyle = c.strokeStyle = "#10235c"; const a = 15, b = -12; // kamış kalemin eğik ucu
  for (const s of cizgi) for (let i = 0; i < s.length; i++) { const p = s[i], q = s[i - 1] || { x: p.x - .001, y: p.y - .001 }, X = p.x * EN, Y = p.y * BOY, x = q.x * EN, y = q.y * BOY;
    c.lineWidth = 9; c.lineJoin = "round"; c.beginPath(); c.moveTo(x - a, y - b); c.lineTo(x + a, y + b); c.lineTo(X + a, Y + b); c.lineTo(X - a, Y - b); c.closePath(); c.fill(); c.stroke(); } };
const tuvalKur = async () => { const t = document.getElementById("tuval"); if (!t) return; t.width = EN; t.height = BOY; tuvalCiz();
  const hedef = S.yaz + kayit.yazi; try { await document.fonts.load(`100px "${yazTipi()}"`, S.yaz); } catch {}
  if (hedef !== S.yaz + kayit.yazi || !t.isConnected) return;
  const g = document.createElement("canvas"); g.width = EN; g.height = BOY; const c = g.getContext("2d", { willReadFrequently: true }); bicimCiz(c, "#000");
  const d = c.getImageData(0, 0, EN, BOY).data; nokta = []; for (let y = 0; y < BOY; y += 6) for (let x = 0; x < EN; x += 6) if (d[(y * EN + x) * 4 + 3] > 128) nokta.push([x, y]);
  tuvalCiz();
  let ciz = null; const yer = e => { const r = t.getBoundingClientRect(), k = t.clientLeft; return { x: (e.clientX - r.left - k) / t.clientWidth, y: (e.clientY - r.top - k) / t.clientHeight }; };
  t.onpointerdown = e => { if (e.button) return; e.preventDefault(); try { t.setPointerCapture(e.pointerId); } catch {} ciz = [yer(e)]; cizgi.push(ciz); tuvalCiz(); };
  t.onpointermove = e => { if (!ciz) return; for (const p of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) ciz.push(yer(p)); tuvalCiz(); };
  t.onpointerup = t.onpointercancel = () => { ciz = null; }; };
const olc = () => { // biçimin ne kadarı kapandı, çizginin ne kadarı dışarı taştı
  const p = []; for (const s of cizgi) s.forEach((a, i) => { const b = s[i - 1] || a, n = Math.max(1, Math.ceil(Math.hypot((a.x - b.x) * EN, (a.y - b.y) * BOY) / 10)); for (let k = 1; k <= n; k++) p.push([(b.x + (a.x - b.x) * k / n) * EN, (b.y + (a.y - b.y) * k / n) * BOY]); });
  if (!p.length) return "Önce yazı alanına çizin."; if (!nokta?.length) return "Yazı tipi yükleniyor, birazdan yeniden deneyin.";
  const yakin = (a, l, r) => l.some(b => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 < r * r);
  const kap = nokta.filter(a => yakin(a, p, 34)).length / nokta.length, tas = p.filter(a => !yakin(a, nokta, 26)).length / p.length;
  calisildi();
  const k = Math.round(kap * 100);
  return kap > .85 && tas < .15 ? `Çok iyi: biçimin %${k} kadarını kapattınız, çizgi dışarı taşmadı.` : kap <= .85 ? `Biçimin %${k} kadarı yazıldı. Boş kalan yerlere ve noktalara bakın.` : `Biçim tamam ama çizginin %${Math.round(tas * 100)} kadarı dışarıda. Daha yavaş deneyin.`; };

/* ---------- akış ---------- */
const ciz = () => { const m = /^ders-(\d+)$/.exec(S.gor), no = m ? m[1] - 1 : -1;
  ana.innerHTML = m ? G.ders(no) : G[S.gor]();
  document.querySelectorAll("nav a").forEach(a => { const v = a.hash.slice(1); v === (m ? "dersler" : S.gor) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  kok.dataset.yazi = kayit.yazi;
  if (S.gor === "kelimeler") { document.getElementById("ara").value = S.ara; listele(); }
  if (S.gor === "yazma") tuvalKur();
  window.claude?.hot?.snapshot(() => ({ S, cizgi })); };
const git = () => { const h = location.hash.slice(1), m = /^ders-(\d+)$/.exec(h);
  S.gor = m && DERSLER[m[1] - 1] ? h : Object.hasOwn(G, h) && h !== "ders" ? h : "dersler";
  if (S.sinav && S.gor !== `ders-${S.sinav.no + 1}`) S.sinav = null; };
const tepe = () => scrollTo(0, 0);
const cevapla = (iyi, c) => { const q = S.sinav, s = q.s[q.i]; q.cevap = c; q.iyi = iyi; if (!s.yine) { q.ilk++; if (iyi) q.dogru++; }
  if (!iyi) { const y = { ...s, yine: 1 }; // yanlışlar şıkları karışmış olarak sona eklenir
    if (s.t === "kur") y.yer = []; else { y.siklar = kar(s.siklar); y.d = y.siklar.indexOf(s.siklar[s.d]); } q.s.push(y); }
  if (s.w && (!s.yine || !iyi)) q.k[s.w] = iyi; ciz(); document.getElementById("devam")?.focus({ preventScroll: true }); };

const A = {
  yazi(v) { kayit.yazi = v; kaydet(); ciz(); },
  coz() { S.coz = (S.coz + 1) % COZUM.length; ciz(); },
  harf(v) { S.harf = v; ciz(); tepe(); },
  harfyaz() { S.yaz = S.harf; cizgi = []; location.hash = "yazma"; },
  basla(v) { S.sinav = { no: +v, s: sorular(+v), i: 0, cevap: null, ilk: 0, dogru: 0, k: {} }; ciz(); tepe(); },
  cik() { S.sinav = null; ciz(); tepe(); },
  sik(v) { const s = S.sinav.s[S.sinav.i]; cevapla(+v === s.d, +v); },
  tas(v) { S.sinav.s[S.sinav.i].yer.push(+v); ciz(); },
  tasgeri() { S.sinav.s[S.sinav.i].yer.pop(); ciz(); },
  kurbitti() { const s = S.sinav.s[S.sinav.i]; cevapla(s.yer.map(i => s.tas[i]).join("") === s.hedef, 1); },
  devam() { const q = S.sinav; q.i++; q.cevap = null;
    if (q.i === q.s.length) { q.yuzde = Math.round(q.dogru / q.ilk * 100);
      if (q.yuzde >= 70) { kayit.bitti[q.no] = Math.max(kayit.bitti[q.no] ?? 0, q.yuzde); for (const k of dersKelime(DERSLER[q.no])) kayit.kart[k.o] ??= { k: 1, g: bugun() + 1 }; }
      for (const o in q.k) if (HEPSI.some(x => x.o === o)) { if (!q.k[o]) kayit.kart[o] = { k: 0, g: bugun() }; else kayit.kart[o] ??= { k: 1, g: bugun() + 1 }; }
      calisildi(); }
    ciz(); tepe(); ana.focus({ preventScroll: true }); },
  kartbas() { const b = kar(bekleyen()), son = Math.max(0, ...Object.keys(kayit.bitti).map(Number)); S.kart = { l: b.length ? b.slice(0, 20) : kar(HEPSI.filter(x => x.d <= son)).slice(0, 10).map(x => x.o), i: 0, b: 0, acik: false, serbest: !b.length }; ciz(); tepe(); },
  kartac() { S.kart.acik = true; ciz(); },
  kart(v) { const k = S.kart; if (!k.serbest || v === "0") kartIsle(k.l[k.i], v === "1"); if (v === "1") k.b++; k.i++; k.acik = false; calisildi(); ciz(); },
  metin(v) { S.metin = +v; S.acik = []; S.hepsi = false; ciz(); },
  ac(v) { S.hepsi = false; S.acik = S.acik.includes(v) ? S.acik.filter(x => x !== v) : [...S.acik, v]; ciz(); },
  hepsi() { S.hepsi = !S.hepsi; S.acik = []; ciz(); if (S.hepsi) calisildi(); },
  olc() { document.getElementById("sonuc").textContent = olc(); },
  gerial() { cizgi.pop(); tuvalCiz(); },
  sil() { cizgi = []; tuvalCiz(); document.getElementById("sonuc").textContent = ""; },
  yazson() { const l = harfBul(S.yaz) ? HARFLER.map(h => h[0]) : HEPSI.filter(x => x.d < 7).map(x => x.o); S.yaz = l[(l.indexOf(S.yaz) + 1) % l.length]; cizgi = []; ciz(); },
};
// Yeniden çizimden sonra odak aynı düğmede kalsın
ana.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return; const { a, v } = b.dataset; A[a](v);
  if (document.activeElement === document.body) [...ana.querySelectorAll(`[data-a="${a}"]`)].find(x => x.dataset.v === v && !x.disabled)?.focus({ preventScroll: true }); });
ana.addEventListener("input", e => { if (e.target.id === "ara") { S.ara = e.target.value; listele(); } });
ana.addEventListener("change", e => { const t = e.target;
  if (t.id === "filt") { S.filt = t.value; listele(); }
  if (t.id === "yazsec") { S.yaz = t.value; cizgi = []; ciz(); document.getElementById("yazsec").focus(); }
  if (t.id === "kilavuz") { S.kilavuz = t.checked; tuvalCiz(); } });
addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || !S.sinav || S.sinav.cevap != null) return; const s = S.sinav.s[S.sinav.i];
  if (s?.t === "sec" && s.siklar[e.key - 1] != null) A.sik(e.key - 1); });
addEventListener("hashchange", () => { git(); ciz(); tepe(); });
const basla = d => { if (d?.S) { Object.assign(S, d.S); cizgi = d.cizgi || []; } git(); ciz(); };
window.claude?.hot?.ready ? window.claude.hot.ready(basla) : basla(window.claude?.hot?.data);
}
