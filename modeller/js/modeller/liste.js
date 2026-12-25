// Vitrindeki modeller. Yeni model eklemek için:
//   1. Bu klasöre yeni-model.js dosyasını koy (örnek: tek-yuzuk.js).
//   2. Aşağıya bir satır, resim/ klasörüne de aynı adla bir küçük resim (yeni-model.webp) ekle.
//      Ana ekranda kendiliğinden görünür.
//
// Model dosyası `kur(ortam)` fonksiyonunu dışa açar ve şunları döndürür:
//   nesne      THREE.Object3D, merkezi (0,0,0); parmakla dönen parça
//   yaricap    modeli saran kürenin yarıçapı (eylem sırasında değişebilir, kadraj izler)
//   durus      [x, y, z] başlangıç açısı, radyan
//   zemin      CSS arka planı;  zemin2: eylem açıkken görünen arka plan
//   sahne      (isteğe bağlı) dönmeyen parçalar, ör. kıvılcımlar
//   eylem      (isteğe bağlı) { ac, kapat, not, degistir(acik) } ana düğme
//   renkler    (isteğe bağlı) { ad, liste: [{ ad, renk }], secili, sec(i) } renk seçici; sec zemin2'yi değiştirebilir
//   guncelle   (isteğe bağlı) (sn, gecen, hareket) => hareket sürüyorsa true; hareket: parmakla çevirme hızı
//   sesVer     (isteğe bağlı) (acik) => kullanıcı eylem düğmesine basınca; sesler ortam.ses ile çalınır (js/ses.js)
//   dokun      (oyunlar) ({ x, y, birim }) => dokunulan nokta; verilirse model parmakla dönmez
// ortam: { renderer, azHareket, ses, alan(), eylemKapat(), ipucu(yazi), bilgi(yazi) }
export const MODELLER = [
  { id: 'snitch-oyunu', ad: 'Snitch’i Yakala', kaynak: 'Oyun', oyun: true, yukle: () => import('./snitch-oyunu.js') },
  { id: 'tek-yuzuk', ad: 'Tek Yüzük', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./tek-yuzuk.js') },
  { id: 'isin-kilici', ad: 'Işın Kılıcı', kaynak: 'Yıldız Savaşları', yukle: () => import('./isin-kilici.js') },
  { id: 'altin-snitch', ad: 'Altın Snitch', kaynak: 'Harry Potter', yukle: () => import('./altin-snitch.js') },
  { id: 'thor-cekici', ad: 'Thor’un Çekici', kaynak: 'Mjölnir', yukle: () => import('./thor-cekici.js') },
  { id: 'kalkan', ad: 'Kalkan', kaynak: 'Kaptan Amerika', yukle: () => import('./kalkan.js') },
  { id: 'palantir', ad: 'Palantir', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./palantir.js') },
  { id: 'evenstar', ad: 'Evenstar', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./evenstar.js') },
  { id: 'ark-reaktoru', ad: 'Ark Reaktörü', kaynak: 'Demir Adam', yukle: () => import('./ark-reaktoru.js') },
  { id: 'sting', ad: 'Sting', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./sting.js') },
];
