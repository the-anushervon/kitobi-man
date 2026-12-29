// Keeps the app and every opened book on the phone, so it opens without internet.
// FILES and the version are filled in by scripts/build-web.js.
const V = '20396099f1';
const FILES = ["_expo/static/js/web/%2Bnot-found-8990fd2405ddfcdc3f70c3892c17107c.js","_expo/static/js/web/%5Bid%5D-1212c85ed5aeab8992d625efb93e9ee1.js","_expo/static/js/web/%5Bid%5D-8fb582bc788254e5a341de8267a57384.js","_expo/static/js/web/%5Bid%5D-946936c4df28a9e103d5e240fae2e64d.js","_expo/static/js/web/__common-22dcd9225b157f91bc39cb329f2db5dc.js","_expo/static/js/web/__expo-metro-runtime-d9e4d155411363708763b31826ed9e0f.js","_expo/static/js/web/_layout-54c5c33ad800ad980c8b1db475873ff9.js","_expo/static/js/web/_layout-dd067443d3ed12937d878f02a8e02fd1.js","_expo/static/js/web/auth-0a43ba2dc6da3039ba4bad522ca7e86f.js","_expo/static/js/web/catalog-f5528d85a5e123df884b2c07c00cafd7.js","_expo/static/js/web/entry-356d677c68cbc4c8a3696eb0a8b581e1.js","_expo/static/js/web/feed-d649db92e152b04c13bdc0ebb99faf4a.js","_expo/static/js/web/index-9fe0e8cb33f0dce955c6caaae8c39afb.js","_expo/static/js/web/orders-988004b89a8724ab80a7386421943efb.js","_expo/static/js/web/passages-9bc60e58ddacee1dac877748e5d00933.js","_expo/static/js/web/pay-135b1f7ce2c99149d408a90431224119.js","_expo/static/js/web/premium-22100712af6a19d6a1940d9d1365a8c4.js","_expo/static/js/web/profile-5c75749fd990e2b033dbf9702c6fc68d.js","_expo/static/js/web/quotes-156f8124ab5e089a933927d3512e063a.js","_expo/static/js/web/shelf-cbc2ad5b385af6629da1d5dc00d4dff8.js","assets/node_modules/%40expo-google-fonts/golos-text/400Regular/GolosText_400Regular.cda9e1cd8faff7c14ef7271fde1ae30d.ttf","assets/node_modules/%40expo-google-fonts/golos-text/500Medium/GolosText_500Medium.b04f2d4e3d9b97c221e514b6b0d8ad9f.ttf","assets/node_modules/%40expo-google-fonts/golos-text/600SemiBold/GolosText_600SemiBold.93514da91b8478b2e0efc42231f36fa2.ttf","assets/node_modules/%40expo-google-fonts/golos-text/700Bold/GolosText_700Bold.3f44d20863aaab04ad49c3517f35259a.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular/Lora_400Regular.7637dfac7457920e0367967d608ee3a8.ttf","assets/node_modules/%40expo-google-fonts/lora/400Regular_Italic/Lora_400Regular_Italic.23b1466fb9df366dc42831381cdce668.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.9a334f12e5bb77aa5827ed4029b3cafa.ttf","assets/node_modules/%40expo-google-fonts/lora/600SemiBold_Italic/Lora_600SemiBold_Italic.8da77b7281b11294c2aa17ef07daa78d.ttf"];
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
