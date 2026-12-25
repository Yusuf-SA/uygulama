# Uçak Birleştir

Tarayıcıda çalışan uçak birleştirme oyunu. Kurulum gerekmez: `index.html` dosyasını aç.

- `mantik.js`: kurallar ve ekonomi. Zorluk ayarları en üstteki `AYAR`, `TUR` ve `YUKSELTME` içinde; kutu, kombo, turbo, görev ve şans çarkı da burada.
- `ucaklar.js`: 11 uçağın bilgileri ve SVG çizimleri.
- `oyun.js`: ekran, pist turu, efektler, sürükleme ve kayıt (`localStorage`).
- `style.css`: görünüm.
- `ses.js` ve `ses/`: ses motoru ve ses dosyaları. Kaynak ve lisanslar `ses/KAYNAKLAR.md` içinde, üretilen sesler `ses/uret.py` ile yeniden yapılabilir.
