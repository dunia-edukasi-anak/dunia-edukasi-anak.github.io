// Service worker sederhana: game tetap bisa dibuka saat offline.
// Naikkan angka VERSI setiap kali kamu mengubah file game agar pemain mendapat versi terbaru.
const VERSI = "edukids-v1";
const INTI = ["./", "index.html", "manifest.webmanifest", "assets/latar.jpg", "icons/favicon.svg", "icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.url.endsWith(".mp3")) return; // musik diambil langsung dari jaringan (butuh dukungan range)
  e.respondWith(
    fetch(req)
      .then((res) => {
        const salinan = res.clone();
        caches.open(VERSI).then((c) => c.put(req, salinan));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
  );
});
