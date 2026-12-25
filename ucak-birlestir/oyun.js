// Ekran, dokunma, ses ve kayıt
{
  const M = Mantik, U = Ucaklar, $ = id => document.getElementById(id);
  const ANAHTAR = 'ucak-birlestir-1';
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)');

  document.body.insertAdjacentHTML('afterbegin', U.semboller());

  // ---- Kayıt ----
  let S;
  try { S = M.yukle(JSON.parse(localStorage.getItem(ANAHTAR))); } catch { }
  const ilkOyun = !S;
  S ||= M.yeni();
  const kaydet = () => {
    S.zaman = Date.now();
    try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch { }
  };

  // ---- Yazılar ----
  const BIRIM = ['', ' bin', ' Mn', ' Mr', ' Tn', ' Kt'];
  const sayi = x => {
    let b = 0;
    x = Math.floor(x);
    while (x >= 1000 && b < BIRIM.length - 1) { x /= 1000; b++; }
    const h = b === 0 || x >= 100 ? 0 : 1;
    const k = 10 ** h;
    return (Math.floor(x * k) / k).toLocaleString('tr-TR', { maximumFractionDigits: h }) + BIRIM[b];
  };
  const hiz = x => x < 10 ? x.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : sayi(x);
  const duyur = t => { $('duyuru').textContent = t; };

  // ---- Ses: dosya yok, tarayıcıda üretiliyor ----
  let ac;
  const ton = (f0, f1, sure, tip = 'triangle', guc = .12, bekle = 0) => {
    if (!S.ses || !ac) return;
    try {
      const t = ac.currentTime + bekle, o = ac.createOscillator(), g = ac.createGain();
      o.type = tip;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + sure);
      g.gain.setValueAtTime(guc, t);
      g.gain.exponentialRampToValueAtTime(.001, t + sure);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + sure);
    } catch { }
  };
  // Tarayıcılar sesi ancak ilk dokunuştan sonra açar
  addEventListener('pointerdown', () => {
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { }
  }, true);
  const GAM = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const SES = {
    birles: k => { const f = GAM[Math.min(k, GAM.length) - 1]; ton(f / 2, f, .12); ton(f, f * 1.5, .22, 'sine', .12, .08); },
    al: () => ton(520, 760, .1),
    para: () => { ton(900, 910, .08, 'sine'); ton(1350, 1360, .14, 'sine', .1, .07); },
    tur: () => ton(1500, 1700, .05, 'sine', .025),
    kutu: () => { ton(180, 90, .1, 'square', .05); ton(700, 1200, .16, 'triangle', .1, .06); },
    turbo: () => { ton(120, 900, .5, 'sawtooth', .05); ton(240, 1400, .5, 'triangle', .08); },
    tik: () => ton(1100, 900, .03, 'square', .03),
    olmaz: () => ton(190, 130, .16, 'square', .05),
    yeni: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, f * 1.01, .28, 'triangle', .13, i * .11))
  };
  const titret = ms => { try { navigator.vibrate?.(ms); } catch { } };

  // ---- Park yerleri ----
  const golgeli = n => U.resim(n, true).replace('<svg', '<svg class="golge"') + U.resim(n);
  const ucakHTML = n => `<span class="ucak" style="--o:${U.OLCEK[n]};--renk:${U.RENK[n]}">${golgeli(n)}<span class="sv">${n}</span></span>`;
  const KILIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="#6f8598" stroke-width="3"/><rect x="4" y="10" width="16" height="12" rx="3" fill="#6f8598"/></svg>';
  $('tahta').innerHTML = S.hucre.map((_, i) => `<button class="yer" data-i="${i}"></button>`).join('');
  $('ucus').innerHTML = S.hucre.map(() => '<span class="ucan" hidden></span>').join('');
  const yerler = [...$('tahta').children], ucanlar = [...$('ucus').children];
  const gorunen = Array(yerler.length).fill(null); // gereksiz yeniden çizimi önler
  let secili = -1, surukle = null;
  const ucakVar = i => S.hucre[i] > 0 && !S.kutu[i];

  const ciz = () => {
    const acik = M.acikHucre(S);
    yerler.forEach((el, i) => {
      const n = i < acik ? S.hucre[i] : -1, k = S.kutu[i], iz = n + ':' + k;
      if (gorunen[i] === iz) return;
      gorunen[i] = iz;
      el.classList.toggle('kilit', n < 0);
      el.classList.toggle('dolu', n > 0 && !k);
      el.disabled = n < 0;
      el.innerHTML = n < 0 ? `${KILIT}<span>Seviye ${M.hucreSeviyesi(i)}</span>` : k ? `<span class="kutu">${U.kutuResmi(k)}</span>` : n ? ucakHTML(n) : '';
      el.setAttribute('aria-label', n < 0 ? `Kilitli park yeri, seviye ${M.hucreSeviyesi(i)} ile açılır` : `Park ${i + 1}: ${k ? (k === 2 ? 'altın kutu' : 'kutu') + ', açmak için dokun' : n ? U.BILGI[n].ad + ', seviye ' + n : 'boş'}`);
      const u = ucanlar[i];
      u.hidden = n <= 0 || !!k;
      if (!u.hidden && +u.dataset.n !== n) {
        u.dataset.n = n;
        u.innerHTML = U.resim(n).replace('><use', '><path class="alev" d="M-9 60L0 104L9 60Z" fill="#ffe45c" stroke="#e8590c" stroke-width="5" stroke-linejoin="round"/><use');
      }
    });
    isaretle();
    ozet();
  };
  // Tutulan veya seçilen uçağın eşlerini parlatır
  const isaretle = () => {
    const a = surukle?.basladi ? surukle.i : secili, n = a >= 0 ? S.hucre[a] : 0;
    yerler.forEach((el, i) => {
      el.classList.toggle('es', !!n && i !== a && n < M.AYAR.enUst && S.hucre[i] === n && ucakVar(i));
      el.classList.toggle('secili', i === secili);
    });
  };

  // ---- Üst ve alt bilgi ----
  const yaz = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
  const CARK_IKON = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#16304a"/>' +
    ['#e23b3b', '#ffcf1f', '#1f8fe0', '#46a81f', '#e23b3b', '#ffcf1f', '#1f8fe0', '#46a81f'].map((c, i) => `<path d="M20 20V5A15 15 0 0130.600 9.400Z" fill="${c}" transform="rotate(${i * 45} 20 20)"/>`).join('') + '<circle cx="20" cy="20" r="5" fill="#fff"/></svg>';
  const gorevYazi = () => {
    const { tur, hedef } = S.gorev;
    return { birles: `${hedef} kez birleştir`, kutu: `${hedef} kutu aç`, kombo: `${hedef}’li kombo yap`, al: `${hedef} uçak satın al`, turbo: 'Turboyu çalıştır', uret: `Bir ${U.BILGI[hedef]?.kisa} yap` }[tur];
  };
  let alSeviye = 0, hedefSeviye = 0, gorevDurum = null;
  const ozet = () => {
    yaz('para', sayi(S.para));
    yaz('gelir', `saniyede ${hiz(M.gelir(S) * hizKati())}`);
    const n = M.magazaSeviyesi(S), f = M.fiyat(S, n), dolu = !M.bosYer(S).length;
    if (alSeviye !== n) { alSeviye = n; $('alResim').innerHTML = U.resim(n); $('alAd').textContent = U.BILGI[n].kisa; }
    yaz('alFiyat', dolu ? 'Park yeri dolu' : `Satın al: ${sayi(f)}`);
    $('btnAl').classList.toggle('az', dolu || S.para < f);
    const hazir = Object.keys(M.YUKSELTME).filter(k => { const p = M.yukFiyati(S, k); return p !== null && !M.yukKilitli(S, k) && S.para >= p; }).length;
    yaz('gelistirSayi', hazir ? String(hazir) : '');
    // Yol çubuğu: filonun toplam değeri, sıradaki uçağın kaçta kaçı (her seviye iki alt uçak eder)
    const h = Math.min(M.AYAR.enUst, S.enIyi + 1);
    const oran = S.bitti ? 1 : Math.min(.97, S.hucre.reduce((t, x, i) => t + (x && x < h && !S.kutu[i] ? 2 ** (x - 1) : 0), 0) / 2 ** (h - 1));
    $('yolBar').style.transform = `scaleX(${oran})`;
    if (hedefSeviye !== h + S.bitti * 100) {
      hedefSeviye = h + S.bitti * 100;
      $('yolSeviye').textContent = S.enIyi;
      $('yolYazi').textContent = S.bitti ? 'Bütün filo sende!' : `Sıradaki uçak: seviye ${h}`;
      $('yolHedef').innerHTML = U.resim(h, !S.bitti);
    }
    const bitti = M.gorevBitti(S), iz = `${S.gorevNo}:${bitti}`;
    if (gorevDurum !== iz) {
      gorevDurum = iz;
      $('gorev').classList.toggle('hazir', bitti);
      $('gorevAd').textContent = bitti ? 'Görev tamam! Çarkı çevir' : 'Görev: ' + gorevYazi();
      $('gorevSag').innerHTML = bitti ? CARK_IKON : '';
    }
    if (!bitti) {
      const top = S.gorev.tur === 'uret' ? 1 : S.gorev.hedef;
      yaz('gorevSag', `${S.gorev.yapilan}/${top}`);
      $('gorevBar').style.transform = `scaleX(${S.gorev.yapilan / top})`;
    }
    const t = S.turboKalan;
    $('btnTurbo').classList.toggle('hazir', S.turbo >= 1 && !t);
    yaz2($('btnTurbo').lastElementChild, t ? Math.ceil(t) + ' sn' : 'Turbo');
    $('turboBar').style.transform = `scaleX(${t ? t / M.AYAR.turboSure : S.turbo})`;
    $('saha').classList.toggle('turbo', t > 0);
  };
  const yaz2 = (el, t) => { if (el.textContent !== t) el.textContent = t; };

  // ---- Efektler ----
  const orta = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; };
  const gecici = (cls, x, y, metin = '') => {
    const e = document.createElement('span');
    e.className = cls; e.textContent = metin; e.style.left = x + 'px'; e.style.top = y + 'px';
    return e;
  };
  const kat = e => ((kart.open ? kart : $('ustKat')).append(e), e);
  const bitince = (e, kareler, ayar) => { e.animate(kareler, ayar).onfinish = () => e.remove(); };
  const puan = (x, y, metin, cls = '') => bitince(kat(gecici('puan ' + cls, Math.min(innerWidth - 60, Math.max(60, x)), y, metin)),
    azHareket.matches ? [{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }] : [{ transform: 'scale(.6)', opacity: 1 }, { transform: 'scale(1.1) translateY(-14px)', offset: .25 }, { transform: 'translateY(-26px)', opacity: 1, offset: .7 }, { transform: 'translateY(-44px)', opacity: 0 }], { duration: 950, easing: 'ease-out' });
  const KONFETI = ['#ffcf1f', '#e23b3b', '#1f8fe0', '#46a81f', '#ffffff', '#e0457b'];
  const konfeti = (x, y, adet, guc) => {
    if (azHareket.matches) return;
    for (let i = 0; i < adet; i++) {
      const e = kat(gecici('parca', x, y)), a = Math.random() * 6.283, g = guc * (.4 + Math.random() * .6), dx = Math.cos(a) * g, dy = Math.sin(a) * g;
      e.style.background = KONFETI[i % KONFETI.length];
      bitince(e, [{ transform: 'scale(1)' }, { transform: `translate(${dx}px,${dy}px) rotate(${a * 90}deg)`, offset: .5, easing: 'ease-in' }, { transform: `translate(${dx * 1.2}px,${dy + guc * .7}px) rotate(${a * 200}deg) scale(.3)`, opacity: .4 }], { duration: 700 + Math.random() * 400, easing: 'ease-out' });
    }
  };
  // Paralar kumbaraya uçar
  const akceler = (x, y, adet) => {
    if (azHareket.matches) return;
    const [hx, hy] = orta($('paraIkon'));
    for (let i = 0; i < adet; i++) {
      const e = $('paraIkon').cloneNode(true), sx = (Math.random() - .5) * 70, sy = (Math.random() - .5) * 60;
      e.removeAttribute('id'); e.setAttribute('class', 'akce'); e.style.left = x + 'px'; e.style.top = y + 'px';
      $('ustKat').append(e);
      const an = e.animate([{ transform: 'scale(.4)' }, { transform: `translate(${sx}px,${sy}px)`, offset: .35, easing: 'ease-in' }, { transform: `translate(${hx - x}px,${hy - y}px) scale(.8)` }], { duration: 600 + i * 50, easing: 'ease-out' });
      an.onfinish = () => { e.remove(); if (!i) $('paraIkon').animate([{ transform: 'none' }, { transform: 'scale(1.3)' }, { transform: 'none' }], { duration: 200 }); };
    }
  };
  const patla = (i, guc) => {
    if (azHareket.matches) return;
    const [x, y, w] = orta(yerler[i]), e = kat(gecici('halka', x, y));
    e.style.width = e.style.height = w + 'px';
    bitince(e, [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: 420, easing: 'ease-out' });
    konfeti(x, y, 8 + guc * 2, w * (.9 + guc * .1));
    yerler[i].querySelector('.ucak')?.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.35) rotate(-6deg)', offset: .45 }, { transform: 'scale(.93) rotate(2deg)', offset: .75 }, { transform: 'none' }], { duration: 430, easing: 'ease-out' });
  };
  const belir = i => { if (!azHareket.matches) yerler[i].querySelector('.ucak')?.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.18)', offset: .6 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); };
  const PARASUT = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#16304a" stroke-width="5"/>' + [0, 90, 180, 270].map(a => `<path d="M50 50V6A44 44 0 0181.100 18.900Z" fill="#e23b3b" transform="rotate(${a} 50 50)"/>`).join('') + '<circle cx="50" cy="50" r="7" fill="#16304a"/></svg>';
  const kutuInsin = i => {
    if (i < 0 || azHareket.matches) return;
    const [x, y, w] = orta(yerler[i]), p = kat(gecici('', x - w * .7, y - w * .7));
    p.style.cssText += `;position:absolute;width:${w * 1.4}px`;
    p.innerHTML = PARASUT;
    bitince(p, [{ transform: 'translate(12px,-70px) scale(1.5)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', opacity: 1, offset: .8 }, { transform: 'translate(-24px,16px) scale(.7)', opacity: 0 }], { duration: 900, easing: 'ease-in-out' });
    yerler[i].querySelector('.kutu')?.animate([{ transform: 'translate(12px,-70px) scale(1.4)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'none', offset: .85 }, { transform: 'scale(1.12,.88)', offset: .92 }, { transform: 'none' }], { duration: 850, easing: 'ease-in-out' });
  };
  const salla = el => { if (!azHareket.matches) el.animate([{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 180 }); };

  // ---- Pist turu ----
  let itme = 0; // piste dokundukça uçaklar bir süre hızlanır
  const hizKati = () => S.turboKalan ? M.AYAR.turboHiz : 1 + itme;
  let pist = null;
  const pistOlc = () => { // pistin orta çizgisi: üst ortadan başlayan, saat yönünde yuvarlak köşeli dikdörtgen
    const p = parseFloat(getComputedStyle($('saha')).paddingTop), w = $('ucus').clientWidth, h = $('ucus').clientHeight, r = p / 2 + 12;
    const a = w - p - 2 * r, b = h - p - 2 * r, q = Math.PI * r / 2;
    pist = { p, w, h, r, parca: [a / 2, q, b, q, a, q, b, q, a / 2], boy: 2 * a + 2 * b + 4 * q };
  };
  new ResizeObserver(pistOlc).observe($('saha'));
  const konum = faz => {
    const { p, w, h, r, parca, boy } = pist, y0 = p / 2, x0 = p / 2;
    let u = faz * boy, k = 0;
    while (k < 8 && u > parca[k]) u -= parca[k++];
    const yay = (cx, cy, bas) => { const t = bas + u / r; return [cx + r * Math.sin(t), cy - r * Math.cos(t), t * 57.2958 + 90]; };
    switch (k) {
      case 0: return [w / 2 + u, y0, 90];
      case 1: return yay(w - x0 - r, y0 + r, 0);
      case 2: return [w - x0, y0 + r + u, 180];
      case 3: return yay(w - x0 - r, h - y0 - r, Math.PI / 2);
      case 4: return [w - x0 - r - u, h - y0, 270];
      case 5: return yay(x0 + r, h - y0 - r, Math.PI);
      case 6: return [x0, h - y0 - r - u, 360];
      case 7: return yay(x0 + r, y0 + r, Math.PI * 1.5);
      default: return [x0 + r + u, y0, 90];
    }
  };
  const ucur = () => {
    if (!pist || azHareket.matches) return;
    for (let i = 0; i < ucanlar.length; i++) {
      if (ucanlar[i].hidden) continue;
      const [x, y, a] = konum(S.faz[i] % 1);
      ucanlar[i].style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`;
    }
  };
  $('saha').addEventListener('pointerdown', e => {
    if (e.target.closest('#tahta')) return;
    itme = Math.min(.8, itme + .2);
    konfeti(e.clientX, e.clientY, 3, 26);
    SES.tik();
  });

  // ---- Hamleler ----
  let kombo = 0, komboZaman = -1e9;
  const oyna = (a, b) => {
    const sonuc = M.hamle(S, a, b);
    if (!sonuc) return;
    secili = -1;
    ciz();
    if (sonuc !== 'birles') { ton(260, 210, .07); return; }
    elGizle();
    const n = S.hucre[b], simdi = performance.now(), [x, y] = orta(yerler[b]);
    kombo = simdi - komboZaman < M.AYAR.komboSure * 1000 ? kombo + 1 : 1;
    komboZaman = simdi;
    M.gorevIlerle(S, 'kombo', kombo);
    M.turboDoldur(S, kombo);
    patla(b, Math.min(kombo, 6)); titret(15); SES.birles(kombo);
    duyur(`${U.BILGI[n].ad} oldu`);
    if (kombo > 1) {
      const p = M.komboPara(S, kombo);
      S.para += p;
      const el = $('komboYazi');
      el.textContent = `Kombo x${kombo}`;
      el.getAnimations().forEach(an => an.cancel());
      el.animate([{ transform: 'scale(.3) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1.15) rotate(-4deg)', opacity: 1, offset: .2 }, { transform: 'scale(1) rotate(-4deg)', opacity: 1, offset: .75 }, { transform: 'scale(1.1) rotate(-4deg)', opacity: 0 }], { duration: 900 }).onfinish = () => { el.textContent = ''; };
      akceler(x, y, Math.min(8, kombo + 1));
      puan(x, y - 14, '+' + sayi(p), 'tur');
    }
    if (n > S.enIyi) {
      S.enIyi = n;
      const odul = Math.ceil(M.fiyat({ ...S, alinan: S.alinan.map(() => 0) }, M.magazaSeviyesi(S)) * .6);
      S.para += odul;
      if (n === M.AYAR.enUst) S.bitti = true;
      setTimeout(() => yeniUcak(n, odul), 420);
    } else if (kombo < 2) puan(x, y - 10, U.BILGI[n].kisa);
    ciz(); kaydet();
  };
  const kutuAcildi = i => {
    const [x, y, w] = orta(yerler[i]);
    ciz(); belir(i); konfeti(x, y, 10, w * .9);
  };
  const kutuyaDokun = i => {
    const altin = S.kutu[i] === 2;
    if (!M.kutuAc(S, i)) return;
    SES.kutu(); titret(10); kutuAcildi(i);
    if (altin) { const [x, y, w] = orta(yerler[i]); konfeti(x, y, 22, w * 1.5); puan(x, y - 10, U.BILGI[S.hucre[i]].kisa + '!'); SES.yeni(); }
    kaydet();
  };
  const satisYap = (i, x, y) => {
    puan(x, y, '+' + sayi(M.sat(S, i)));
    akceler(x, y, 6);
    SES.para(); ciz(); kaydet();
  };
  const al = (n, el) => {
    const i = M.satinAl(S, n);
    if (i < 0) { SES.olmaz(); salla(el); return false; }
    SES.al(); ciz(); belir(i); kaydet();
    return true;
  };

  // ---- Sürükleme ve dokunma ----
  const yerBul = (x, y) => yerler.findIndex(el => { const r = el.getBoundingClientRect(); return x >= r.left && x < r.right && y >= r.top && y < r.bottom; });
  const satBolgesi = y => y >= $('satAlani').getBoundingClientRect().top;
  const surukleBitir = () => {
    if (!surukle) return;
    surukle.hayalet?.remove();
    yerler[surukle.i].classList.remove('tasiniyor');
    yerler.forEach(e => e.classList.remove('ustunde'));
    $('oyun').classList.remove('suruklenen');
    surukle = null;
    isaretle();
  };
  let tiklamaYut = false;
  $('tahta').addEventListener('pointerdown', e => {
    tiklamaYut = false;
    const el = e.target.closest('.yer');
    if (surukle || !el || e.button) return;
    const i = +el.dataset.i;
    if (S.kutu[i]) { tiklamaYut = true; kutuyaDokun(i); return; } // kutu parmak değer değmez açılır
    if (!(S.hucre[i] > 0)) return;
    surukle = { i, id: e.pointerId, x: e.clientX, y: e.clientY };
    $('tahta').setPointerCapture(e.pointerId);
  });
  $('tahta').addEventListener('pointermove', e => {
    if (!surukle || e.pointerId !== surukle.id) return;
    const { i } = surukle, el = yerler[i], w = el.offsetWidth;
    if (!surukle.basladi) {
      if (Math.hypot(e.clientX - surukle.x, e.clientY - surukle.y) < 7) return;
      surukle.basladi = true; secili = -1;
      $('ustKat').insertAdjacentHTML('beforeend', ucakHTML(S.hucre[i]));
      surukle.hayalet = $('ustKat').lastElementChild;
      surukle.hayalet.style.width = surukle.hayalet.style.height = w * 1.2 + 'px';
      el.classList.add('tasiniyor');
      $('satFiyat').textContent = `+${sayi(M.satisFiyati(S.hucre[i]))}`;
      $('oyun').classList.add('suruklenen');
      isaretle();
    }
    const egim = Math.max(-18, Math.min(18, (e.clientX - (surukle.sonX ?? e.clientX)) * 1.5)); // hareket yönüne yatar
    surukle.sonX = e.clientX;
    surukle.hayalet.style.transform = `translate(${e.clientX - w * .6}px,${e.clientY - w * .78}px) rotate(${egim}deg)`; // parmağın biraz üstünde
    const b = yerBul(e.clientX, e.clientY);
    yerler.forEach((y, k) => y.classList.toggle('ustunde', k === b && k !== i && !y.disabled));
    $('satAlani').classList.toggle('hazir', satBolgesi(e.clientY));
  });
  $('tahta').addEventListener('pointerup', e => {
    if (!surukle || e.pointerId !== surukle.id) return;
    const { i, basladi } = surukle, sat = basladi && satBolgesi(e.clientY);
    surukleBitir();
    tiklamaYut = true;
    if (!basladi) dokun(i);
    else if (sat) satisYap(i, e.clientX, e.clientY - 40);
    else { const b = yerBul(e.clientX, e.clientY); if (b >= 0) oyna(i, b); }
  });
  $('tahta').addEventListener('pointercancel', surukleBitir);
  // Sürüklemeden de oynanır: bir uçağa, sonra eşine dokun (klavyede Enter)
  const dokun = i => {
    if (S.kutu[i]) kutuyaDokun(i);
    else if (secili >= 0 && secili !== i) oyna(secili, i);
    else secili = secili === i || !S.hucre[i] ? -1 : i;
    isaretle();
  };
  $('tahta').addEventListener('click', e => {
    if (tiklamaYut && e.detail) { tiklamaYut = false; return; } // detail 0: klavye veya ekran okuyucu
    const el = e.target.closest('.yer');
    if (el && !el.disabled) dokun(+el.dataset.i);
  });
  $('tahta').addEventListener('keydown', e => {
    const i = yerler.indexOf(document.activeElement), s = getComputedStyle($('tahta')).gridTemplateColumns.split(' ').length;
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -s, ArrowDown: s }[e.key];
    if (d && yerler[i + d] && !yerler[i + d].disabled) { e.preventDefault(); yerler[i + d].focus(); }
    if (e.key === 'Escape') { secili = -1; isaretle(); }
  });
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('#saha')) e.preventDefault(); });

  // ---- İlk birleştirmeyi gösteren el ----
  let el = null;
  const elGizle = () => { el?.remove(); el = null; };
  const elGoster = () => {
    const c = S.hucre.map((n, i) => i).filter(ucakVar), a = c.find(i => c.some(j => j > i && S.hucre[j] === S.hucre[i]));
    if (a === undefined || S.birlesme || azHareket.matches) return;
    const [x1, y1] = orta(yerler[a]), [x2, y2] = orta(yerler[c.find(j => j > a && S.hucre[j] === S.hucre[a])]);
    el = document.createElement('span'); el.className = 'el';
    el.innerHTML = '<svg viewBox="0 0 48 56"><path d="M17 4c4 0 6 3 6 6v14l3-1c3-1 5 0 6 2 3-2 6 0 7 2 4-1 6 1 6 5v8c0 9-6 14-14 14h-4c-6 0-9-3-12-7L4 34c-2-3 0-6 3-6 2 0 3 1 4 2V10c0-3 2-6 6-6z" fill="#fff" stroke="#16304a" stroke-width="4" stroke-linejoin="round"/></svg>';
    $('ustKat').append(el);
    el.animate([{ transform: `translate(${x1 - 8}px,${y1}px) scale(1.15)`, opacity: 0 }, { transform: `translate(${x1 - 8}px,${y1}px)`, opacity: 1, offset: .2 }, { transform: `translate(${x2 - 8}px,${y2}px)`, opacity: 1, offset: .75 }, { transform: `translate(${x2 - 8}px,${y2}px) scale(1.15)`, opacity: 0 }], { duration: 1700, iterations: Infinity, easing: 'ease-in-out' });
  };

  // ---- Turbo ----
  $('btnTurbo').onclick = () => {
    if (S.turboKalan) return;
    if (!M.turboBas(S)) { SES.olmaz(); salla($('btnTurbo')); const [x, y] = orta($('btnTurbo')); puan(x, y - 34, 'Birleştirdikçe dolar'); return; }
    turboEfekt(); kaydet();
  };
  const turboEfekt = () => { SES.turbo(); titret([20, 30, 60]); const [x, y] = orta($('saha')); konfeti(x, y, 24, 170); ozet(); };

  // ---- Paneller ----
  const panel = $('panel'), kart = $('kart');
  let acikPanel = '', sifirOnay = false;
  const YAZI = {
    hiz: ['Teslimat hızı', () => `Kutular ${M.teslimSuresi(S).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} saniyede bir iniyor`],
    sinif: ['Teslimat sınıfı', () => `Kutudan çıkan uçak: ${U.BILGI[M.teslimSeviyesi(S)].kisa}`],
    gelir: ['Uçuş geliri', () => `Bütün uçaklar %${25 * S.yuk.gelir} fazla kazandırıyor`]
  };
  const panelCiz = () => {
    if (acikPanel === 'koleksiyon') {
      const dolu = !M.bosYer(S).length;
      $('panelBaslik').textContent = `Uçaklar, ${S.enIyi} / ${M.AYAR.enUst}`;
      $('panelIcerik').innerHTML = U.BILGI.map((b, n) => {
        if (!n) return '';
        if (n > S.enIyi) return `<div class="satir"><div class="resim">${U.resim(n, true)}</div><div><h3>Seviye ${n}</h3><p>İki tane seviye ${n - 1} uçağı birleştir.</p></div></div>`;
        const f = M.fiyat(S, n), satilik = n <= M.magazaSeviyesi(S);
        return `<div class="satir"><div class="resim">${U.resim(n)}</div><div><h3>${b.ad}</h3><p>${b.tur}, kanat ${b.kanat}, ${b.yil}</p><p>${b.not}</p><p>Seviye ${n}, saniyede ${hiz(M.ucakGeliri(S, n))}</p></div>` +
          (satilik ? `<button data-al="${n}" ${S.para < f || dolu ? 'disabled' : ''}>${sayi(f)}<small>${dolu ? 'Yer yok' : 'Satın al'}</small></button>` : '') + '</div>';
      }).join('');
    } else {
      $('panelBaslik').textContent = 'Geliştir';
      $('panelIcerik').innerHTML = Object.keys(M.YUKSELTME).map(k => {
        const f = M.yukFiyati(S, k), kilit = M.yukKilitli(S, k), [ad, acikla] = YAZI[k];
        const durum = f === null ? 'En üst' : kilit ? `Seviye ${S.yuk.sinif + 2 + M.AYAR.magazaFarki}<small>uçak gerekli</small>` : `${sayi(f)}<small>Yükselt</small>`;
        return `<div class="satir iki"><div><h3>${ad}, ${S.yuk[k]} / ${M.YUKSELTME[k].enCok}</h3><p>${acikla()}</p></div><button data-yuk="${k}" ${f === null || kilit || S.para < f ? 'disabled' : ''}>${durum}</button></div>`;
      }).join('') + `<button class="sifirla" id="sifirla">${sifirOnay ? 'Emin misin? Bütün uçaklar silinir. Silmek için tekrar dokun' : 'Oyunu baştan başlat'}</button>`;
    }
  };
  // Para değişince yalnızca düğmelerin açık/kapalı hâli tazelenir (kaydırma ve odak bozulmaz)
  const panelTazele = () => {
    if (!panel.open) return;
    const dolu = !M.bosYer(S).length;
    panel.querySelectorAll('[data-al]').forEach(b => { b.disabled = dolu || S.para < M.fiyat(S, +b.dataset.al); yaz2(b.lastChild, dolu ? 'Yer yok' : 'Satın al'); });
    panel.querySelectorAll('[data-yuk]').forEach(b => { const f = M.yukFiyati(S, b.dataset.yuk); b.disabled = f === null || M.yukKilitli(S, b.dataset.yuk) || S.para < f; });
  };
  const panelAc = ad => { surukleBitir(); acikPanel = ad; sifirOnay = false; panelCiz(); panel.showModal(); $('panelIcerik').scrollTop = 0; };
  panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });
  $('panelKapat').onclick = () => panel.close();
  $('btnKoleksiyon').onclick = () => panelAc('koleksiyon');
  $('btnGelistir').onclick = () => panelAc('gelistir');
  $('btnAl').onclick = () => al(M.magazaSeviyesi(S), $('btnAl'));
  $('panelIcerik').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'sifirla') {
      if (!sifirOnay) { sifirOnay = true; panelCiz(); $('sifirla').focus(); return; }
      S = { ...M.yeni(), ses: S.ses };
      secili = -1; kombo = 0; panel.close(); ciz(); kaydet(); elGizle(); elGoster();
      return;
    }
    const { al: n, yuk: k } = b.dataset;
    if (n ? al(+n, b) : k && M.yukselt(S, k)) {
      if (k) { SES.para(); ozet(); kaydet(); }
      panelCiz();
      panel.querySelector(n ? `[data-al="${n}"]` : `[data-yuk="${k}"]`)?.focus();
    }
  });

  const kartAc = (html, bitis) => {
    surukleBitir();
    $('kartIcerik').innerHTML = html;
    if (!kart.open) kart.showModal();
    kart.querySelector('.genis').onclick = () => { kart.close(); bitis?.(); };
  };
  const sahne = n => `<div class="sahne"><span class="isin"></span>${golgeli(n)}</div>`;
  const yeniUcak = (n, odul) => {
    const b = U.BILGI[n], son = n === M.AYAR.enUst, acilan = M.acikHucre(S) - M.acikHucre({ enIyi: n - 1 });
    SES.yeni(); titret([20, 40, 30]);
    kartAc(`${sahne(n)}<div class="govde"><h2 id="kartBaslik">${b.ad}</h2><p class="kucuk">${b.tur}, kanat ${b.kanat}, ${b.yil}</p><p>${b.not}</p>` +
      (son ? '<p><strong>Tebrikler, filonun tamamını topladın!</strong> İstediğin kadar oynamaya devam edebilirsin.</p>' : '') +
      `<p class="odul">+${sayi(odul)} ödül${acilan ? `, +${acilan} park yeri` : ''}</p><button class="genis">Harika!</button></div>`, () => { akceler(innerWidth / 2, innerHeight / 2, 8); SES.para(); });
    if (azHareket.matches) return;
    kart.querySelectorAll('.sahne svg').forEach(s => s.animate([{ transform: 'translateY(130%) scale(.5)' }, { transform: 'translateY(-8%) scale(1.08)', offset: .7 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' }));
    // Konfeti pencerenin içinde patlar
    const r = kart.getBoundingClientRect();
    konfeti(r.width / 2, r.height * .28, son ? 70 : 36, son ? 260 : 190);
  };

  // ---- Şans çarkı ----
  $('gorev').onclick = () => {
    if (!M.gorevBitti(S)) { salla($('gorev')); return; }
    const renk = ['#e23b3b', '#ffcf1f', '#1f8fe0', '#ffffff'], yazi = o => o.sn ? sayi(M.carkPara(S, o.sn)) : o.kutu ? 'Altın kutu' : o.turbo ? 'Turbo' : 'Uçak';
    const dilim = M.CARK.map((o, i) => `<g transform="rotate(${i * 45})"><path d="M0 0L-53.600 -129.300A140 140 0 0153.600 -129.300Z" fill="${renk[i % 4]}" stroke="#16304a" stroke-width="4"/><text transform="translate(0 -84) rotate(-90)" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="800" fill="${i % 2 ? '#16304a' : '#fff'}">${yazi(o)}</text></g>`).join('');
    const yazilar = M.CARK.map(yazi);
    kartAc(`<div class="cark"><svg class="ok" viewBox="0 0 38 40" aria-hidden="true"><path d="M4 4h30L19 36z" fill="#ffcf1f" stroke="#16304a" stroke-width="5" stroke-linejoin="round"/></svg><svg viewBox="-150 -150 300 300" aria-hidden="true"><circle r="147" fill="#16304a"/><g id="carkDon">${dilim}</g><circle r="24" fill="#fff" stroke="#16304a" stroke-width="6"/></svg></div><div class="govde"><h2 id="kartBaslik">Şans çarkı</h2><p id="carkYazi">Her dilimin şansı eşit.</p><button class="genis">Çevir</button></div>`);
    const b = kart.querySelector('.genis');
    b.onclick = () => {
      const k = M.carkCevir(S);
      if (k < 0) return;
      b.disabled = true; donuyor = true;
      const aci = 360 * 5 - k * 45 + (Math.random() - .5) * 30, an = $('carkDon').animate([{ transform: 'rotate(0)' }, { transform: `rotate(${aci}deg)` }], { duration: azHareket.matches ? 1 : 3600, easing: 'cubic-bezier(.12,.75,.15,1)', fill: 'forwards' });
      if (!azHareket.matches) for (let t = 60, ara = 70; t < 3300; t += ara, ara *= 1.13) setTimeout(SES.tik, t);
      const o = M.CARK[k];
      an.onfinish = () => {
        donuyor = false;
        $('carkYazi').innerHTML = `<b class="odul">${o.sn ? '+' + yazilar[k] : o.turbo ? 'Turbo kazandın!' : yazilar[k] + ' geliyor!'}</b>`;
        duyur($('carkYazi').textContent);
        SES.yeni(); titret(40);
        const r = kart.getBoundingClientRect();
        konfeti(r.width / 2, r.height * .35, 36, 190);
        b.disabled = false; b.textContent = 'Al'; b.focus();
        b.onclick = () => { kart.close(); if (o.sn) { akceler(innerWidth / 2, innerHeight / 2, 10); SES.para(); } if (o.turbo) turboEfekt(); ozet(); };
        kaydet();
      };
    };
  };
  let donuyor = false;
  kart.addEventListener('cancel', e => { if (donuyor) e.preventDefault(); });
  kart.addEventListener('click', e => { if (e.target === kart && !donuyor) kart.close(); });

  $('btnSes').onclick = () => { S.ses = !S.ses; sesYaz(); if (S.ses) SES.al(); kaydet(); };
  const sesYaz = () => $('btnSes').setAttribute('aria-pressed', S.ses);

  // ---- Zaman ----
  const donus = sn => { // uzakta geçen süre
    if (sn < 60) { S.para += M.gelir(S) * Math.max(0, sn); return; }
    const p = M.cevrimdisi(S, sn);
    S.para += p;
    if (!kart.open) kartAc(`${sahne(S.enIyi)}<div class="govde"><h2 id="kartBaslik">Tekrar hoş geldin</h2><p>Sen yokken uçakların çalıştı.</p><p class="odul">+${sayi(p)}</p><button class="genis">Topla</button></div>`, () => { akceler(innerWidth / 2, innerHeight / 2, 10); SES.para(); });
  };
  let son = performance.now(), ozetSon = 0, turPuanSon = 0;
  const kare = t => {
    requestAnimationFrame(kare);
    const dt = Math.max(0, (t - son) / 1000);
    son = t;
    if (dt > 2) { donus(dt); return; }
    // Kart açıkken oyun bekler; ödül turboları boşa gitmez
    if (!kart.open) {
      itme = Math.max(0, itme - dt * .35);
      const o = M.ilerlet(S, dt, hizKati());
      if (o.gelen.length || o.acilan.length) { ciz(); o.gelen.forEach(kutuInsin); o.acilan.forEach(kutuAcildi); }
      if (o.tur.length && !panel.open) {
        const r = $('saha').getBoundingClientRect(), top = o.tur.reduce((a, x) => a + x.para, 0);
        if (t - turPuanSon > 260) { turPuanSon = t; puan(r.left + r.width / 2, r.top + pist.p * .5, '+' + sayi(top), 'tur'); }
        SES.tur();
      }
      ucur();
    }
    if (t - ozetSon > 100) { ozetSon = t; ozet(); panelTazele(); }
  };
  setInterval(() => { if (!document.hidden) kaydet(); }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { surukleBitir(); kaydet(); }
    else { donus((Date.now() - S.zaman) / 1000); son = performance.now(); ozet(); }
  });
  addEventListener('pagehide', () => { if (!document.hidden) kaydet(); });

  // ---- Başlat ----
  sesYaz(); ciz(); pistOlc();
  if (ilkOyun) kartAc(`${sahne(1)}<div class="govde"><h2 id="kartBaslik">Uçak Birleştir</h2><p>Aynı iki uçağı birleştir, bir üst uçağı kap. An-225 Mriya’ya kadar yolun var!</p><button class="genis">Oyna</button></div>`, elGoster);
  else donus((Date.now() - S.zaman) / 1000);
  requestAnimationFrame(t => { son = t; kare(t); });
}
