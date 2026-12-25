// Vitrindeki modeller. Yeni model eklemek için:
//   1. Bu klasöre yeni-model.js dosyasını koy (örnek: tek-yuzuk.js).
//   2. Aşağıya bir satır ekle. Alttaki seçim çubuğunda kendiliğinden görünür.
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
export const MODELLER = [
  { id: 'tek-yuzuk', ad: 'Tek Yüzük', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./tek-yuzuk.js') },
  { id: 'isin-kilici', ad: 'Işın Kılıcı', kaynak: 'Yıldız Savaşları', yukle: () => import('./isin-kilici.js') },
  { id: 'altin-snitch', ad: 'Altın Snitch', kaynak: 'Harry Potter', yukle: () => import('./altin-snitch.js') },
  { id: 'thor-cekici', ad: 'Thor’un Çekici', kaynak: 'Mjölnir', yukle: () => import('./thor-cekici.js') },
  { id: 'ark-reaktoru', ad: 'Ark Reaktörü', kaynak: 'Demir Adam', yukle: () => import('./ark-reaktoru.js') },
  { id: 'sting', ad: 'Sting', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./sting.js') },
];
