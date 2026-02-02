// Placeholder Firebase Messaging service worker
// If using FCM, include the firebase SDK and initialize it with your project's config
// Example:
// importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
// importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');
// firebase.initializeApp({ ... });
// const messaging = firebase.messaging();

self.addEventListener('push', function(event) {
    const data = event.data ? event.data.json() : { title: 'Smart Planner', body: 'You have a new message' };
    event.waitUntil(self.registration.showNotification(data.title, {
        body: data.body,
        icon: 'assets/logo-yst.svg'
    }));
});
