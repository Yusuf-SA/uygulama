// Vitrindeki türler, romandaki zaman sırasıyla. Yeni tür: araclar/turler/ içinde yontusunu tarif et,
// `node araclar/yap.mjs <ad>` ile veri/ dosyasını üret, js/modeller/digerleri.js içine davranışını yaz, buraya ekle.
// Kendi dosyası olanlar kur({ kamera, veri, ses, azHareket }) dışa açar; döndürdükleri:
//   nesne, yaricap, durus, zemin, zemin2, isik {renk,guc,arka,arkaGuc}, sahne (dönmeyen parçalar),
//   eylem { ac, kapat, not, degistir(acik) }, guncelle(sn, gecen, hareket), sesVer(acik)
export const DEVIRLER = [
  { ad: 'Yıldızlara yayılanlar', turler: [
    { id: 'yildiz-insani', ad: 'Yıldız İnsanı', unvan: 'Star People', bilgi: 'Mars ile Dünya’nın savaşından sonra tasarlanan ortak soy. Galaksiye onlar yayıldı.', yukle: () => import('./modeller/yildiz-insani.js') },
    { id: 'qu', ad: 'Qu', unvan: 'Galaksinin göçebeleri', bilgi: 'İnsanlığı yendiler, sonra kırk milyon yıl boyunca onu keyiflerine göre yeniden biçimlendirdiler.', yukle: () => import('./modeller/qu.js') },
  ] },
  { ad: 'Qu’nun biçimlendirdikleri', turler: [
    { id: 'solucan', ad: 'Solucan', unvan: 'Worms', bilgi: 'Kavrulan bir dünyada toprağın altına çekildi. Kolları ve ayakları neredeyse silindi.', dig: 'solucan' },
    { id: 'titan', ad: 'Titan', unvan: 'Titans', bilgi: 'Bozkırların dev otçulu. Elleri ayağa, alt dudağı hortuma dönüştü.', yukle: () => import('./modeller/titan.js') },
    { id: 'mantelop', ad: 'Mantelop', unvan: 'Mantelopes', bilgi: 'Aklı insan aklı, bedeni otlak hayvanı. Elleri olmadığı için şarkıdan başka bir şey bırakamadı.', yukle: () => import('./modeller/mantelop.js') },
    { id: 'kertenkele-cobani', ad: 'Kertenkele Çobanı', unvan: 'Lizard Herders', bilgi: 'Bedeni insan kaldı, aklı alındı. Ömrünü sürüngen sürülerinin yanında geçirir.', dig: 'kertenkeleCobani' },
    { id: 'yuzucu', ad: 'Yüzücü', unvan: 'Swimmers', bilgi: 'Okyanus dünyalarına bırakıldı. Kolları yüzgeç, bacakları kuyruk oldu.', dig: 'yuzucu' },
    { id: 'avci', ad: 'Avcı', unvan: 'Predators and Prey', bilgi: 'Kendi soyundan gelen avların peşinde. Kancalı parmaklar, benekli post, koca bir ağız.', dig: 'avci' },
    { id: 'kemikkiran', ad: 'Kemikkıran', unvan: 'Bone Crushers', bilgi: 'Dişleri kaynaşıp gagaya dönüştü. Kemiği kırar, iliği içer.', dig: 'kemikkiran' },
    { id: 'koloni', ad: 'Koloniler', unvan: 'Colonials', bilgi: 'Qu’ya en uzun direnenlerin cezası: bilinci yerinde, duvar gibi örülmüş et.', yukle: () => import('./modeller/koloni.js') },
    { id: 'el-cirpan', ad: 'El Çırpan', unvan: 'Hand Flappers', bilgi: 'Uçanların yere dönen akrabası. Kanatları yalnızca ellerinde kaldı.', dig: 'elCirpan' },
    { id: 'kor-halk', ad: 'Kör Halk', unvan: 'Blind Folk', bilgi: 'Yeraltına sığınanların torunları. Gözleri silindi, kulakları büyüdü.', dig: 'korHalk' },
    { id: 'lopsider', ad: 'Yassı İnsan', unvan: 'Lopsiders', bilgi: 'Ezici çekimde yere yayıldı. İki gözü de yüzünün bir yanına kaydı.', dig: 'lopsider' },
    { id: 'strider', ad: 'Uzunbacak', unvan: 'Striders', bilgi: 'Çekimin zayıf olduğu bir uyduda ağaçlar gibi uzadı.', dig: 'strider' },
    { id: 'parazit', ad: 'Parazit', unvan: 'Parasites', bilgi: 'Konağının derisine yapışıp yaşar. Gözleri yok, ağzı dişli bir vantuz.', dig: 'parazit' },
    { id: 'parmak-balikcisi', ad: 'Parmak Balıkçısı', unvan: 'Finger Fishers', bilgi: 'Takımadaların avcısı. Birer parmağı olta boyunca uzayıp kancalandı.', dig: 'parmakBalikcisi' },
    { id: 'bocekyiyen', ad: 'Böcekyiyen', unvan: 'Insectophagi', bilgi: 'Yuva deşen uzun parmaklar, sivri bir burun, kıvrılan bir dil.', dig: 'bocekyiyen' },
    { id: 'uzayci', ad: 'Uzaycı', unvan: 'Spacers', bilgi: 'Qu’dan kaçabilen tek kol. Ağırlıksız sığınaklarda uzayıp inceldiler.', dig: 'uzayci' },
    { id: 'harabe-avcisi', ad: 'Harabe Avcısı', unvan: 'Ruin Haunters', bilgi: 'Atalarının yıkıntılarını söküp hızla ilerledi, sonra kibre kapıldı.', dig: 'harabeAvcisi' },
  ] },
  { ad: 'Yeniden akıllananlar', turler: [
    { id: 'yilan', ad: 'Yılan İnsan', unvan: 'Snake People', bilgi: 'Yeraltı solucanlarının torunu. Yüzeye çıkınca uygarlık kurdu.', dig: 'yilan' },
    { id: 'katil-halk', ad: 'Katil Halk', unvan: 'Killer Folk', bilgi: 'Yırtıcıların torunu. Hançer dişleri hâlâ yerinde.', dig: 'katilHalk' },
    { id: 'alet-yetistiren', ad: 'Alet Yetiştiren', unvan: 'Tool Breeders', bilgi: 'Yüzücülerin torunu. Aletlerini yapmaz, yetiştirir.', dig: 'aletYetistiren' },
    { id: 'saurosapien', ad: 'Saurosapien', unvan: 'Saurosapients', bilgi: 'İnsan soyundan değil. Sürüngen atalarından gelip boş kalan tahta oturdu.', dig: 'saurosapien' },
    { id: 'moduler', ad: 'Modüler Halk', unvan: 'Modular People', bilgi: 'Kolonilerin torunu. Ayrı canlılar birleşip tek beden olur.', dig: 'moduler' },
    { id: 'pterosapien', ad: 'Pterosapien', unvan: 'Pterosapiens', bilgi: 'Uçan insanların akıllı torunları. Güçlü kalpleri uçurdu, ömürlerini kısalttı.', yukle: () => import('./modeller/pterosapien.js') },
    { id: 'asimetrik', ad: 'Asimetrik', unvan: 'Asymmetric People', bilgi: 'Yassı İnsanların torunu. İki kolu, iki gözü bile birbirini tutmaz.', dig: 'asimetrik' },
    { id: 'simbiyot', ad: 'Simbiyot', unvan: 'Symbiotes', bilgi: 'Konağının başına kenetlenen küçük sürücü. Alttaki yüz onun değil.', dig: 'simbiyot' },
    { id: 'yelken', ad: 'Yelken Halkı', unvan: 'Sail People', bilgi: 'Parmak Balıkçılarının torunu. Uzayan parmakları yelken, bedeni tekne oldu.', dig: 'yelken' },
    { id: 'bocek-yuzlu', ad: 'Böcek Yüzlü', unvan: 'Bug Facers', bilgi: 'Böcekyiyenlerin torunu. Yüz levhaları çene gibi açılıp kapanır.', dig: 'bocekYuzlu' },
  ] },
  { ad: 'Galaksiye hükmedenler', turler: [
    { id: 'gravital', ad: 'Gravital', unvan: 'Makineye geçenler', veri: null, bilgi: 'Ölen dünyalarından kaçmak için makine oldular, sonra kardeş türleri yok ettiler.', yukle: () => import('./modeller/gravital.js') },
    { id: 'asteromorf', ad: 'Asteromorf', unvan: 'Asteromorphs', bilgi: 'Uzaycıların soyu. Ağırlıksızlıkta beyinleri büyüdükçe büyüdü.', yukle: () => import('./modeller/asteromorf.js') },
  ] },
];
export const TURLER = DEVIRLER.flatMap(d => d.turler);
for (const t of TURLER) {
  if (t.veri === undefined) t.veri = t.id;
  t.yukle ||= () => import('./modeller/digerleri.js').then(m => ({ kur: m[t.dig] }));
}
