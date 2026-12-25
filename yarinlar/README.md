# All Tomorrows vitrini

C. M. Kösemen'in *All Tomorrows* kitabındaki insan sonrası türler, telefonda parmakla döndürülen canlı 3D modeller olarak.
`modeller` klasöründeki model vitrininin kardeşi; görüntüleyicinin temeli oradan alındı.

- **Çalıştırma:** `yarinlar` klasöründe `python3 -m http.server` yaz, `http://localhost:8000` adresini aç.
- **Bir yontuyu değiştirme:** `araclar/turler/<ad>.mjs` dosyasını düzenle, `node araclar/yap.mjs <ad>` çalıştır. `veri/<ad>.json` yenilenir. Ek paket gerekmez.
- **Yeni tür:** adımlar `js/turler.js` başında.

| Klasör | İçinde |
| --- | --- |
| `araclar/` | Yontu aracı, ortak yüz, türlerin tarifleri |
| `veri/` | Araçtan çıkan iskeletli ağlar |
| `js/modeller/` | Her türün hareketi, sesi, gökyüzü |
| `js/beden.js` | Ağı yükler; deri, göz, kanat zarı |

Gravital'in yontusu yok, tamamı `js/modeller/gravital.js` içinde çizilir.

## Kaynaklar

- Türler ve öykü: *All Tomorrows*, C. M. Kösemen. Hak sahibi yazardır; bu bir hayran çalışmasıdır. Modeller kitaptaki çizimlerin kopyası değil, kodla sıfırdan yapılmış yorumlardır. Metinler kitaptan alıntı değildir.
- three.js 0.184.0, MIT (`js/vendor/three-LICENSE.txt`).
- `ses/savrulma` OpenGameArt, `ses/metal` Kenney, `ses/parilti` SFX Kit by Wyzowl; hepsi CC0 1.0. Diğer sesler `js/ses.js` içinde üretilir.
