// Keeps the app and every opened book on the phone, so it opens without internet.
// FILES and the version are filled in by scripts/build-web.js.
const V = 'e9435c7ed6';
const FILES = ["_expo/static/js/web/%2Bnot-found-8990fd2405ddfcdc3f70c3892c17107c.js","_expo/static/js/web/%5Bid%5D-37c0a3366333252ad9911a685ccbfe0a.js","_expo/static/js/web/%5Bid%5D-cbe235a409a81ac0678f6b482172c48b.js","_expo/static/js/web/%5Bid%5D-ddbbebb1528ff0cc1409b5e2deee52b1.js","_expo/static/js/web/__common-f7ab0ae7e5891f76c8a5acac25e007b3.js","_expo/static/js/web/__expo-metro-runtime-d9e4d155411363708763b31826ed9e0f.js","_expo/static/js/web/_layout-54c5c33ad800ad980c8b1db475873ff9.js","_expo/static/js/web/_layout-d64650390d7c5f5027479b203c2e554b.js","_expo/static/js/web/auth-0a43ba2dc6da3039ba4bad522ca7e86f.js","_expo/static/js/web/catalog-f5528d85a5e123df884b2c07c00cafd7.js","_expo/static/js/web/entry-2aca74ce75a35843f392dd22d121442e.js","_expo/static/js/web/feed-8248d0152acbfb4764d12563bfc2ff25.js","_expo/static/js/web/index-59a654536d55c28feb92400b44fc0ff4.js","_expo/static/js/web/orders-32f175d7fafe70686744ccf52b195d50.js","_expo/static/js/web/passages-81a3553bb7b7330aea17a997df10e704.js","_expo/static/js/web/pay-f760d3bc2930a871a3a9a42a3d1d53fb.js","_expo/static/js/web/premium-8aecdcd0ad8fb6544b1e69a43f23c9f2.js","_expo/static/js/web/profile-34f38df263bc800368d00971b2ec8f18.js","_expo/static/js/web/quotes-47db5d1389ecfcc274c12407ffa31eaf.js","_expo/static/js/web/shelf-bbfc3d8399bfb7bbb335d1b9527f89d3.js","assets/node_modules/%40expo-google-fonts/golos-text/400Regular/GolosText_400Regular.cda9e1cd8faff7c14ef7271fde1ae30d.ttf","assets/node_modules/%40expo-google-fonts/golos-text/500Medium/GolosText_500Medium.b04f2d4e3d9b97c221e514b6b0d8ad9f.ttf","assets/node_modules/%40expo-google-fonts/golos-text/600SemiBold/GolosText_600SemiBold.93514da91b8478b2e0efc42231f36fa2.ttf","assets/node_modules/%40expo-google-fonts/golos-text/700Bold/GolosText_700Bold.3f44d20863aaab04ad49c3517f35259a.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular/Lora_400Regular.7637dfac7457920e0367967d608ee3a8.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular_Italic/Lora_400Regular_Italic.23b1466fb9df366dc42831381cdce668.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.9a334f12e5bb77aa5827ed4029b3cafa.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold_Italic/Lora_600SemiBold_Italic.8da77b7281b11294c2aa17ef07daa78d.ttf"];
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
  /* the open texts, and the whole Premium books of a reader who has them */
  if (/\/storage\/v1\/object\/(public\/books|authenticated\/premium)\//.test(u.pathname)) return e.respondWith(keep(BOOKS, q));
  if (u.origin !== self.location.origin || !u.pathname.startsWith(HOME)) return;
  /* every page of the app is the same page */
  if (q.mode === 'navigate') return e.respondWith(caches.open(SHELL).then(async (c) => (await c.match(HOME)) || fetch(q)));
  e.respondWith(keep(SHELL, q));
});
