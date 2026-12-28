// Bumped after adding the fixed launch base price below product prices.
const CACHE_NAME = 'pagenorma-v86';
const  ASSETS_TO_CACHE = [
  './',
  './index.html',
  './src/styles/style.css',
  './manifest.json',
  './public/icons/icon-192.png',
  './public/icons/icon-512.png',
  './public/icons/apple-splash.png',
  './src/app.js',
 './src/core/db.js',
 './src/core/router.js',
 './src/core/analytics.js',
 './src/core/state.js',
 './src/core/statusText.js',
 './src/core/theme.js',
 './src/core/workMode.js',
 './src/features/settings/settings.ui.js',
 './src/features/work-mode/workMode.ui.js',
 './src/features/work-mode/workModeWizard.js',
 './src/features/interlinear/interlinear.ui.js',
 './src/features/interlinear/interlinear.js',
 './src/features/interlinear/analysisJobs.js',
 './src/features/analytics/analysisWorkspace.js',
 './src/features/notes/notes.js',
 './src/features/notes/notes.ui.js',
 './src/features/notes/notesModel.js',
 './src/features/notes/linkPreview.js',
 './src/features/notes/linkPreviewModel.js',
 './src/features/export/analysisExport.js',
 './src/features/export/analysisExport.ui.js',
 './src/features/export/docxExport.js',
 './src/features/projects/projects.ui.js',
 './src/features/projects/projects.js',
 './src/features/projects/projectProgress.js',
 './src/features/projects/projectTimeline.js',
 './src/features/projects/share.js',
 './src/features/projects/share.api.js',
 './src/features/projects/share.ui.js',
 './src/features/pdf-parser/pdf.parser.js',
 './src/features/subscription/subscription.js',
 './src/features/subscription/analysisQuota.js',
 './src/features/thesaurus/thesaurus.js',
 './src/features/thesaurus/thesaurus.ui.js',
 './src/features/epub-parser/epub.parser.js',
 './src/features/google-drive/drive.auth.js',
 './src/features/google-drive/drive.api.js',
 './src/features/google-drive/drive.picker.js',
 './src/features/document-parser/document.parser.js',
 './src/features/glossary/glossary.ui.js',
 './src/features/glossary/glossary.js',
 './src/features/onboarding/onboarding.js',
 './src/features/analytics/analytics.ui.js',
 './src/utils/llmJson.js',
 './src/utils/llmUsageReport.js',
 './src/utils/logger.js',
 './src/utils/languageDetector.js',
 './src/utils/interlinearSearch.js',
 './src/utils/textAligner.js',
 './src/utils/currency.js',
 './src/utils/textMetrics.js',
 './src/components/modal.js',
 './src/components/toast.js',
 './src/services/concordanceService.js',
'./src/services/llmProvider.js',
'./src/services/llm/core.js',
'./src/services/llm/openaiCompatible.js'


];

// Instalacija Service Workera i spremanje datoteka u cache.
// Novi SW ostaje u "waiting" stanju dok mu klijent ne pošalje SKIP_WAITING.
// To omogućuje korisniku da odabere trenutak osvježavanja i izbjegne miješanje
// stare i nove verzije aplikacije u već otvorenim karticama.
self.addEventListener('install', (event) => {
  event.waitUntil(
    // KLJUČNO: koristiti ISTI CACHE_NAME koji se provjerava i briše u 'activate',
    // inače se nova verzija sprema u drugi cache, a 'activate' briše sve OSIM
    // trenutnog CACHE_NAME (pa je efektivno brisao upravo ono što je 'install' napunio).
    caches.open(CACHE_NAME).then(async (cache) => {
      // Umjesto cache.addAll(ASSETS_TO_CACHE):
      await Promise.allSettled(
        ASSETS_TO_CACHE.map(async (url) => {
          try {
            // 'reload' osigurava da i sam install dohvati svježe datoteke s mreže,
            // a ne stariju verziju koju je eventualno već keširao browser HTTP cache.
            const response = await fetch(url, { cache: 'reload' });
            if (response.ok) {
              await cache.put(url, response);
            } else {
              console.warn(`[ServiceWorker] Datoteka nije pronađena (404): ${url}`);
            }
          } catch (err) {
            console.warn(`[ServiceWorker] Greška pri dohvaćanju: ${url}`, err);
          }
        })
      );
    })
  );
});

// Aktivacija, čišćenje starih verzija cachea i PREUZIMANJE KONTROLE nad otvorenim karticama
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      ))
      // Bez ovoga nova SW verzija ostaje "activated" ali ne kontrolira već otvorene
      // kartice/instalirani PWA sve dok se ručno ne zatvore - pa korisnik i dalje
      // vidi stari JS iako je nova verzija tehnički aktivna.
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Dohvaćanje resursa: Prvo traži u Cacheu, ako nema - ide na Mrežu.
// Za HTML navigacije (npr. učitavanje/refresh same app) koristimo network-first
// s cache fallbackom, kako bi korisnik čim prije dobio najnoviju ljusku aplikacije
// (a ne zauvijek staru index.html iz cachea dok ga SW jednom ne osvježi).
self.addEventListener('fetch', (e) => {
  // Nikada ne diraj zahtjeve prema drugim originima (npr. apis.google.com,
  // accounts.google.com, docs.google.com). Google Identity Services i Google
  // Picker preko tih zahtjeva postavljaju sesiju i komuniciraju preko
  // postMessagea; presretanje/keširanje ih može slomiti.
  let requestUrl;
  try {
    requestUrl = new URL(e.request.url);
  } catch {
    return;
  }
  if (requestUrl.origin !== self.location.origin) return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          return response;
        })
        .catch(() => caches.match(e.request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

    // Application code and content must be refreshed from the network so
    // deployed behavior or visual fixes cannot remain hidden behind an older
    // service-worker cache.
    if (/\.(?:css|js|json)$/.test(requestUrl.pathname)) {
    e.respondWith(
      fetch(e.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          return response;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});

let trenutniProjektId = null; // ID projekta kojem dodajemo unos
