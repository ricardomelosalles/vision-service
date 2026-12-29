// Vision Service – service worker do protótipo
// Guarda o app no aparelho para abrir rápido e funcionar sem internet.
const VERSAO = 'vs-v43';
const ARQUIVOS = ['./', 'index.html', 'portal.html', 'celular.js', 'manifest.webmanifest', 'img/entrada.webp', 'img/logos.webp', 'img/mx_logo.webp', 'img/f5_logo.webp', 'img/hero.webp', 'img/m_dash.webp', 'img/login_arte_alta.webp', 'img/login_painel.webp', 'img/sv_cftv.webp', 'img/sv_alarmes.webp', 'img/sv_manutencao.webp', 'img/sv_redes.webp', 'img/login_topo.webp', 'img/login_pe.webp', 'img/svc_cftv.webp', 'img/svc_alarmes.webp', 'img/svc_manutencao.webp', 'img/svc_redes.webp', 'fonts/montserrat-latin-800-italic.woff2', 'fonts/montserrat-latin-900-italic.woff2', 'icons/icon-192-v3.png', 'icons/icon-512-v3.png', 'icons/maskable-512-v3.png', 'icons/apple-touch-icon-v3.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Páginas: tenta a internet primeiro (pega a versão nova) e usa a cópia guardada se estiver sem sinal.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => { const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then(h => h || caches.match(url.pathname.endsWith('portal.html') ? 'portal.html' : 'index.html'))));
    return;
  }
  // Demais arquivos (inclusive as fontes do Google): usa a cópia guardada e atualiza em segundo plano.
  e.respondWith(caches.match(req).then(hit => {
    const rede = fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); }
      return r;
    }).catch(() => hit);
    return hit || rede;
  }));
});
