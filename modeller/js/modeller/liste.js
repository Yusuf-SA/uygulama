// Vitrindeki modeller. Yeni model eklemek için:
//   1. Bu klasöre yeni-model.js dosyasını koy (örnek: tek-yuzuk.js).
//   2. Aşağıda ait olduğu dünyaya bir satır (yeni dünya için yeni bir grup), resim/ klasörüne de aynı adla bir küçük resim (yeni-model.webp) ekle.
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
// ortam: { renderer, azHareket, ses, eylemKapat() }
export const DUNYALAR = [
  { ad: 'Yüzüklerin Efendisi', modeller: [
    { id: 'tek-yuzuk', ad: 'Tek Yüzük', yukle: () => import('./tek-yuzuk.js') },
    { id: 'sting', ad: 'Sting', yukle: () => import('./sting.js') },
    { id: 'palantir', ad: 'Palantir', yukle: () => import('./palantir.js') },
    { id: 'evenstar', ad: 'Evenstar', yukle: () => import('./evenstar.js') },
  ] },
  { ad: 'Esrarengiz Kasaba', modeller: [
    { id: 'gunluk-3', ad: 'Günlük 3', yukle: () => import('./gunluk-3.js') },
    { id: 'dipper-sapkasi', ad: 'Dipper’ın Şapkası', yukle: () => import('./dipper-sapkasi.js') },
  ] },
  { ad: 'Sürekli Dizi', modeller: [
    { id: 'sihirli-klavye', ad: 'Sihirli Klavye', yukle: () => import('./sihirli-klavye.js') },
    { id: 'golf-arabasi', ad: 'Golf Arabası', yukle: () => import('./golf-arabasi.js') },
  ] },
  { ad: 'Gumball', modeller: [
    { id: 'daisy', ad: 'Eşek Daisy', yukle: () => import('./daisy.js') },
    { id: 'darwin-akvaryumu', ad: 'Darwin’in Akvaryumu', yukle: () => import('./darwin-akvaryumu.js') },
  ] },
  { ad: 'Marvel', modeller: [
    { id: 'thor-cekici', ad: 'Thor’un Çekici', yukle: () => import('./thor-cekici.js') },
    { id: 'kalkan', ad: 'Kalkan', yukle: () => import('./kalkan.js') },
    { id: 'ark-reaktoru', ad: 'Ark Reaktörü', yukle: () => import('./ark-reaktoru.js') },
  ] },
  { ad: 'Yıldız Savaşları', modeller: [
    { id: 'isin-kilici', ad: 'Işın Kılıcı', yukle: () => import('./isin-kilici.js') },
  ] },
  { ad: 'Harry Potter', modeller: [
    { id: 'altin-snitch', ad: 'Altın Snitch', yukle: () => import('./altin-snitch.js') },
  ] },
];
