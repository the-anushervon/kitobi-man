// Keeps the app and every opened book on the phone, so it opens without internet.
// FILES and the version are filled in by scripts/build-web.js.
const V = '205ea127ec';
const FILES = ["_expo/static/js/web/%2Bnot-found-15b6050993ed9df3225f819c70d79792.js","_expo/static/js/web/%5Bid%5D-0f7b0d05b116a70e4e3cea6299806e8e.js","_expo/static/js/web/%5Bid%5D-4f8c6b439b3031ee983a0371f3d31ee3.js","_expo/static/js/web/%5Bid%5D-99dbb3e540a16576a6d8e9209d639ad1.js","_expo/static/js/web/__common-a9c1bf48c151d6c2c5ff0c2638f080cd.js","_expo/static/js/web/__expo-metro-runtime-d9e4d155411363708763b31826ed9e0f.js","_expo/static/js/web/_layout-2d4087ab1c6339241632cb5608551717.js","_expo/static/js/web/_layout-6d912db216d401b349db6967100d4279.js","_expo/static/js/web/auth-5c9f3f0cda346de99888a2f2b04c6311.js","_expo/static/js/web/catalog-b0e11c00f1fe22f6ea69340ce29e0bb8.js","_expo/static/js/web/entry-5496e11939510801f6176bd4aa58a6c7.js","_expo/static/js/web/index-8553cc98f05a4e242a99feba99193138.js","_expo/static/js/web/premium-06d0fe367743551384f70a49544ced43.js","_expo/static/js/web/profile-9003f03124eca98507ccb17f1b548cab.js","_expo/static/js/web/quotes-721016a2e9a540410761290f257f08c5.js","_expo/static/js/web/shelf-b26e87d61074ca9fb8e6f60a7ed60414.js","assets/node_modules/%40expo-google-fonts/golos-text/400Regular/GolosText_400Regular.cda9e1cd8faff7c14ef7271fde1ae30d.ttf","assets/node_modules/%40expo-google-fonts/golos-text/500Medium/GolosText_500Medium.b04f2d4e3d9b97c221e514b6b0d8ad9f.ttf","assets/node_modules/%40expo-google-fonts/golos-text/600SemiBold/GolosText_600SemiBold.93514da91b8478b2e0efc42231f36fa2.ttf","assets/node_modules/%40expo-google-fonts/golos-text/700Bold/GolosText_700Bold.3f44d20863aaab04ad49c3517f35259a.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular/Lora_400Regular.7637dfac7457920e0367967d608ee3a8.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular_Italic/Lora_400Regular_Italic.23b1466fb9df366dc42831381cdce668.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.9a334f12e5bb77aa5827ed4029b3cafa.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold_Italic/Lora_600SemiBold_Italic.8da77b7281b11294c2aa17ef07daa78d.ttf"];
const SHELL = 'kitobiman-app-' + V;
const BOOKS = 'kitobiman-books-1';
const HOME = new URL('./', self.location).pathname;

self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELL).then((c) => c.addAll([HOME, ...FILES.map((f) => HOME + f)]))));

/* a new version waits until the old one is closed: an open page still needs its own files */
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((all) => Promise.all(all.filter((k) => k.startsWith('kitobiman-app-') && k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);

/* from the phone first; what is not there yet is fetched and kept */
const keep = async (name, req) => {
  const c = await caches.open(name);
  const old = await c.match(req, { ignoreVary: true });
  if (old) return old;
  const r = await fetch(req);
  if (r.ok) c.put(req, r.clone()).catch(() => {});
  return r;
};

self.addEventListener('fetch', (e) => {
  const { request: q } = e;
  if (q.method !== 'GET') return;
  const u = new URL(q.url);
  if (u.pathname.includes('/storage/v1/object/public/books/')) return e.respondWith(keep(BOOKS, q));
  if (u.origin !== self.location.origin || !u.pathname.startsWith(HOME)) return;
  /* every page of the app is the same page */
  if (q.mode === 'navigate') return e.respondWith(caches.open(SHELL).then(async (c) => (await c.match(HOME)) || fetch(q)));
  e.respondWith(keep(SHELL, q));
});
