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
    if (!S.ses) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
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
  const SES = {
    birles: n => { ton(300 + n * 35, 620 + n * 60, .16); ton(620 + n * 60, 900 + n * 70, .2, 'sine', .1, .09); },
    al: () => ton(520, 760, .1),
    para: () => { ton(900, 910, .08, 'sine'); ton(1350, 1360, .14, 'sine', .1, .07); },
    olmaz: () => ton(190, 130, .16, 'square', .05),
    yeni: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, f * 1.01, .28, 'triangle', .13, i * .11))
  };
  const titret = ms => { try { navigator.vibrate?.(ms); } catch { } };

  // ---- Park yerleri ----
  const ucakHTML = n => `<span class="ucak" style="--o:${U.OLCEK[n]}">${U.resim(n, true).replace('<svg', '<svg class="golge"')}${U.resim(n)}<span class="sv">${n}</span></span>`;
  $('tahta').innerHTML = S.hucre.map((_, i) => `<button class="yer" data-i="${i}"></button>`).join('');
  const yerler = [...$('tahta').children];
  const gorunen = Array(yerler.length).fill(null); // gereksiz yeniden çizimi önler
  let secili = -1, surukle = null;

  const ciz = () => {
    const acik = M.acikHucre(S);
    yerler.forEach((el, i) => {
      const n = i < acik ? S.hucre[i] : -1;
      if (gorunen[i] !== n) {
        gorunen[i] = n;
        el.classList.toggle('kilit', n < 0);
        el.disabled = n < 0;
        el.innerHTML = n < 0 ? `<span>Seviye ${M.hucreSeviyesi(i)} ile açılır</span>` : `<span class="no">${i + 1}</span>${n ? ucakHTML(n) : ''}`;
        el.setAttribute('aria-label', n < 0 ? `Kilitli park yeri, seviye ${M.hucreSeviyesi(i)} ile açılır` : `Park ${i + 1}: ${n ? U.BILGI[n].ad + ', seviye ' + n : 'boş'}`);
      }
    });
    isaretle();
    ozet();
  };
  // Tutulan veya seçilen uçağın eşlerini parlatır
  const isaretle = () => {
    const a = surukle?.basladi ? surukle.i : secili, n = a >= 0 ? S.hucre[a] : 0;
    yerler.forEach((el, i) => {
      el.classList.toggle('es', !!n && i !== a && n < M.AYAR.enUst && S.hucre[i] === n && gorunen[i] > 0);
      el.classList.toggle('secili', i === secili);
    });
  };

  // ---- Üst ve alt bilgi ----
  const yaz = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
  let alSeviye = 0, hedefSeviye = 0;
  const ozet = () => {
    yaz('para', sayi(S.para));
    yaz('gelir', `saniyede ${hiz(M.gelir(S))}`);
    const n = M.magazaSeviyesi(S), f = M.fiyat(S, n), dolu = !M.bosYer(S).length;
    if (alSeviye !== n) { alSeviye = n; $('alResim').innerHTML = U.resim(n); $('alAd').textContent = U.BILGI[n].kisa; }
    yaz('alFiyat', dolu ? 'Park yeri dolu' : `Satın al: ${sayi(f)}`);
    $('btnAl').classList.toggle('az', dolu || S.para < f);
    const alinabilir = Object.keys(M.YUKSELTME).filter(k => { const p = M.yukFiyati(S, k); return p !== null && !M.yukKilitli(S, k) && S.para >= p; }).length;
    yaz('gelistirNot', alinabilir ? `${alinabilir} tane hazır` : 'Para biriktir');
    yaz('teslimYazi', dolu ? 'Park dolu: birleştir veya sat' : `${U.BILGI[M.teslimSeviyesi(S)].kisa} geliyor`);
    $('teslimBar').style.transform = `scaleX(${S.teslim / M.teslimSuresi(S)})`;
    const h = Math.min(M.AYAR.enUst, S.enIyi + 1);
    if (hedefSeviye !== h + (S.bitti ? 100 : 0)) {
      hedefSeviye = h + (S.bitti ? 100 : 0);
      $('hedef').innerHTML = S.bitti ? `<span>Filo tamam</span>${U.resim(11)}` : `<span>Sıradaki uçak<br>seviye ${h}</span>${U.resim(h, true)}`;
    }
  };

  // ---- Efektler ----
  const orta = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; };
  const gecici = (cls, x, y, metin = '') => {
    const e = document.createElement('span');
    e.className = cls; e.textContent = metin; e.style.left = x + 'px'; e.style.top = y + 'px';
    $('ustKat').append(e);
    return e;
  };
  const bitince = (e, kareler, ayar) => { e.animate(kareler, ayar).onfinish = () => e.remove(); };
  const puan = (x, y, metin) => bitince(gecici('puan', Math.min(innerWidth - 60, Math.max(60, x)), y, metin),
    azHareket.matches ? [{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }] : [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .6 }, { transform: 'translateY(-46px)', opacity: 0 }], { duration: 1000, easing: 'ease-out' });
  const patla = i => {
    if (azHareket.matches) return;
    const [x, y, w] = orta(yerler[i]), e = gecici('halka', x, y);
    e.style.width = e.style.height = w + 'px';
    bitince(e, [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 420, easing: 'ease-out' });
    yerler[i].querySelector('.ucak')?.animate([{ transform: 'scale(.55)' }, { transform: 'scale(1.18)', offset: .55 }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
  };
  const indir = i => { // yeni uçak kuyruk tarafından yerine yanaşır
    if (i < 0) return;
    yerler[i].querySelector('.ucak')?.animate(azHareket.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: 'translateY(45%) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
  };
  const salla = el => { if (!azHareket.matches) el.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 180 }); };

  // ---- Hamleler ----
  const oyna = (a, b) => {
    const sonuc = M.hamle(S, a, b);
    if (!sonuc) return;
    secili = -1;
    ciz();
    if (sonuc !== 'birles') { ton(260, 210, .07); return; }
    const n = S.hucre[b];
    patla(b); titret(15); SES.birles(n);
    duyur(`${U.BILGI[n].ad} oldu`);
    if (n > S.enIyi) {
      S.enIyi = n;
      const odul = Math.ceil(M.fiyat({ ...S, alinan: S.alinan.map(() => 0) }, M.magazaSeviyesi(S)) * 1.5);
      S.para += odul;
      if (n === M.AYAR.enUst) S.bitti = true;
      ciz();
      setTimeout(() => yeniUcak(n, odul), 380);
    } else {
      const [x, y] = orta(yerler[b]);
      puan(x, y - 10, U.BILGI[n].kisa);
    }
    kaydet();
  };
  const satisYap = (i, x, y) => {
    puan(x, y, '+' + sayi(M.sat(S, i)));
    SES.para(); ciz(); kaydet();
  };
  const al = (n, el) => {
    const i = M.satinAl(S, n);
    if (i < 0) { SES.olmaz(); salla(el); return false; }
    SES.al(); ciz(); indir(i); kaydet();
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
    if (surukle || !el || e.button || !(S.hucre[+el.dataset.i] > 0)) return;
    surukle = { i: +el.dataset.i, id: e.pointerId, x: e.clientX, y: e.clientY };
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
      surukle.hayalet.style.width = surukle.hayalet.style.height = w * 1.12 + 'px';
      el.classList.add('tasiniyor');
      $('satFiyat').textContent = `+${sayi(M.satisFiyati(S.hucre[i]))}`;
      $('oyun').classList.add('suruklenen');
      isaretle();
    }
    surukle.hayalet.style.transform = `translate(${e.clientX - w * .56}px,${e.clientY - w * .72}px)`; // parmağın biraz üstünde
    const b = yerBul(e.clientX, e.clientY);
    yerler.forEach((y, k) => y.classList.toggle('ustunde', k === b && k !== i && gorunen[k] >= 0));
    $('satAlani').classList.toggle('hazir', satBolgesi(e.clientY));
  });
  $('tahta').addEventListener('pointerup', e => {
    if (!surukle || e.pointerId !== surukle.id) return;
    const { i, basladi } = surukle, sat = basladi && satBolgesi(e.clientY);
    surukleBitir();
    if (!basladi) { tiklamaYut = true; dokun(i); return; }
    tiklamaYut = true;
    if (sat) satisYap(i, e.clientX, e.clientY - 40);
    else { const b = yerBul(e.clientX, e.clientY); if (b >= 0) oyna(i, b); }
  });
  $('tahta').addEventListener('pointercancel', surukleBitir);
  // Sürüklemeden de oynanır: bir uçağa, sonra eşine dokun (klavyede Enter)
  const dokun = i => {
    if (secili >= 0 && secili !== i) oyna(secili, i);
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
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('#tahta')) e.preventDefault(); });

  // ---- Pist: park eden uçaklar sırayla kalkar, dokunana bonus verir ----
  let kalkan = null;
  const kaldir = () => {
    if (document.hidden || kalkan) return;
    const uc = S.hucre.filter(Boolean);
    if (!uc.length) return;
    const n = uc[Math.floor(Math.random() * uc.length)], en = $('pist').clientWidth, e = document.createElement('span');
    e.className = 'kalkan';
    e.innerHTML = U.resim(n, true).replace('<svg', '<svg class="golge"') + U.resim(n);
    $('kalkis').append(e);
    kalkan = { e, n };
    const ayar = { duration: 3000, easing: 'cubic-bezier(.55,.05,.85,.6)', fill: 'both' };
    if (azHareket.matches) e.style.left = '50%';
    else e.firstChild.animate([{ transform: 'none' }, { transform: 'none', offset: .55 }, { transform: 'translate(26%,-14%)' }], ayar);
    const an = e.animate(azHareket.matches ? [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { opacity: 0 }]
      : [{ transform: 'translateX(-60px) scale(.8)' }, { transform: `translateX(${en * .5}px) scale(.8)`, offset: .6 }, { transform: `translateX(${en + 90}px) scale(1.2)` }], ayar);
    const bu = kalkan;
    an.onfinish = () => { e.remove(); if (kalkan === bu) kalkan = null; };
  };
  $('pist').addEventListener('click', () => {
    if (!kalkan || kalkan.alindi) return;
    kalkan.alindi = true;
    const bonus = Math.max(5, Math.ceil(M.gelir(S) * 4)), [x, y] = orta(kalkan.e);
    S.para += bonus;
    puan(x, y, '+' + sayi(bonus)); SES.para(); titret(10); ozet();
  });
  setInterval(kaldir, 4200);

  // ---- Paneller ----
  const panel = $('panel'), kart = $('kart');
  let acikPanel = '', sifirOnay = false;
  const YAZI = {
    hiz: ['Teslimat hızı', () => `Uçaklar ${M.teslimSuresi(S).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} saniyede bir geliyor`],
    sinif: ['Teslimat sınıfı', () => `Gelen uçak: ${U.BILGI[M.teslimSeviyesi(S)].kisa}`],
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
    panel.querySelectorAll('[data-al]').forEach(b => { b.disabled = dolu || S.para < M.fiyat(S, +b.dataset.al); b.lastChild.textContent = dolu ? 'Yer yok' : 'Satın al'; });
    panel.querySelectorAll('[data-yuk]').forEach(b => { const f = M.yukFiyati(S, b.dataset.yuk); b.disabled = f === null || M.yukKilitli(S, b.dataset.yuk) || S.para < f; });
  };
  const panelAc = ad => { surukleBitir(); acikPanel = ad; sifirOnay = false; panelCiz(); panel.showModal(); $('panelIcerik').scrollTop = 0; };
  const disaTikla = d => d.addEventListener('click', e => { if (e.target === d) d.close(); });
  disaTikla(panel); disaTikla(kart);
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
      secili = -1; panel.close(); ciz(); kaydet();
      return;
    }
    const { al: n, yuk: k } = b.dataset;
    if (n ? al(+n, b) : k && M.yukselt(S, k)) {
      if (k) { SES.para(); ozet(); kaydet(); }
      panelCiz();
      panel.querySelector(n ? `[data-al="${n}"]` : `[data-yuk="${k}"]`)?.focus();
    }
  });

  const kartAc = html => {
    surukleBitir();
    $('kartIcerik').innerHTML = html;
    if (!kart.open) kart.showModal();
    kart.querySelector('.genis').onclick = () => kart.close();
  };
  const sahne = n => `<div class="sahne">${U.resim(n, true).replace('<svg', '<svg class="golge"')}${U.resim(n)}</div>`;
  const yeniUcak = (n, odul) => {
    const b = U.BILGI[n], son = n === M.AYAR.enUst, acilan = M.acikHucre(S) - M.acikHucre({ enIyi: n - 1 });
    SES.yeni(); titret([20, 40, 30]);
    kartAc(`${sahne(n)}<div class="govde"><h2 id="kartBaslik">${b.ad}</h2><p class="kucuk">${b.tur}, kanat ${b.kanat}, ${b.yil}</p><p>${b.not}</p>` +
      (son ? '<p><strong>Tebrikler, filonun tamamını topladın!</strong> İstediğin kadar oynamaya devam edebilirsin.</p>' : '') +
      `<p class="odul">+${sayi(odul)} ödül${acilan ? `, +${acilan} park yeri` : ''}</p><button class="genis">Devam</button></div>`);
  };

  $('btnSes').onclick = () => { S.ses = !S.ses; sesYaz(); if (S.ses) SES.al(); kaydet(); };
  const sesYaz = () => $('btnSes').setAttribute('aria-pressed', S.ses);

  // ---- Zaman ----
  const donus = sn => { // uzakta geçen süre
    if (sn < 60) { S.para += M.gelir(S) * Math.max(0, sn); return; }
    const p = M.cevrimdisi(S, sn);
    S.para += p;
    if (!kart.open) kartAc(`${sahne(S.enIyi)}<div class="govde"><h2 id="kartBaslik">Tekrar hoş geldin</h2><p>Sen yokken uçakların çalıştı.</p><p class="odul">+${sayi(p)}</p><button class="genis">Devam</button></div>`);
  };
  let son = performance.now();
  setInterval(() => {
    const t = performance.now(), dt = Math.min(1, (t - son) / 1000);
    son = t;
    if (document.hidden) return;
    const i = M.ilerlet(S, dt);
    if (i >= 0) { ciz(); indir(i); } else ozet();
    panelTazele();
  }, 100);
  setInterval(() => { if (!document.hidden) kaydet(); }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { surukleBitir(); kaydet(); }
    else { donus((Date.now() - S.zaman) / 1000); son = performance.now(); ozet(); }
  });
  addEventListener('pagehide', () => { if (!document.hidden) kaydet(); });

  // ---- Başlat ----
  sesYaz(); ciz();
  if (ilkOyun) kartAc(`${sahne(1)}<div class="govde"><h2 id="kartBaslik">Uçak Birleştir</h2><p>Aynı iki uçağı sürükleyip birleştir, bir üst uçak gelsin. Cessna 172 ile başla, An-225 Mriya’ya ulaş.</p><p>Park eden uçaklar para kazandırır. Pistten kalkan uçağa dokunursan bonus alırsın.</p><button class="genis">Başla</button></div>`);
  else donus((Date.now() - S.zaman) / 1000);
  setTimeout(kaldir, 800);
}
