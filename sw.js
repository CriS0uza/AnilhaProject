// Offline sem ficar preso em versão antiga:
// - navegação/index: rede primeiro (versão nova aparece na abertura),
//   cache só como reserva offline;
// - demais arquivos do app: cache com atualização em segundo plano;
// - instalação busca os arquivos fora do cache HTTP (o GitHub Pages segura
//   index/sw por até 10 min, e isso atrasava a atualização no aparelho).
const C = 'anilha-v14';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C)
      .then(c => Promise.all(SHELL.map(u => fetch(u, { cache: 'reload' }).then(r => {
        if (r.ok) return c.put(u, r);
      }).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Nunca cachear chamadas externas (login do Google, API do Sheets):
  // sincronização precisa sempre da resposta atual da rede.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  const ehPagina = e.request.mode === 'navigate' ||
    /\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  if (ehPagina) {
    // Rede primeiro: versão publicada entra já nesta abertura.
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' }).then(r => {
        if (r.ok) {
          const copia = r.clone();
          caches.open(C).then(c => c.put('index.html', copia));
        }
        return r;
      }).catch(() => caches.match('index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
