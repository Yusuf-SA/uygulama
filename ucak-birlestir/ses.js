// Ses motoru. Dosyalar ses/ klasöründe; kaynakları ses/KAYNAKLAR.md içinde.
globalThis.Ses = (() => {
  // ad: [dosya, ses düzeyi]. Düzeyler ölçülüp eşitlendi: ödüller önde, sık çalanlar kısık.
  const LISTE = {
    nota: ['nota', .46], pop: ['pop', .56], fanfar: ['fanfar', .26], jet: ['jet', .25], pervane: ['pervane', .35], turbo: ['turbo', .85],
    kutuIn: ['kutu-in', .9], kutuAc: ['kutu-ac', .95], altin: ['altin', .54], para: ['para', .76], paralar: ['paralar', 1],
    tur1: ['tur1', .22], tur2: ['tur2', .4], tur3: ['tur3', .4], al: ['al', .9], tikla: ['tikla', .47], kapat: ['kapat', .57],
    olmaz: ['olmaz', .95], tut: ['tut', .32], birak: ['birak', .53], cark: ['cark', .36], gorev: ['gorev', 1.2], odul: ['odul', 1], sat: ['sat', 1],
    muzik: ['muzik', .3]
  };
  const DONGU_BAS = .5, DONGU_BOY = 16 * 4 * 60 / 108; // uret.py ile aynı olmalı
  const ayar = { efekt: true, muzik: true };
  const yol = ad => `ses/${LISTE[ad][0]}.mp3`;
  const ham = {}, tampon = {}, sonCalma = {};
  let ac, efektK, muzikK, kisK, calan = null, muzikIstek = false, basit = location.protocol === 'file:', etiket = null;

  const indir = ad => ham[ad] ||= fetch(yol(ad)).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); });
  const hazirla = async ad => {
    try { tampon[ad] = await ac.decodeAudioData(await indir(ad)); } catch { delete ham[ad]; }
  };
  if (!basit) for (const ad in LISTE) if (ad !== 'muzik') indir(ad).catch(() => { });

  // Tarayıcılar sesi ancak oyuncu dokununca açar; her dokunuşta denenir (iPhone aramadan sonra da susturur)
  const uyan = () => {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const sinir = ac.createDynamicsCompressor(); // üst üste binen sesler çatlamasın
        sinir.threshold.value = -10; sinir.ratio.value = 8; sinir.attack.value = .002; sinir.release.value = .12;
        efektK = ac.createGain(); muzikK = ac.createGain(); kisK = ac.createGain();
        efektK.connect(sinir); muzikK.connect(kisK).connect(sinir); sinir.connect(ac.destination);
        if (!basit) { for (const ad in LISTE) if (ad !== 'muzik') hazirla(ad); }
      }
      if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => { });
      if (ayar.muzik) muzikBasla();
    } catch { }
  };
  for (const o of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(o, uyan, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { ac?.suspend().catch(() => { }); etiket?.pause(); }
    else { ac?.resume().catch(() => { }); if (ayar.muzik) etiket?.play().catch(() => { }); }
  });

  const muzikBasla = async () => {
    if (muzikIstek) return;
    muzikIstek = true;
    if (basit) { // dosya doğrudan açıldıysa fetch çalışmaz
      etiket = new Audio(yol('muzik')); etiket.loop = true; etiket.volume = LISTE.muzik[1];
      etiket.play().catch(() => { muzikIstek = false; });
      return;
    }
    if (!tampon.muzik) await hazirla('muzik');
    if (!tampon.muzik) { muzikIstek = false; return; }
    if (!ayar.muzik) { muzikIstek = false; return; }
    calan = ac.createBufferSource();
    calan.buffer = tampon.muzik; calan.loop = true;
    calan.loopStart = DONGU_BAS; calan.loopEnd = DONGU_BAS + DONGU_BOY;
    calan.connect(muzikK);
    muzikK.gain.setValueAtTime(0, ac.currentTime);
    muzikK.gain.linearRampToValueAtTime(LISTE.muzik[1], ac.currentTime + 1.2);
    calan.start(0, DONGU_BAS);
  };
  const muzikDur = () => {
    etiket?.pause(); etiket = null;
    try { calan?.stop(); } catch { }
    calan = null; muzikIstek = false;
  };

  // guc: düzey çarpanı, hiz: perde/hız, bekle: sn sonra, ara: aynı sesin iki çalışı arasında en az sn
  const cal = (ad, { guc = 1, hiz = 1, bekle = 0, ara = .03 } = {}) => {
    if (!ayar.efekt || !ac || document.hidden) return;
    const t = performance.now() / 1000 + bekle;
    if (t - (sonCalma[ad] ?? -9) < ara) return;
    sonCalma[ad] = t;
    try {
      if (basit) {
        const a = new Audio(yol(ad)); a.volume = Math.min(1, LISTE[ad][1] * guc); a.preservesPitch = false; a.playbackRate = Math.min(4, hiz);
        setTimeout(() => a.play().catch(() => { }), bekle * 1000);
        return;
      }
      if (!tampon[ad]) return;
      const k = ac.createBufferSource(), g = ac.createGain();
      k.buffer = tampon[ad]; k.playbackRate.value = hiz; g.gain.value = LISTE[ad][1] * guc;
      k.connect(g).connect(efektK); k.start(ac.currentTime + bekle);
    } catch { }
  };
  // Kutlama sırasında müziği kısar
  const kis = sure => {
    if (!ac) return;
    const g = kisK.gain, t = ac.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(.2, t + .08); g.setValueAtTime(.2, t + sure); g.linearRampToValueAtTime(1, t + sure + .9);
  };
  const tempo = x => { try { if (calan) calan.playbackRate.setTargetAtTime(x, ac.currentTime, .15); if (etiket) etiket.playbackRate = x; } catch { } };

  const az = () => .94 + Math.random() * .12; // aynı ses her seferinde azıcık farklı
  const GAM = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; // Do majör beş ses; müzikle hep uyumlu
  return {
    ayar, uyan,
    durum: () => ({ ac: ac?.state, hazir: Object.keys(tampon).length, muzik: !!(calan || etiket), basit }),
    muzikAc: a => { ayar.muzik = a; if (a) uyan(); else muzikDur(); },
    birles: (k, n) => {
      const h = 2 ** (GAM[Math.min(k, GAM.length) - 1] / 12);
      cal('pop', { hiz: az() });
      cal('nota', { hiz: h, bekle: .03, ara: .01 });
      if (k > 2) cal('nota', { hiz: h * 1.5, guc: .5, bekle: .11, ara: .01 });
      cal([1, 2, 8].includes(n) ? 'pervane' : 'jet', { hiz: (n > 8 ? .8 : 1) * az(), bekle: .1, ara: 1.2 }); // pervaneliler homurdanır, jetler ıslıklar
    },
    fanfar: () => { kis(2.6); cal('fanfar'); },
    gorev: () => cal('gorev'),
    odul: () => { kis(1); cal('odul'); cal('paralar', { bekle: .25 }); },
    altin: () => { cal('altin', { bekle: .08 }); cal('paralar', { bekle: .3, guc: .7 }); },
    kutuIndi: () => cal('kutuIn', { hiz: az(), bekle: azHareket() ? 0 : .7 }),
    kutuAc: () => { cal('kutuAc', { hiz: 1.15 * az() }); cal('pop', { hiz: 1.3, bekle: .06, guc: .7, ara: 0 }); },
    para: () => cal('paralar', { hiz: az() }),
    tur: () => cal('tur' + (1 + Math.floor(Math.random() * 3)), { hiz: az(), ara: .22 }),
    al: () => { cal('al'); cal('para', { guc: .8, bekle: .05 }); },
    sat: () => cal('sat'),
    turbo: () => { cal('turbo'); tempo(1.12); },
    turboBitti: () => tempo(1),
    tik: () => cal('cark', { hiz: az() }),
    tikla: () => cal('tikla'), kapat: () => cal('kapat'),
    olmaz: () => cal('olmaz', { ara: .15 }),
    tut: () => cal('tut', { hiz: 1.2 * az() }), birak: () => cal('birak', { hiz: az() })
  };
  function azHareket() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
})();
