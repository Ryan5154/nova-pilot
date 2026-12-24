// Nova Pilot : service worker (version 2)
// À mettre dans le MÊME dossier que index.html. Il ne garde RIEN en mémoire : l'application se met à jour dès qu'un nouveau fichier est publié.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification("Nova Pilot — " + (d.titre || "Nouvelle alerte"), { body: d.message || "", icon: "icon-192.png", badge: "icon-192.png", tag: "nova-push" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : self.clients.openWindow("./")));
});

// Nécessaire pour que le téléphone propose d'installer l'application.
// Chaque page est redemandée au serveur (revalidation) : plus d'ancienne version qui reste affichée.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).catch(() => fetch(e.request)));
});
