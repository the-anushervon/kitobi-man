// Keeps the app and every opened book on the phone, so it opens without internet.
// FILES and the version are filled in by scripts/build-web.js.
const V = '97fdfc9451';
const FILES = ["_expo/static/js/web/%2Bnot-found-421b671d11cf2e2588d5d540d6d6ee49.js","_expo/static/js/web/%5Bid%5D-3e3e97d17362939295537b94e59af808.js","_expo/static/js/web/%5Bid%5D-5d747ef72372fb2e614e459e14ffef3b.js","_expo/static/js/web/%5Bid%5D-be0cd426f8ae6742ee30ac8ea9b62c9f.js","_expo/static/js/web/__common-a449ad20c4ee91535d2b01af993a1d1c.js","_expo/static/js/web/__expo-metro-runtime-d9e4d155411363708763b31826ed9e0f.js","_expo/static/js/web/_layout-8756c7b46bcf9180525e7f89aa42fa52.js","_expo/static/js/web/_layout-bf709326310f02df61b65bfe14efa28c.js","_expo/static/js/web/auth-2c2cf1cab37a616a3fc816b9ead8331a.js","_expo/static/js/web/catalog-5ac22f7c7d54b16d1d2d1e85c4f4f011.js","_expo/static/js/web/entry-22e5fcfb8b1db574187af1f6e260ad9b.js","_expo/static/js/web/index-7b7e97f34fb08b03853743d1dbbcd4bd.js","_expo/static/js/web/orders-29442b747ccbda8dae07a54eb1443ab8.js","_expo/static/js/web/pay-5623857ab294e20e254ffb02655585a3.js","_expo/static/js/web/premium-36f86fc35deae7974c28dbb8c7293cfa.js","_expo/static/js/web/profile-26f22fb2fdf85cde304d1f94a2aacefa.js","_expo/static/js/web/quotes-ce82375781cb9710d2bbffef58e48066.js","_expo/static/js/web/shelf-d852922a05370c59a182afa86e391e06.js","assets/node_modules/%40expo-google-fonts/golos-text/400Regular/GolosText_400Regular.cda9e1cd8faff7c14ef7271fde1ae30d.ttf","assets/node_modules/%40expo-google-fonts/golos-text/500Medium/GolosText_500Medium.b04f2d4e3d9b97c221e514b6b0d8ad9f.ttf","assets/node_modules/%40expo-google-fonts/golos-text/600SemiBold/GolosText_600SemiBold.93514da91b8478b2e0efc42231f36fa2.ttf","assets/node_modules/%40expo-google-fonts/golos-text/700Bold/GolosText_700Bold.3f44d20863aaab04ad49c3517f35259a.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular/Lora_400Regular.7637dfac7457920e0367967d608ee3a8.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular_Italic/Lora_400Regular_Italic.23b1466fb9df366dc42831381cdce668.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.9a334f12e5bb77aa5827ed4029b3cafa.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold_Italic/Lora_600SemiBold_Italic.8da77b7281b11294c2aa17ef07daa78d.ttf"];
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
