// Uçakların bilgileri ve kuşbakışı çizimleri (SVG). Burun hep yukarı bakar, ışık soldan gelir.
globalThis.Ucaklar = (() => {
  const BILGI = [null,
    { ad: 'Cessna 172 Skyhawk', kisa: 'Cessna 172', tur: 'Eğitim uçağı', kanat: '11 m', yil: 1955, not: 'Dünyanın en çok üretilen uçağı. Pek çok pilot uçmayı onunla öğrendi.' },
    { ad: 'Beechcraft King Air', kisa: 'King Air', tur: 'Çift turboprop', kanat: '17,7 m', yil: 1964, not: 'İki turboprop motoru ve T kuyruğuyla küçük pistlerin gözdesi.' },
    { ad: 'Learjet 75', kisa: 'Learjet 75', tur: 'Hafif özel jet', kanat: '15,5 m', yil: 2013, not: 'Efsane Learjet ailesinin son modellerinden. Yıl, hizmete girişidir.' },
    { ad: 'Gulfstream G650', kisa: 'G650', tur: 'Uzun menzilli özel jet', kanat: '30,4 m', yil: 2009, not: 'Kıtalar arası uçabilen, ses hızına yaklaşan bir özel jet.' },
    { ad: 'F-16 Fighting Falcon', kisa: 'F-16', tur: 'Savaş jeti', kanat: '10 m', yil: 1974, not: 'Tek motorlu, çok çevik ve ses hızının yaklaşık iki katına çıkıyor.' },
    { ad: 'F-22 Raptor', kisa: 'F-22 Raptor', tur: 'Hayalet savaş jeti', kanat: '13,6 m', yil: 1997, not: 'Köşeli gövdesi radarda çok küçük görünmesini sağlar.' },
    { ad: 'Boeing 737', kisa: 'Boeing 737', tur: 'Yolcu uçağı', kanat: '35,8 m', yil: 1967, not: 'Kısa ve orta mesafenin en tanıdık yolcu uçaklarından.' },
    { ad: 'C-130 Hercules', kisa: 'C-130', tur: 'Askeri kargo', kanat: '40,4 m', yil: 1954, not: 'Dört pervanesiyle toprak pistlere bile iner.' },
    { ad: 'Boeing 747', kisa: 'Boeing 747', tur: 'Dev yolcu uçağı', kanat: '64,4 m', yil: 1969, not: 'Gökyüzünün Kraliçesi. Öndeki kamburundan hemen tanınır.' },
    { ad: 'C-5 Galaxy', kisa: 'C-5 Galaxy', tur: 'Dev askeri kargo', kanat: '67,9 m', yil: 1968, not: 'Burnu yukarı açılır, içine tank sığar.' },
    { ad: 'Antonov An-225 Mriya', kisa: 'An-225 Mriya', tur: 'Efsane', kanat: '88,4 m', yil: 1988, not: 'Altı motorlu tek örnek. 2022’de yok edildi, burada yeniden uçuyor.' }
  ];
  const OLCEK = [0, .84, .86, .88, .9, .88, .91, .94, .96, .98, 1, 1.03]; // park yerindeki göreli boy

  // Yardımcılar. Her parça {d, dolgu}; gölge/siluet için aynı şekil tek renge boyanır.
  const cizer = tek => {
    const r = c => tek || c;
    const yol = (d, c, ek = '') => `<path d="${d}" fill="${r(c)}" ${ek}/>`;
    const nokta = (p, s) => 'M' + p.map(([x, y]) => `${x * s} ${y}`).join('L') + 'Z';
    const o = {
      yol, r,
      // Simetrik yüzey: sol açık, sağ gölgede
      cift: (p, a, b) => yol(nokta(p, -1), a, `stroke="${r(a)}" stroke-width="1.2" stroke-linejoin="round"`) + yol(nokta(p, 1), b, `stroke="${r(b)}" stroke-width="1.2" stroke-linejoin="round"`),
      cizgi: (p, c, w = 1) => tek && w < 2 ? '' : [-1, 1].map(s => `<path d="M${p.map(([x, y]) => `${x * s} ${y}`).join('L')}" fill="none" stroke="${r(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join(''),
      // Gövde: w yarı genişlik, y0 burun, y1 kuyruk
      govde: (w, y0, y1, burun, kuyruk, uc, a, b) => {
        const f = (k, x = 0) => `M${x} ${y0}C${k * w * .7} ${y0} ${k * w} ${y0 + burun * .45} ${k * w} ${y0 + burun}L${k * w} ${y1 - kuyruk}C${k * w} ${y1 - kuyruk * .5} ${k * uc} ${y1 - 3} ${k * uc} ${y1}L0 ${y1}Z`;
        return yol(f(-1), a, `stroke="${r(a)}" stroke-width=".6"`) + yol(f(1), a) + (tek ? '' : `<path d="M${w * .3} ${y0 + burun * .5}C${w * .5} ${y0 + burun} ${w * .4} ${y0 + burun} ${w * .4} ${y0 + burun * 1.3}L${w * .4} ${y1 - kuyruk}L${uc * .4} ${y1}L${uc} ${y1}C${uc} ${y1 - 3} ${w} ${y1 - kuyruk * .5} ${w} ${y1 - kuyruk}L${w} ${y0 + burun}C${w} ${y0 + burun * .6} ${w * .8} ${y0 + burun * .3} ${w * .3} ${y0 + burun * .12}Z" fill="${b}"/>`);
      },
      motor: (x, y0, y1, w, a, b) => [-1, 1].map(s => `<rect x="${x * s - w}" y="${y0}" width="${2 * w}" height="${y1 - y0}" rx="${w * .8}" fill="${r(a)}"/>` + (tek ? '' : `<rect x="${x * s + w * .1}" y="${y0}" width="${w * .9}" height="${y1 - y0}" rx="${w * .6}" fill="${b}"/><rect x="${x * s - w * .8}" y="${y0}" width="${w * 1.6}" height="2" rx="1" fill="#2a2f36"/>`)).join(''),
      pervane: (x, y, u) => (x ? [-1, 1] : [1]).map(s => `<ellipse cx="${x * s}" cy="${y}" rx="${u}" ry="1.3" fill="${r('#30353c')}" opacity="${tek ? 1 : .85}"/><circle cx="${x * s}" cy="${y - .4}" r="1.9" fill="${r('#c9ced4')}"/>`).join(''),
      cam: (y, w, h) => tek ? '' : `<path d="M${-w} ${y + h}Q${-w * .85} ${y} 0 ${y}Q${w * .85} ${y} ${w} ${y + h}Q0 ${y + h * .62} ${-w} ${y + h}Z" fill="#1d3345"/><path d="M${-w * .7} ${y + h * .62}Q${-w * .5} ${y + h * .2} ${-w * .1} ${y + h * .15}L${-w * .1} ${y + h * .5}Z" fill="#7fb0cc"/>`,
      kupol: (y, w, h, c, p) => tek ? '' : `<ellipse cx="0" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/><ellipse cx="${-w * .35}" cy="${y - h * .25}" rx="${w * .3}" ry="${h * .5}" fill="${p}"/>`,
      dikme: (y0, y1, a, w = 1.1) => yol(`M0 ${y0}L${w} ${y1}L${-w} ${y1}Z`, a)
    };
    return o;
  };

  const CIZ = [null,
    c => // Cessna 172: üstten düz kanat, tek pervane
      c.govde(5.6, -30, 40, 9, 34, 1.4, '#ffffff', '#cfd6dc') + c.yol('M-5.4 -20L5.4 -20L5.2 -16L-5.2 -16Z', '#1d3345') +
      c.cift([[0, 29], [17, 31], [18, 37], [0, 38]], '#ffffff', '#d5dce2') + c.cizgi([[0, 34.5], [17.5, 35]], '#d6283b', 1.8) +
      c.cift([[0, -16], [30, -16], [52, -13], [53, -3], [30, 0], [0, 0]], '#ffffff', '#dbe1e6') +
      c.cift([[44, -14.1], [52, -13], [53, -3], [44, -1.8]], '#d6283b', '#ad1c2d') + c.cizgi([[8, -4], [42, -5]], '#aeb8c0', .8) +
      c.cizgi([[2.3, 4], [1, 27]], '#d6283b', 1.4) + c.dikme(24, 41, '#d6283b') + c.pervane(0, -31, 13),
    c => // King Air: alçak kanat, iki pervane, T kuyruk
      c.cift([[4, -8], [16, -9], [52, -2], [53, 3], [16, 7], [4, 8]], '#f4f6f8', '#cdd5dc') + c.cift([[47, -2.8], [52, -2], [53, 3], [47, 3.8]], '#1f4e9e', '#173b79') +
      c.motor(17, -23, 6, 3.6, '#f4f6f8', '#bcc6cf') + c.govde(6, -46, 46, 16, 30, 1.6, '#ffffff', '#ccd4db') + c.cam(-36, 4.8, 7) +
      c.cizgi([[2.4, -22], [2.4, 14], [.8, 34]], '#1f4e9e', 1.5) + c.dikme(28, 48, '#1f4e9e', 1.4) +
      c.cift([[0, 41], [18, 44], [18, 49], [0, 50]], '#f4f6f8', '#cdd5dc') + c.pervane(17, -24, 10),
    c => // Learjet 75: ince gövde, arkada iki motor, winglet
      c.cift([[4, -2], [42, 15], [43, 20], [12, 17], [4, 18]], '#f2f5f7', '#c7d0d8') + c.cizgi([[42.5, 13.5], [43.5, 22]], '#0f8a8a', 2.4) +
      c.motor(9.2, 16, 34, 3.7, '#e8edf1', '#aab6c0') + c.govde(5.2, -52, 48, 24, 24, 1.4, '#ffffff', '#c9d2d9') + c.cam(-39, 4.2, 7) +
      c.cizgi([[1.8, -28], [1.8, 30]], '#0f8a8a', 1.3) + c.dikme(26, 52, '#0f8a8a', 1.4) + c.cift([[0, 42], [17, 50], [17, 54], [0, 52]], '#f2f5f7', '#c7d0d8'),
    c => // G650: daha uzun, geniş ok kanat
      c.cift([[4, -10], [54, 20], [55, 25], [16, 16], [4, 18]], '#e9edf2', '#bcc7d1') + c.cizgi([[54, 18], [56, 27]], '#b58a35', 2.2) + c.cizgi([[10, 12], [48, 20.5]], '#9fabb6', .8) +
      c.motor(10.2, 18, 39, 4.2, '#24406e', '#182c4e') + c.govde(5.8, -58, 54, 22, 28, 1.4, '#ffffff', '#ccd4dc') + c.cam(-49, 4.6, 7) +
      c.cizgi([[2, -34], [2, 28]], '#24406e', 1.4) + c.cizgi([[3.9, -34], [3.9, 24]], '#b58a35', .8) + c.dikme(28, 57, '#24406e', 1.5) +
      c.cift([[0, 47], [21, 56], [21, 60], [0, 57]], '#e9edf2', '#bcc7d1'),
    c => // F-16: kırpık delta, kabarcık kanopi, kanat ucu füzeleri
      c.cift([[3, -26], [8, -8], [38, 14], [38, 23], [6, 25]], '#a3adb6', '#7f8a94') + c.cizgi([[39.5, 5], [39.5, 28]], '#eef1f3', 2.4) + c.cizgi([[22, 6], [22, 22]], '#5f6a74', 2) +
      c.cift([[4, 32], [21, 43], [21, 50], [5, 48]], '#a3adb6', '#7f8a94') + c.govde(6, -58, 50, 38, 14, 4, '#b4bdc5', '#8b969f') +
      c.yol('M-3.6 49L3.6 49L2.8 55L-2.8 55Z', '#3a4149') + c.kupol(-27, 3.6, 11, '#3b3a2c', '#c9b26b') + c.dikme(14, 48, '#6d7882', 1.6) +
      c.cizgi([[12, 14], [32, 21]], '#6d7882', .8) + (c.r('') ? '' : '<circle cx="-31" cy="16" r="2.6" fill="none" stroke="#5f6a74" stroke-width="1"/>'),
    c => // F-22: elmas kanat, çift dikey kuyruk, altın kanopi
      c.cift([[8, 28], [30, 42], [30, 47], [18, 56], [9, 48]], '#7d8995', '#5d6873') + c.cift([[4, -32], [11, -16], [47, 14], [47, 20], [16, 34], [4, 34]], '#8c98a4', '#697581') +
      c.cizgi([[46, 15], [46, 19.5], [17, 32.5]], '#4d5762', 1) + c.govde(9, -58, 46, 44, 8, 7, '#9aa6b1', '#75818c') + c.yol('M-8 44L-1 44L-1.6 51L-6.6 51Z', '#2f363d') + c.yol('M8 44L1 44L1.6 51L6.6 51Z', '#2f363d') +
      c.kupol(-30, 3.8, 11, '#7a5a12', '#f0cf72') + c.cizgi([[4, -14], [5, 40]], '#5d6873', .9) + c.cift([[11, 20], [13, 20], [19, 42], [15, 42]], '#525d68', '#434d57'),
    c => // Boeing 737: iki motor, winglet
      c.motor(19, -16, 4, 4.6, '#e9edf0', '#b4bfc8') + c.cift([[5, -14], [20, -2], [55, 19], [56, 24], [21, 13], [5, 16]], '#dfe5ea', '#b5c0c9') + c.cizgi([[55.5, 16.5], [57, 26.5]], '#e8541e', 2.6) + c.cizgi([[10, 10], [48, 20]], '#96a3ae', .8) +
      c.cift([[2, 42], [22, 53], [22, 57], [2, 55]], '#dfe5ea', '#b5c0c9') + c.govde(6.9, -58, 58, 17, 30, 1.6, '#ffffff', '#cdd5dc') + c.cam(-53, 4.8, 6) + c.cizgi([[4.5, -34], [4.5, -31]], '#8996a1', .8) + c.dikme(32, 59, '#e8541e', 1.8),
    c => // C-130: düz kanat, dört pervane, zeytin yeşili
      c.cift([[4, 38], [24, 41], [24, 50], [3, 52]], '#77805c', '#5a6245') + c.govde(9, -48, 57, 14, 40, 2, '#838c67', '#626b4b') + c.cam(-42, 6.6, 8) +
      c.motor(19, -25, 0, 3.4, '#6d7654', '#4f573c') + c.motor(38, -23, -2, 3.4, '#6d7654', '#4f573c') + c.cift([[0, -17], [22, -17], [57, -13], [58, -6], [22, -1], [0, -1]], '#8a936d', '#69724f') +
      c.cizgi([[10, -5], [52, -8]], '#535b3f', .9) + c.dikme(30, 58, '#535b3f', 1.8) + c.pervane(19, -26, 8.6) + c.pervane(38, -24, 8.6) + (c.r('') ? '' : '<circle cx="-46" cy="-10.500" r="2.600" fill="#d6283b"/><circle cx="-46" cy="-10.500" r="1.100" fill="#fff"/>'),
    c => // Boeing 747: dört motor, ön kambur
      c.motor(20, -20, 0, 4, '#e6ebef', '#b0bcc6') + c.motor(37, -7, 12, 3.8, '#e6ebef', '#b0bcc6') + c.cift([[6, -20], [22, -5], [56, 25], [58, 30], [22, 13], [6, 14]], '#dbe2e8', '#afbbc5') + c.cizgi([[10, 9], [50, 25.500]], '#8f9da9', .9) +
      c.cift([[2, 42], [24, 55], [24, 59], [2, 56]], '#dbe2e8', '#afbbc5') + c.govde(8.2, -60, 59, 16, 34, 1.8, '#ffffff', '#ccd5dd') +
      (c.r('') ? '' : '<path d="M-5.500 -47Q-5.500 -55 0 -55Q5.500 -55 5.500 -47L4.600 -26Q0 -20 -4.600 -26Z" fill="#e7ecf0"/><path d="M1.500 -54.500Q5.500 -54 5.500 -47L4.600 -26Q3 -23 1.500 -22.500Z" fill="#b9c5cf"/>') + c.cam(-53.5, 4, 5) + c.cizgi([[5.6, -20], [5.6, 24]], '#1c63b7', 1.6) + c.dikme(32, 60, '#1c63b7', 2),
    c => // C-5 Galaxy: üstten kanat, dört motor, T kuyruk
      c.govde(9.6, -59, 56, 17, 36, 2.2, '#8d979f', '#6a747c') + c.cam(-52, 6.4, 6.5) + c.motor(21, -26, 0, 4.6, '#747f87', '#525c64') + c.motor(39, -13, 10, 4.4, '#747f87', '#525c64') +
      c.cift([[0, -23], [10, -21], [57, 17], [59, 22], [22, 8], [0, 7]], '#98a2aa', '#737d85') + c.cizgi([[10, 2], [50, 17]], '#59636b', 1) + c.cizgi([[3, -35], [3, -25]], '#59636b', .8) +
      c.dikme(28, 57, '#59636b', 2) + c.cift([[0, 45], [23, 55], [23, 60], [0, 57]], '#98a2aa', '#737d85'),
    c => // An-225: altı motor, H kuyruk, sarı-mavi şerit
      c.cift([[2, 42], [25, 47], [25, 54], [2, 55]], '#e4eaee', '#b7c3cc') + c.govde(9.4, -60, 57, 17, 32, 3, '#ffffff', '#cbd5dd') + c.cam(-53, 6.2, 6.5) +
      c.motor(18, -27, 0, 3.7, '#dfe6eb', '#a4b1bc') + c.motor(30, -18, 6, 3.7, '#dfe6eb', '#a4b1bc') + c.motor(42, -9, 12, 3.6, '#dfe6eb', '#a4b1bc') +
      c.cift([[0, -22], [11, -19], [59, 16], [60, 21], [22, 10], [0, 9]], '#eef2f5', '#bdc8d1') + c.cizgi([[11, 4], [53, 17]], '#93a1ad', 1) +
      c.cizgi([[7.4, 12], [6.6, 32]], '#1f6fd1', 1.8) + c.cizgi([[5, 12], [4.4, 34]], '#ffc915', 1.8) + c.cizgi([[25, 42], [25, 59]], '#1f6fd1', 3)
  ];

  // Çizgi film havası için her uçağın çevresine koyu kontur
  const kontur = f => `<g fill="#16304a" stroke="#16304a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${f(cizer('#16304a')).replace(/ stroke(-width)?="[^"]*"/g, '')}</g>`;
  const kutu = '-65 -67 130 134';
  // Sayfaya bir kez eklenir: #u1..#u11 renkli, #g1..#g11 siluet
  const semboller = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + CIZ.map((f, n) => !f ? '' :
    `<symbol id="u${n}" viewBox="${kutu}">${kontur(f)}${f(cizer(''))}</symbol><symbol id="g${n}" viewBox="${kutu}">${f(cizer('currentColor'))}</symbol>`).join('') + '</svg>';
  const resim = (n, siluet) => `<svg viewBox="${kutu}" aria-hidden="true"><use href="#${siluet ? 'g' : 'u'}${n}" x="-65" y="-67" width="130" height="134"/></svg>`;
  // Paraşütle inen kutu: normal (1) ve altın (2)
  const kutuResmi = tur => {
    const [a, b, c, d] = tur === 2 ? ['#ffd84a', '#f0a800', '#fff3b8', '#c2272d'] : ['#d99a5b', '#b87436', '#efc08a', '#2378e0'];
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="10" y="10" width="80" height="80" rx="13" fill="${b}" stroke="#16304a" stroke-width="6"/><path d="M13 22q0-9 9-9h56q9 0 9 9v46q0 9-9 9H22q-9 0-9-9z" fill="${a}"/><path d="M20 20h60" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M13 34h74M13 56h74" stroke="${b}" stroke-width="3"/><path d="M42 13h16v74H42z" fill="${d}"/><path d="M42 13h5v74h-5z" fill="#fff" opacity=".35"/><circle cx="50" cy="47" r="17" fill="#fff" stroke="#16304a" stroke-width="4"/><path d="M50 35l3 9 9 5v3l-9-2.500-.8 5 3 2v2.500L50 57.500l-5.200 1.500v-2.500l3-2-.8-5-9 2.500v-3l9-5z" fill="${d}"/></svg>`;
  };
  // Seviye rozetlerinin rengi
  const RENK = [0, '#3aa845', '#1f8fe0', '#0c9c95', '#7a52d1', '#e0457b', '#c93434', '#e0620d', '#6b7d1c', '#1c5fc4', '#4a5866', '#b8860b'];
  return { RENK, kutuResmi, BILGI, OLCEK, semboller, resim };
})();
