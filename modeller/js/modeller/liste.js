// Vitrindeki modeller. Yeni model eklemek için:
//   1. Bu klasöre yeni-model.js dosyasını koy (örnek: tek-yuzuk.js).
//   2. Aşağıya bir satır ekle. İkinci modelden sonra altta seçim çubuğu kendiliğinden çıkar.
//
// Model dosyası `kur(ortam)` fonksiyonunu dışa açar ve şunları döndürür:
//   nesne      THREE.Object3D, merkezi (0,0,0); parmakla dönen parça
//   yaricap    modeli saran kürenin yarıçapı (kadraj buna göre kurulur)
//   durus      [x, y, z] başlangıç açısı, radyan
//   zemin      CSS arka planı;  zemin2: eylem açıkken görünen arka plan
//   sahne      (isteğe bağlı) dönmeyen parçalar, ör. kıvılcımlar
//   eylem      (isteğe bağlı) { ac, kapat, not, degistir(acik) } ana düğme
//   guncelle   (isteğe bağlı) (sn, gecen) => hareket sürüyorsa true
export const MODELLER = [
  { id: 'tek-yuzuk', ad: 'Tek Yüzük', kaynak: 'Yüzüklerin Efendisi', yukle: () => import('./tek-yuzuk.js') },
];
