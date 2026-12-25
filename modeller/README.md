# Model vitrini

Telefonda parmakla döndürülen 3D modeller. Derleme adımı yok, düz HTML/CSS/JS ve three.js.

- **Çalıştırma:** `modeller` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
  Dosyaya çift tıklayınca açılmaz; tarayıcılar modülleri `file://` üzerinden yüklemez.
- **Yeni model:** `js/modeller/` içine bir dosya, `resim/` içine küçük resmini ekle, `js/modeller/liste.js` içine bir satır yaz.
  Dosyanın neyi döndürmesi gerektiği `liste.js` başında anlatılıyor, örnek `tek-yuzuk.js`.

## Kaynaklar

- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- Yüzük ve Sting'deki harflerin çizimi: Tengwar Annatar Italic, © 2004-2005 Johan Winge. Ticari olmayan kullanım için ücretsiz.
- Ses kayıtları (`ses/`), hepsi CC0 1.0 (kamu malı, kaynak göstermek gerekmez):
  - `ates`, `elektrik`, `kanat`, `savrulma`: OpenGameArt; `kilic-cek`, `metal`, `kalkan`: Kenney.
    İkisi de npm `game-sound-effects` paketinden.
  - `gok-gurultusu`, `parilti`, `guc-ac`, `guc-kapat`: SFX Kit by Wyzowl, npm `sfx-brain-kit` paketinden.
- Işın kılıcı, reaktör, Sting, Palantir ve Evenstar uğultusu ile Snitch vızıltısı kayıt değil, `js/ses.js` içinde üretilir.
- Tek Yüzük, Sting, ışın kılıcı, altın Snitch, Mjölnir, ark reaktörü, Kaptan Amerika'nın kalkanı, Palantir ve Evenstar hak sahiplerinin eserleridir. Modeller kodla sıfırdan çizildi; bu bir hayran çalışmasıdır.
