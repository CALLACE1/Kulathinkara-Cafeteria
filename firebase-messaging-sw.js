importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCNyR5xsjy6A8X3-pqmwT1zOQZwzEvfulY",
  authDomain: "kulathinkara-cafeteria.firebaseapp.com",
  projectId: "kulathinkara-cafeteria",
  storageBucket: "kulathinkara-cafeteria.firebasestorage.app",
  messagingSenderId: "537978489674",
  appId: "1:537978489674:web:c319e3bca827817ecc8fb3"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "New Order — Kulathinkara Cafeteria";
  const body = payload?.notification?.body || "Tap to view Live Orders.";
  const data = payload?.data || {};

  self.registration.showNotification(title, {
    body,
    tag: data.docId || "kc-new-order",
    renotify: true,
    data
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetUrl =
    event.action === "open_map" && data.mapsUrl ? data.mapsUrl : data.url || "./?view=admin";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
