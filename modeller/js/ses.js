// Ses motoru. Kayıtlar ses/ klasöründe, uğultular kodla üretilir. Tarayıcılar dokunmadan ses açtırmaz;
// bu yüzden her şey ilk düğmede kurulur.
let ctx = null, ana = null, beyaz = null, acik = true;
try { acik = localStorage.getItem('ses') !== 'kapali'; } catch {}
const kayit = new Map(), surenler = new Set();

function hazirla() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const sinir = ctx.createDynamicsCompressor(); // üst üste binen sesler patlamasın
    ana = ctx.createGain();
    ana.gain.value = acik ? 0.9 : 0;
    ana.connect(sinir).connect(ctx.destination);
    beyaz = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = beyaz.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (acik && ctx.state !== 'running') ctx.resume().catch(() => {});
}
function yukle(ad) {
  if (!kayit.has(ad)) {
    kayit.set(ad, fetch(new URL(`../ses/${ad}.mp3`, import.meta.url))
      .then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(b => new Promise((ok, ret) => ctx.decodeAudioData(b, ok, ret)))
      .catch(h => { console.warn('Ses yüklenemedi:', ad, h); kayit.delete(ad); return null; }));
  }
  return kayit.get(ad);
}
// Sonunu başına karıştırarak eksiz dönen kopya
const eksiz = new Map();
function eksizYap(ad, b) {
  if (eksiz.has(ad)) return eksiz.get(ad);
  const k = Math.min(b.sampleRate * 0.4 | 0, b.length / 4 | 0), y = ctx.createBuffer(b.numberOfChannels, b.length - k, b.sampleRate);
  for (let c = 0; c < b.numberOfChannels; c++) {
    const e = b.getChannelData(c), h = y.getChannelData(c);
    h.set(e.subarray(0, h.length));
    for (let i = 0; i < k; i++) h[i] = e[i] * Math.sqrt(i / k) + e[h.length + i] * Math.sqrt(1 - i / k);
  }
  eksiz.set(ad, y);
  return y;
}

// Süren ses: güç ve hız yumuşakça değişir, dur() ile söner
function surdur(baslat) {
  const g = ctx.createGain(), kaynak = [], hizlar = [];
  g.gain.value = 0;
  g.connect(ana);
  let bitti = false;
  const s = {
    guc(x, sure = 0.08) { if (!bitti) g.gain.setTargetAtTime(x, ctx.currentTime, sure); },
    hiz(x, sure = 0.06) { if (!bitti) for (const [p, taban] of hizlar) p.setTargetAtTime(taban * x, ctx.currentTime, sure); },
    dur(sure = 0.15) {
      if (bitti) return;
      g.gain.setTargetAtTime(0, ctx.currentTime, sure);
      bitti = true;
      surenler.delete(s);
      setTimeout(() => { kaynak.forEach(k => { try { k.stop(); } catch {} }); g.disconnect(); }, sure * 6000);
    },
  };
  surenler.add(s);
  baslat(g, (k, p) => { kaynak.push(k); if (p) hizlar.push([p, p.value]); }, () => bitti);
  return s;
}

export const ses = {
  get acik() { return acik; },
  uyan: hazirla,
  ayarla(a) {
    acik = a;
    try { localStorage.setItem('ses', a ? 'acik' : 'kapali'); } catch {}
    hazirla();
    ana.gain.setTargetAtTime(a ? 0.9 : 0, ctx.currentTime, 0.05);
  },
  onYukle(...adlar) { if (ctx) adlar.forEach(yukle); },
  // Bir kez çal
  cal(ad, { guc = 1, hiz = 1, gecikme = 0 } = {}) {
    if (!ctx || !acik) return;
    const an = ctx.currentTime;
    yukle(ad).then(b => {
      if (!b || ctx.currentTime - an > 1.5) return; // çok geç geldiyse görüntüyle uyuşmaz
      const k = ctx.createBufferSource(), g = ctx.createGain();
      k.buffer = b; k.playbackRate.value = hiz; g.gain.value = guc;
      k.connect(g).connect(ana);
      k.start(Math.max(ctx.currentTime, an + gecikme));
    });
  },
  // Kaydı sürekli döndür
  dongu(ad, hiz = 1) {
    return surdur((cikis, ekle, bitti) => yukle(ad).then(b => {
      if (!b || bitti()) return;
      const k = ctx.createBufferSource();
      k.buffer = eksizYap(ad, b); k.loop = true; k.playbackRate.value = hiz;
      k.connect(cikis); k.start();
      ekle(k, k.playbackRate);
    }));
  },
  // Kodla üretilen uğultu. teller: [dalga, frekans, güç]; suz: alçak geçiren süzgeç; titre: [frekans, derinlik]
  ugultu({ teller, suz = 800, titre }) {
    return surdur((cikis, ekle) => {
      const f = ctx.createBiquadFilter(), t = ctx.createGain();
      f.type = 'lowpass'; f.frequency.value = suz;
      f.connect(t).connect(cikis);
      if (titre) {
        const l = ctx.createOscillator(), d = ctx.createGain();
        l.frequency.value = titre[0]; d.gain.value = titre[1];
        l.connect(d).connect(t.gain); l.start(); ekle(l);
      }
      for (const [dalga, frekans, guc] of teller) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = dalga; o.frequency.value = frekans; g.gain.value = guc;
        o.connect(g).connect(f); o.start(); ekle(o, o.frequency);
      }
      ekle({ stop() {} }, f.frequency);
    });
  },
  // Kanat vızıltısı: hızla açılıp kısılan süzülmüş hışırtı
  vizilti({ orta = 1500, vurus = 24 } = {}) {
    return surdur((cikis, ekle) => {
      const k = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), l = ctx.createOscillator(), d = ctx.createGain();
      k.buffer = beyaz; k.loop = true;
      f.type = 'bandpass'; f.frequency.value = orta; f.Q.value = 1.1;
      g.gain.value = 0.5; l.type = 'triangle'; l.frequency.value = vurus; d.gain.value = 0.5;
      l.connect(d).connect(g.gain);
      k.connect(f).connect(g).connect(cikis);
      k.start(); l.start();
      ekle(k, f.frequency); ekle(l, l.frequency);
    });
  },
  sustur() { for (const s of [...surenler]) s.dur(0.08); },
};

// Sekme arkaya geçince sus
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {}); else if (acik) ctx.resume().catch(() => {});
});
