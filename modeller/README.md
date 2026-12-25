# Model vitrini

Telefonda parmakla döndürülen 3D modeller. Derleme adımı yok, düz HTML/CSS/JS ve three.js.

- **Çalıştırma:** `modeller` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
  Dosyaya çift tıklayınca açılmaz; tarayıcılar modülleri `file://` üzerinden yüklemez.
- **Yeni model:** `js/modeller/` içine bir dosya ekle, `js/modeller/liste.js` içine bir satır yaz.
  Dosyanın neyi döndürmesi gerektiği `liste.js` başında anlatılıyor, örnek `tek-yuzuk.js`.

## Kaynaklar

- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- Yüzükteki harflerin çizimi: Tengwar Annatar Italic, © 2004-2005 Johan Winge. Ticari olmayan kullanım için ücretsiz.
- Tek Yüzük, ışın kılıcı, altın Snitch ve Mjölnir hak sahiplerinin eserleridir. Modeller kodla sıfırdan çizildi; bu bir hayran çalışmasıdır.
