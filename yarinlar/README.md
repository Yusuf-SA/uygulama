# All Tomorrows vitrini

C. M. Kösemen'in *All Tomorrows* kitabındaki insan sonrası türler, telefonda parmakla döndürülen canlı 3D modeller olarak. 31 tür, dört dönem.
`modeller` klasöründeki model vitrininin kardeşi; görüntüleyicinin temeli oradan alındı.

- **Çalıştırma:** `yarinlar` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
- **Bir yontuyu değiştirme:** `araclar/turler/<ad>.mjs` dosyasını düzenle, `node araclar/yap.mjs <ad>` çalıştır. `veri/<ad>.json` yenilenir. Ad yazmazsan hepsi yenilenir. Ek paket gerekmez.
- **Yeni tür:** adımlar `js/turler.js` başında.

| Klasör | İçinde |
| --- | --- |
| `araclar/` | Yontu aracı, ortak yüz, türlerin tarifleri |
| `veri/` | Araçtan çıkan iskeletli ağlar |
| `js/modeller/` | Her türün hareketi, sesi, gökyüzü; sonradan eklenen 23 tür `digerleri.js` içinde |
| `kucuk/` | Seçim çubuğu ve kataloğun küçük resimleri |
| `js/beden.js` | Ağı yükler; deri, göz, kanat zarı, ince kıllar |

İki ayaklı türler `araclar/insan.mjs` bedenini, Yüzücü ile Alet Yetiştiren `araclar/yunus.mjs` bedenini paylaşır. Gravital'in yontusu yok, tamamı `js/modeller/gravital.js` içinde çizilir.

## Kaynaklar

- Türler ve öykü: *All Tomorrows*, C. M. Kösemen. Hak sahibi yazardır; bu bir hayran çalışmasıdır. Biçimler kitaptaki çizimlere bakılarak, kodla sıfırdan yontuldu; kitaptan görsel ya da hazır model kullanılmadı. Metinler kitaptan alıntı değildir.
- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- `ses/savrulma` OpenGameArt, `ses/metal` Kenney, `ses/parilti` SFX Kit by Wyzowl; hepsi CC0 1.0. Diğer sesler `js/ses.js` içinde üretilir.

## Hız

- **Ağlar** farkları yazılıp sıkıştırılır (tür başına 80-390 KB), arka iş parçacığında açılır (`js/ac.js`, Safari 16.4 ve sonrası). Açılan türün komşuları boş vakitte indirilir.
- **Stüdyo yansıması** önceden hesaplıdır: `araclar/studyo-oda.js` değişirse `node araclar/studyo.mjs <klasör>` çalıştır, `veri/studyo.json` yenilenir.
- **three.js** kullanılan parçalara indirilmiştir: kodda yeni bir `THREE.` adı kullanırsan `node araclar/uc.mjs <klasör>` çalıştır, yoksa ad tanımsız kalır. `<klasör>`, içinde `npm i three@0.184.0 esbuild` yapılmış boş bir klasördür.
- **Çözünürlük** cihaza uyar: kareler gecikirse adım adım iner, gölge iki karede bir yenilenir (`js/uygulama.js`, `uyumla`).
- Gölgelendiriciler arka planda derlenir ve türler arasında saklanır; deri gürültüsü hazır bir 3B dokudan okunur.
