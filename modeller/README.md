# Model vitrini

Telefonda parmakla döndürülen 3D modeller. Derleme adımı yok, düz HTML/CSS/JS ve three.js.

- **Çalıştırma:** `modeller` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
  Dosyaya çift tıklayınca açılmaz; tarayıcılar modülleri `file://` üzerinden yüklemez.
- **Yeni model:** `js/modeller/` içine bir dosya, `resim/` içine küçük resmini ekle, `js/modeller/liste.js` içinde ait olduğu dünyaya bir satır yaz.
  Dosyanın neyi döndürmesi gerektiği `liste.js` başında anlatılıyor, örnek `tek-yuzuk.js`.
- **Dışa aktarma:** `node disa-aktar/disa-aktar.mjs` (Node.js 20+ ve ilk seferde internet ister) `cikti/` içine ikisini üretir:
  - `model-vitrini.html`: resim, ses ve yazı tipleri içinde olan tek dosya; çift tıklayınca açılır, internet istemez.
  - `site/`: https sunan bir yere konacak klasör. Telefonda "Ana ekrana ekle" ile uygulama gibi kurulur, ilk açılıştan sonra internetsiz çalışır.
    Arama motorlarına kapalıdır (`noindex`), yine de adresi bilen herkes açabilir.

## Kaynaklar

- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- Yüzük ve Sting'deki harflerin çizimi: Tengwar Annatar Italic, © 2004-2005 Johan Winge. Ticari olmayan kullanım için ücretsiz.
- Dışa aktarılan sürümdeki yazı tipleri (`disa-aktar/yazi/`): Alegreya Sans, Almendra, Caveat Brush; SIL Open Font License 1.1, Google Fonts.
- Ses kayıtları (`ses/`), hepsi CC0 1.0 (kamu malı, kaynak göstermek gerekmez):
  - `ates`, `elektrik`, `kanat`, `savrulma`, `sayfa`, `korna`, `kabarcik`, `ciyak`, `pat`, `yay`, `nefes`, `tiktak`, `buz`, `portal`, `tislama`, `lokma`, `sihir`: OpenGameArt;
    `kilic-cek`, `metal`, `kalkan`, `lazer`, `uzay-motoru`, `patlama`, `kapi`, `tas`, `itis`, `guc-alani`, `onay`, `isin`, `vicik`: Kenney.
    İkisi de npm `game-sound-effects` paketinden.
  - `gok-gurultusu`, `parilti`, `guc-ac`, `guc-kapat`: SFX Kit by Wyzowl, npm `sfx-brain-kit` paketinden.
- Uğultu ve vızıltıların hepsi (ışın kılıcı, reaktör, Sting, golf arabası, portal silahı, Master Sword...), klavyenin ezgisi ve Snitch vızıltısı kayıt değil, `js/ses.js` içinde üretilir.
- Tek Yüzük, Sting, ışın kılıcı, altın Snitch, Mjölnir, ark reaktörü, Kaptan Amerika'nın kalkanı, Palantir, Evenstar ile `liste.js` içindeki öteki bütün film, dizi ve oyun eşyaları hak sahiplerinin eserleridir. Modeller kodla sıfırdan çizildi; bu bir hayran çalışmasıdır.
