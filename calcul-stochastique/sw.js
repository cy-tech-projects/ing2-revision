/* Service worker de la matière Calcul stochastique : rend le site utilisable hors connexion (train, tunnels).
   Stratégie : réseau d’abord (pour avoir la dernière version), avec un délai de 3 s, puis le cache.
   À la première visite en ligne, tout ce qui sert à la matière est mis en cache.
   Ajouter ici tout nouveau fichier de la matière (data/chN.js…) et changer VERSION pour forcer le renouvellement. */
const VERSION = "calcsto-v2";
const KATEX_FONTS = ["AMS-Regular", "Caligraphic-Bold", "Caligraphic-Regular", "Fraktur-Bold", "Fraktur-Regular", "Main-Bold", "Main-BoldItalic", "Main-Italic", "Main-Regular", "Math-BoldItalic", "Math-Italic", "SansSerif-Bold", "SansSerif-Italic", "SansSerif-Regular", "Script-Regular", "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular", "Typewriter-Regular"];
const PRECACHE = [
  "./", "index.html", "demos-ito.html", "manifest.json", "icon.svg", "icon-180.png", "icon-192.png",
  "data/ch0.js", "data/ch1.js", "data/ch2.js", "data/ch3.js", "data/ch4.js", "data/ch5.js", "data/ch6.js", "data/ch7.js", "data/ch8.js", "data/exbook.js", "js/gen.js",
  "../gate.js", "../engine/app.js", "../engine/helpers.js", "../engine/style.css",
  "../engine/vendor/katex/katex.min.js", "../engine/vendor/katex/katex.min.css", "../engine/vendor/katex/auto-render.min.js",
  ...KATEX_FONTS.map(f => `../engine/vendor/katex/fonts/KaTeX_${f}.woff2`)
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("calcsto-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; });
    net.catch(() => {});
    const timeout = new Promise(resolve => setTimeout(resolve, 3000));
    try {
      const res = await Promise.race([net, timeout]);
      if (res) return res;
    } catch (err) { /* hors connexion : on passe au cache */ }
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    return net;   // pas en cache : on attend quand même le réseau
  })());
});
