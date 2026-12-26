# All Tomorrows vitrini

C. M. Kösemen'in *All Tomorrows* kitabındaki insan sonrası türler, telefonda parmakla döndürülen canlı 3D modeller olarak. 26 tür, dört dönem.
`modeller` klasöründeki model vitrininin kardeşi; görüntüleyicinin temeli oradan alındı.

- **Çalıştırma:** `yarinlar` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
- **Bir yontuyu değiştirme:** `araclar/turler/<ad>.mjs` dosyasını düzenle, `node araclar/yap.mjs <ad>` çalıştır. `veri/<ad>.json` yenilenir. Ad yazmazsan hepsi yenilenir. Ek paket gerekmez.
- **Yeni tür:** adımlar `js/turler.js` başında.

| Klasör | İçinde |
| --- | --- |
| `araclar/` | Yontu aracı, ortak yüz, türlerin tarifleri |
| `veri/` | Araçtan çıkan iskeletli ağlar |
| `js/modeller/` | Her türün hareketi, sesi, gökyüzü; sonradan eklenen 18 tür `digerleri.js` içinde |
| `kucuk/` | Seçim çubuğu ve kataloğun küçük resimleri |
| `js/beden.js` | Ağı yükler; deri, göz, kanat zarı, ince kıllar |

İki ayaklı türler `araclar/insan.mjs` bedenini, Yüzücü ile Alet Yetiştiren `araclar/yunus.mjs` bedenini paylaşır. Gravital'in yontusu yok, tamamı `js/modeller/gravital.js` içinde çizilir.

## Kaynaklar

- Türler ve öykü: *All Tomorrows*, C. M. Kösemen. Hak sahibi yazardır; bu bir hayran çalışmasıdır. Biçimler kitaptaki çizimlere bakılarak, kodla sıfırdan yontuldu; kitaptan görsel ya da hazır model kullanılmadı. Metinler kitaptan alıntı değildir.
- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- `ses/savrulma` OpenGameArt, `ses/metal` Kenney, `ses/parilti` SFX Kit by Wyzowl; hepsi CC0 1.0. Diğer sesler `js/ses.js` içinde üretilir.

## Hız

Ağlar farkları yazılıp sıkıştırılır (tür başına 80-270 KB), tarayıcıda `DecompressionStream` ile açılır (Safari 16.4 ve sonrası).
Açılan türden başlayarak komşular boş vakitte indirilir; deri gölgelendiricisi bir kez derlenip paylaşılır.
