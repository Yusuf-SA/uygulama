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
//   renkler    (isteğe bağlı) { ad, liste: [{ ad, renk }], secili, sec(i), acmasin } renk seçici; sec zemin2'yi değiştirebilir, acmasin: renk seçmek eylemi başlatmaz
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
  { ad: 'Harry Potter', modeller: [
    { id: 'altin-snitch', ad: 'Altın Snitch', yukle: () => import('./altin-snitch.js') },
    { id: 'asa', ad: 'Harry’nin Asası', yukle: () => import('./asa.js') },
    { id: 'zaman-dondurucu', ad: 'Zaman Döndürücü', yukle: () => import('./zaman-dondurucu.js') },
  ] },
  { ad: 'Yıldız Savaşları', modeller: [
    { id: 'isin-kilici', ad: 'Işın Kılıcı', yukle: () => import('./isin-kilici.js') },
    { id: 'x-wing', ad: 'X-Wing', yukle: () => import('./x-wing.js') },
    { id: 'vader-kaski', ad: 'Vader’ın Kaskı', yukle: () => import('./vader-kaski.js') },
    { id: 'millennium-falcon', ad: 'Millennium Falcon', yukle: () => import('./millennium-falcon.js') },
  ] },
  { ad: 'Marvel', modeller: [
    { id: 'thor-cekici', ad: 'Thor’un Çekici', yukle: () => import('./thor-cekici.js') },
    { id: 'kalkan', ad: 'Kalkan', yukle: () => import('./kalkan.js') },
    { id: 'ark-reaktoru', ad: 'Ark Reaktörü', yukle: () => import('./ark-reaktoru.js') },
    { id: 'sonsuzluk-eldiveni', ad: 'Sonsuzluk Eldiveni', yukle: () => import('./sonsuzluk-eldiveni.js') },
    { id: 'orumcek-maskesi', ad: 'Örümcek Adam Maskesi', yukle: () => import('./orumcek-maskesi.js') },
    { id: 'demir-adam-kaski', ad: 'Demir Adam Kaskı', yukle: () => import('./demir-adam-kaski.js') },
  ] },
  { ad: 'Batman', modeller: [
    { id: 'batarang', ad: 'Batarang', yukle: () => import('./batarang.js') },
    { id: 'yarasa-isigi', ad: 'Yarasa Işığı', yukle: () => import('./yarasa-isigi.js') },
  ] },
  { ad: 'Geleceğe Dönüş', modeller: [
    { id: 'delorean', ad: 'DeLorean', yukle: () => import('./delorean.js') },
    { id: 'ucan-kaykay', ad: 'Uçan Kaykay', yukle: () => import('./ucan-kaykay.js') },
  ] },
  { ad: 'Hayalet Avcıları', modeller: [
    { id: 'hayalet-tuzagi', ad: 'Hayalet Tuzağı', yukle: () => import('./hayalet-tuzagi.js') },
  ] },
  { ad: 'Transformers', modeller: [
    { id: 'optimus-prime', ad: 'Optimus Prime', yukle: () => import('./optimus-prime.js') },
  ] },
  { ad: 'Top Gun', modeller: [
    { id: 'f-14', ad: 'F-14 Tomcat', yukle: () => import('./f-14.js') },
    { id: 'pilot-kaski', ad: 'Pilot Kaskı', yukle: () => import('./pilot-kaski.js') },
  ] },
  { ad: 'Project Hail Mary', modeller: [
    { id: 'rocky', ad: 'Rocky', yukle: () => import('./rocky.js') },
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
  { ad: 'Adventure Time', modeller: [
    { id: 'finn-kilici', ad: 'Finn’in Kılıcı', yukle: () => import('./finn-kilici.js') },
    { id: 'buz-taci', ad: 'Buz Kral’ın Tacı', yukle: () => import('./buz-taci.js') },
  ] },
  { ad: 'Ben 10', modeller: [
    { id: 'omnitrix', ad: 'Omnitrix', yukle: () => import('./omnitrix.js') },
    { id: 'plumber-rozeti', ad: 'Tesisatçı Rozeti', yukle: () => import('./plumber-rozeti.js') },
  ] },
  { ad: 'Phineas ve Ferb', modeller: [
    { id: 'perry-sapkasi', ad: 'Perry’nin Şapkası', yukle: () => import('./perry-sapkasi.js') },
    { id: 'inator', ad: 'Küçült-inatör', yukle: () => import('./inator.js') },
  ] },
  { ad: 'SüngerBob', modeller: [
    { id: 'yengec-burger', ad: 'Yengeç Burger', yukle: () => import('./yengec-burger.js') },
    { id: 'ananas-ev', ad: 'Ananas Ev', yukle: () => import('./ananas-ev.js') },
  ] },
  { ad: 'Rick ve Morty', modeller: [
    { id: 'portal-silahi', ad: 'Portal Silahı', yukle: () => import('./portal-silahi.js') },
    { id: 'plumbus', ad: 'Plumbus', yukle: () => import('./plumbus.js') },
  ] },
  { ad: 'Pokémon', modeller: [
    { id: 'poke-topu', ad: 'Poké Topu', yukle: () => import('./poke-topu.js') },
  ] },
  { ad: 'Dragon Ball', modeller: [
    { id: 'ejder-toplari', ad: 'Ejder Topları', yukle: () => import('./ejder-toplari.js') },
  ] },
  { ad: 'Naruto', modeller: [
    { id: 'rasengan', ad: 'Kunai ve Rasengan', yukle: () => import('./rasengan.js') },
  ] },
  { ad: 'One Piece', modeller: [
    { id: 'hasir-sapka', ad: 'Hasır Şapka', yukle: () => import('./hasir-sapka.js') },
  ] },
  { ad: 'Minecraft', modeller: [
    { id: 'elmas-kazma', ad: 'Elmas Kazma', yukle: () => import('./elmas-kazma.js') },
    { id: 'creeper', ad: 'Creeper', yukle: () => import('./creeper.js') },
  ] },
  { ad: 'Zelda', modeller: [
    { id: 'master-sword', ad: 'Master Sword', yukle: () => import('./master-sword.js') },
    { id: 'hylia-kalkani', ad: 'Hylia Kalkanı', yukle: () => import('./hylia-kalkani.js') },
  ] },
  { ad: 'Super Mario', modeller: [
    { id: 'soru-blogu', ad: 'Soru Bloğu', yukle: () => import('./soru-blogu.js') },
  ] },
  { ad: 'Portal', modeller: [
    { id: 'gecit-silahi', ad: 'Geçit Silahı', yukle: () => import('./gecit-silahi.js') },
  ] },
  { ad: 'Among Us', modeller: [
    { id: 'murettebat', ad: 'Mürettebat', yukle: () => import('./murettebat.js') },
  ] },
];
