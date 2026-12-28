/* global importScripts, firebase */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

const SW_FIREBASE_CONFIG = self.__NORTH_IBIE_FIREBASE_CONFIG__ || {
		apiKey: "AIzaSyAYfBp2I_YIyEZXYEAIrqmWry5XscXf5GY",
		authDomain: "north-ibie-corpus.firebaseapp.com",
		projectId: "north-ibie-corpus",
		storageBucket: "north-ibie-corpus.firebasestorage.app",
		messagingSenderId: "726366568813",
		appId: "1:726366568813:web:4ce7f2f67360065a2a5a64"
	};

if (SW_FIREBASE_CONFIG.apiKey && !SW_FIREBASE_CONFIG.apiKey.startsWith("REPLACE_")) {
  firebase.initializeApp(SW_FIREBASE_CONFIG);
  const messaging = firebase.messaging();

  messaging.onBackgroundMessage((payload) => {
    const title = payload.notification?.title || payload.data?.title || "North Ibie Corpus";
    const body = payload.notification?.body || payload.data?.body || "Time for your daily Etsako check-in.";
    const route = payload.data?.route || "./";

    self.registration.showNotification(title, {
      body,
      icon: "./icons/icon-192.png",
      badge: "./icons/icon-192.png",
      tag: payload.data?.type || "north-ibie-reminder",
      data: { url: route, ...(payload.data || {}) }
    });
  });
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "./";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
