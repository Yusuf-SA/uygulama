// Çevrimdışı çalışma: ilk açılışta bütün dosyalar telefona iner, sonra oradan okunur.
// Dosyalar değişince sürüm adı da değişir; yeni sürüm arkada iner ve uygulama bir sonraki açılışta onu kullanır.
const SURUM = 'SURUM', DOSYALAR = [/* DOSYALAR */];
self.addEventListener('install', e => e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(l => Promise.all(l.filter(a => a.startsWith('vitrin-') && a !== SURUM).map(a => caches.delete(a)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(SURUM).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
