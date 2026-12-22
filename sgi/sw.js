// Service worker do app M&P Gestão: guarda só a tela (index.html e ícones) para o app abrir
// rápido e mostrar um aviso quando estiver sem internet. Dados do sistema nunca ficam em cache.
const VERSAO = 'sgi-be4acc87da18';
const ARQUIVOS = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // API: sempre direto na rede
  // Rede primeiro (versão nova assim que publicada); cache só quando estiver sem internet.
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && ARQUIVOS.some((a) => url.pathname.endsWith(a === './' ? '/' : a))) {
      const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(e.request, copia));
    }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./'))));
});
