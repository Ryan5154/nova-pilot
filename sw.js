// Nova Pilot : service worker (alertes dans la barre de notifications du téléphone)
// À mettre dans le MÊME dossier que nova-pilot-accueil.html (renommé index.html) sur ton hébergement.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification("Nova Pilot — " + (d.titre || "Nouvelle alerte"), { body: d.message || "", icon: "icon-192.png", badge: "icon-192.png", tag: "nova-push" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : self.clients.openWindow("./")));
});

// Nécessaire pour que le téléphone propose d'installer l'application
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(fetch(e.request)); });
