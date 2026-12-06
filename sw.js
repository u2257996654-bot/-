// Минимальный service worker: нужен, чтобы браузер разрешил установку значка на рабочий стол.
// Ничего не кэширует из данных пользователя: запросы идут напрямую в сеть.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
