/* credo* Service Worker — App Notifications & PWA Readiness (no aggressive caching) */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Ready for future server-side Web Push (VAPID) notifications
self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? String(event.data.text()) : "" };
  }
  const title = payload.title || "credo*";
  const body = payload.body || "Yuk tulis 1 kalimat progresmu hari ini di Diary.";
  const targetUrl = payload.url || "./?tab=diary";
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "./static/media/icon-192.png",
      badge: "./static/media/icon-192.png",
      tag: payload.tag || "credo-streak-reminder",
      renotify: true,
      data: { url: targetUrl },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./?tab=diary";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.focus();
          client.postMessage({ type: "CREDO_NAV", url: targetUrl });
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
