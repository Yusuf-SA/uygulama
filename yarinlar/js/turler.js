// Vitrindeki türler, romandaki zaman sırasıyla. Yeni tür: araclar/turler/ içinde yontusunu tarif et,
// `node araclar/yap.mjs <ad>` ile veri/ dosyasını üret, js/modeller/ içine davranışını yaz, buraya ekle.
// Davranış dosyası kur({ kamera, veri, ses, azHareket }) dışa açar; döndürdükleri:
//   nesne, yaricap, durus, zemin, zemin2, isik {renk,guc,arka,arkaGuc}, sahne (dönmeyen parçalar),
//   eylem { ac, kapat, not, degistir(acik) }, guncelle(sn, gecen, hareket), sesVer(acik)
export const TURLER = [
  { id: 'yildiz-insani', ad: 'Yıldız İnsanı', unvan: 'Star People', veri: 'yildiz-insani', bilgi: 'Mars ile Dünya’nın savaşından sonra tasarlanan ortak soy. Galaksiye onlar yayıldı.', yukle: () => import('./modeller/yildiz-insani.js') },
  { id: 'qu', ad: 'Qu', unvan: 'Galaksinin göçebeleri', veri: 'qu', bilgi: 'İnsanlığı yendiler, sonra kırk milyon yıl boyunca onu keyiflerine göre yeniden biçimlendirdiler.', yukle: () => import('./modeller/qu.js') },
  { id: 'koloni', ad: 'Koloniler', unvan: 'Colonials', veri: 'koloni', bilgi: 'Qu’ya en uzun direnenlerin cezası: bilinci yerinde, tarlalar dolusu et.', yukle: () => import('./modeller/koloni.js') },
  { id: 'titan', ad: 'Titan', unvan: 'Titans', veri: 'titan', bilgi: 'Bozkırların dev otçulu. Elleri ayağa, alt dudağı hortuma dönüştü.', yukle: () => import('./modeller/titan.js') },
  { id: 'mantelop', ad: 'Mantelop', unvan: 'Mantelopes', veri: 'mantelop', bilgi: 'Aklı insan aklı, bedeni otlak hayvanı. Elleri olmadığı için şarkıdan başka bir şey bırakamadı.', yukle: () => import('./modeller/mantelop.js') },
  { id: 'pterosapien', ad: 'Pterosapien', unvan: 'Pterosapiens', veri: 'pterosapien', bilgi: 'Uçan insanların akıllı torunları. Güçlü kalpleri uçurdu, ömürlerini kısalttı.', yukle: () => import('./modeller/pterosapien.js') },
  { id: 'gravital', ad: 'Gravital', unvan: 'Makineye geçenler', bilgi: 'Ölen dünyalarından kaçmak için makine oldular, sonra kardeş türleri yok ettiler.', yukle: () => import('./modeller/gravital.js') },
  { id: 'asteromorf', ad: 'Asteromorf', unvan: 'Asteromorphs', veri: 'asteromorf', bilgi: 'Boşlukta yaşayanların soyu. Ağırlıksızlıkta beyinleri büyüdükçe büyüdü.', yukle: () => import('./modeller/asteromorf.js') },
];
