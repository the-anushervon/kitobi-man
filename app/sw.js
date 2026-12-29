// Keeps the app and every opened book on the phone, so it opens without internet.
// FILES and the version are filled in by scripts/build-web.js.
const V = '272c0b246f';
const FILES = ["_expo/static/js/web/%2Bnot-found-421b671d11cf2e2588d5d540d6d6ee49.js","_expo/static/js/web/%5Bid%5D-167e0823e87283ea4306f91bc848fbe1.js","_expo/static/js/web/%5Bid%5D-32a88c8d60e94c1b96c00d38b663fc23.js","_expo/static/js/web/%5Bid%5D-f06f7388c410cbdd7d5be96d2022bd41.js","_expo/static/js/web/__common-5671c8c561d3d28da683f7fcbf9fdd77.js","_expo/static/js/web/__expo-metro-runtime-d9e4d155411363708763b31826ed9e0f.js","_expo/static/js/web/_layout-bf709326310f02df61b65bfe14efa28c.js","_expo/static/js/web/_layout-c257b099e84b1c1a9d99824753b8b791.js","_expo/static/js/web/auth-2c2cf1cab37a616a3fc816b9ead8331a.js","_expo/static/js/web/catalog-08b0ea185a5ed58b3e086f05b9846148.js","_expo/static/js/web/entry-9e2b6b52f7e25fc9ff4ea7e570c7e8b8.js","_expo/static/js/web/index-615eef21010cdad6e42431115e8c6f36.js","_expo/static/js/web/orders-7f2e226c96ed782e0ddd578666bf5adf.js","_expo/static/js/web/pay-5b2e85a1b547ce74f14aeebdb43db7d3.js","_expo/static/js/web/premium-c25b2746b5cd6c9b3b5e68914fa83740.js","_expo/static/js/web/profile-2725310180bfd7deac2126311f9b7bb0.js","_expo/static/js/web/quotes-cc85e6a1cc53938c235b5e8ed5b73352.js","_expo/static/js/web/shelf-cb27f07eb892edef84da27ae51a0a5ab.js","assets/node_modules/%40expo-google-fonts/golos-text/400Regular/GolosText_400Regular.cda9e1cd8faff7c14ef7271fde1ae30d.ttf","assets/node_modules/%40expo-google-fonts/golos-text/500Medium/GolosText_500Medium.b04f2d4e3d9b97c221e514b6b0d8ad9f.ttf","assets/node_modules/%40expo-google-fonts/golos-text/600SemiBold/GolosText_600SemiBold.93514da91b8478b2e0efc42231f36fa2.ttf","assets/node_modules/%40expo-google-fonts/golos-text/700Bold/GolosText_700Bold.3f44d20863aaab04ad49c3517f35259a.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular/Lora_400Regular.7637dfac7457920e0367967d608ee3a8.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular_Italic/Lora_400Regular_Italic.23b1466fb9df366dc42831381cdce668.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.9a334f12e5bb77aa5827ed4029b3cafa.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold_Italic/Lora_600SemiBold_Italic.8da77b7281b11294c2aa17ef07daa78d.ttf"];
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
