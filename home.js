'use strict';
const SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9H6.5A1.5 1.5 0 0 0 5 10.500V19.500A1.500 1.500 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-1.500v-9A1.500 1.500 0 0 0 17.500 9H16M12 14.500V3M8.500 6.300 12 3l3.500 3.300"/></svg>';
/* iPhones and most Android phones have no Tajik menus, so the Tajik steps name the buttons in Russian */
const W = {
  tg: {
    h1: 'Саъдӣ, Мавлоно ва Айнӣ дар телефони шумо', sub: '215 китоб бо забонҳои тоҷикӣ, русӣ ва англисӣ. 110-тоаш ройгон.',
    droid: 'Боргирӣ барои Android', ios: 'Насб дар iPhone', qr: 'Камераи телефонро ба ин рамз нигаронед.', shelf: 'Китобҳо',
    b1: 'Аз ҳамон сатре, ки мондед', p1: 'Барнома дар ҷойе кушода мешавад, ки хонданро бас карда будед. Китоби як бор кушодашуда бе интернет ҳам хонда мешавад.',
    b2: 'Калимаро пахш карда нигоҳ доред', p2: 'Тарҷумааш дар ҳамон саҳифа мебарояд: тоҷикӣ, русӣ ё англисӣ.',
    b3: 'Сатри дӯстдоштаро нигоҳ доред', p3: 'Барои ҳар иқтибос яке аз дувоздаҳ заминаро интихоб кунед: моҳ, туман, рӯзнома ва ғайра.',
    how: 'Чӣ тавр насб кардан',
    a1: '<b>Боргирӣ барои Android</b>-ро дар болои саҳифа пахш кунед.', a2: 'Файли боргиришударо кушоед. Агар телефон барои насб аз браузер иҷозат пурсад, иҷозат диҳед.', a3: '<b>Установить</b>-ро пахш кунед.',
    an: 'Барнома дар Google Play нест, барои ҳамин Android метавонад ҳушдор диҳад. Онро танҳо аз ҳамин саҳифа боргирӣ кунед.',
    i1: 'Ин саҳифаро дар <b>Safari</b> кушоед.', i2: `${SHARE} <b>Поделиться</b>-ро пахш кунед. Агар он намоён набошад, аввал <b>•••</b>-ро пахш кунед.`, i3: '<b>На экран «Домой»</b>, баъд <b>Добавить</b>-ро пахш кунед.',
    in: 'Баъд Китоби Ман аз экрани асосӣ мисли барномаҳои дигар кушода мешавад.',
    open: 'Дар браузер хондан', priv: 'Махфият', terms: 'Шартҳо', mail: 'Тамос',
    home: 'Саҳифаи асосии барнома бо сатрҳои охирини хондашуда', word: 'Калимаи интихобшуда бо тарҷумааш', quote: 'Иқтибос дар заминаи шаби моҳтобӣ',
  },
  ru: {
    h1: 'Саади, Руми и Айни в вашем телефоне', sub: '215 книг на таджикском, русском и английском. 110 из них бесплатные.',
    droid: 'Скачать для Android', ios: 'Установить на iPhone', qr: 'Наведите на этот код камеру телефона.', shelf: 'Книги',
    b1: 'С той же строки', p1: 'Приложение открывается там, где вы остановились. Книгу, которую вы уже открывали, можно читать и без интернета.',
    b2: 'Удержите палец на слове', p2: 'Перевод появится на той же странице: на таджикском, русском или английском.',
    b3: 'Сохраните любимую строку', p3: 'Для каждой цитаты выберите один из двенадцати фонов: луна, туман, газета и другие.',
    how: 'Как установить',
    a1: 'Нажмите <b>Скачать для Android</b> вверху страницы.', a2: 'Откройте скачанный файл. Если телефон спросит разрешение на установку из браузера, разрешите.', a3: 'Нажмите <b>Установить</b>.',
    an: 'Приложения нет в Google Play, поэтому Android может показать предупреждение. Скачивайте его только с этой страницы.',
    i1: 'Откройте эту страницу в <b>Safari</b>.', i2: `Нажмите ${SHARE} <b>Поделиться</b>. Если кнопки не видно, сначала нажмите <b>•••</b>.`, i3: 'Выберите <b>На экран «Домой»</b>, затем <b>Добавить</b>.',
    in: 'После этого Китоби Ман открывается с экрана «Домой», как любое другое приложение.',
    open: 'Читать в браузере', priv: 'Конфиденциальность', terms: 'Условия', mail: 'Написать нам',
    home: 'Главный экран с последними прочитанными строками', word: 'Выбранное слово и его перевод', quote: 'Цитата на фоне лунной ночи',
  },
  en: {
    h1: 'Saadi, Rumi and Ayni on your phone', sub: '215 books in Tajik, Russian and English. 110 of them are free.',
    droid: 'Download for Android', ios: 'Install on iPhone', qr: 'Point your phone’s camera at this code.', shelf: 'Books',
    b1: 'Back to the very same line', p1: 'The app opens where you stopped reading. A book you have opened once can be read without internet too.',
    b2: 'Hold a word', p2: 'Its translation comes up on the same page, in Tajik, Russian or English.',
    b3: 'Keep the line you love', p3: 'Pick one of twelve backgrounds for each quote: the moon, fog, a newspaper and more.',
    how: 'How to install',
    a1: 'Press <b>Download for Android</b> at the top of this page.', a2: 'Open the downloaded file. If the phone asks to allow installing from your browser, allow it.', a3: 'Press <b>Install</b>.',
    an: 'The app is not on Google Play, so Android may show a warning. Download it only from this page.',
    i1: 'Open this page in <b>Safari</b>.', i2: `Press ${SHARE} <b>Share</b>. If you don’t see it, press <b>•••</b> first.`, i3: 'Choose <b>Add to Home Screen</b>, then <b>Add</b>.',
    in: 'After that Китоби Ман opens from your home screen like any other app.',
    open: 'Read in the browser', priv: 'Privacy', terms: 'Terms', mail: 'Contact',
    home: 'The home screen with the last lines read', word: 'A selected word and its translation', quote: 'A quote over a moonlit sea',
  },
};
/* each book: its colour in the app, its language and its opening lines */
const BOOKS = [
  ['khusrav', '#6A1329', 'tg', 'Чунин гуфт он сухангӯи куҳанзод,\nКи будаш достонҳои куҳан ёд', 'Хусрав ва Ширин, Низомии Ганҷавӣ'],
  ['buston', '#2F4A36', 'tg', 'Дар ақсои олам бигаштам басе,\nБа сар бурдам айём бо ҳар касе', 'Бӯстон, Саъдии Шерозӣ'],
  ['odina', '#4B2A4A', 'tg', 'Зи сар бигзашт бе ту оби чашмам,\nЯке аз саргузаштам бе ту ин аст', 'Одина, Садриддин Айнӣ'],
  ['masnavi', '#1B4250', 'tg', 'Бишнав ин най чун шикоят мекунад,\nАз ҷудоиҳо ҳикоят мекунад', 'Маснавии маънавӣ, Ҷалолиддини Балхӣ'],
  ['layli', '#2A3459', 'tg', 'Гӯяндаи достон чунин гуфт\nОн лаҳза, ки дурри ин сухан суфт', 'Лайлӣ ва Маҷнун, Низомии Ганҷавӣ'],
  ['balkhi', '#7A4A16', 'tg', 'Ай нӯш карда нешро, бехеш кун бохешро,\nБохеш кун бехешро, чизе бидеҳ дарвешро!', 'Ғазалҳои Мавлоно, Ҷалолиддини Балхӣ'],
  ['onegin', '#2E4A62', 'ru', '«Мой дядя самых честных правил,\nКогда не в шутку занемог…', 'Евгений Онегин, Александр Пушкин'],
  ['oz', '#0F4636', 'en', 'Dorothy lived in the midst\nof the great Kansas prairies', 'The Wonderful Wizard of Oz, L. Frank Baum'],
  ['alice', '#6B1726', 'en', 'Alice was beginning to get very tired\nof sitting by her sister on the bank', 'Alice in Wonderland, Lewis Carroll'],
];
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- language: Tajik first, like the app; the choice is kept ---------- */
function speak(l) {
  const w = W[l];
  root.lang = l;
  for (const e of document.querySelectorAll('[data-t]')) e.innerHTML = w[e.dataset.t];
  for (const e of document.querySelectorAll('[data-s]')) {
    e.src = `img/app/${e.dataset.s}-${l}.webp`;
    e.alt = w[e.dataset.s];
  }
  $('#shelf').setAttribute('aria-label', w.shelf);
  for (const b of document.querySelectorAll('[data-l]')) b.setAttribute('aria-pressed', b.dataset.l === l);
  for (const [a, h] of [['priv', 'privacy.html'], ['terms', 'terms.html']]) $(`[data-t=${a}]`).href = `${h}#${l}`;
}
let kept = '';
try { kept = localStorage.getItem('kitobiman:site-lang') || ''; } catch {}
const asked = location.hash.slice(1);
speak(W[asked] ? asked : W[kept] ? kept : 'tg');
$('.langs').addEventListener('click', (e) => {
  const l = e.target.dataset.l;
  if (!l) return;
  speak(l);
  try { localStorage.setItem('kitobiman:site-lang', l); } catch {}
});

/* the reader's own phone comes first */
if (root.dataset.os === 'ios') {
  $('#ios').classList.add('main');
  $('#droid').classList.remove('main');
  $('#get').prepend($('#ios'));
}

/* ---------- the shelf ---------- */
const shelf = $('#shelf'), lines = $('#lines');
shelf.innerHTML = BOOKS.map(([id, , , , name]) => `<li><button type="button" aria-label="${name}"><img src="img/covers/${id}.webp" width="456" height="684" alt=""></button></li>`).join('');
const spots = [...shelf.querySelectorAll('button')];
let at = -1, swap = 0;
function show(i) {
  if (i === at) return;
  const first = at < 0;
  at = i;
  spots.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  const [, tint, lang, text, name] = BOOKS[i];
  root.style.setProperty('--tint', tint);
  $('meta[name=theme-color]').content = tint;
  lines.classList.add('off');
  clearTimeout(swap);
  swap = setTimeout(() => {
    lines.lang = lang;
    lines.firstElementChild.textContent = text;
    lines.lastElementChild.textContent = name;
    lines.classList.remove('off');
  }, first ? 0 : 220);
}
const middle = (b) => b.offsetLeft + b.offsetWidth / 2 - shelf.clientWidth / 2;
const go = (i, soft = true) => shelf.scrollTo({ left: middle(spots[i]), behavior: soft && !still.matches ? 'smooth' : 'instant' });
let frame = 0;
shelf.addEventListener('scroll', () => {
  frame ||= requestAnimationFrame(() => {
    frame = 0;
    const x = shelf.scrollLeft;
    let best = 0;
    spots.forEach((b, i) => Math.abs(middle(b) - x) < Math.abs(middle(spots[best]) - x) && (best = i));
    show(best);
  });
}, { passive: true });
spots.forEach((b, i) => b.addEventListener('click', () => (stop(), go(i))));
const START = 3;
go(START, false);
show(START);
addEventListener('resize', () => go(at, false));

/* it moves on by itself until somebody touches it */
let way = 1, seen = true, held = false;
const stop = () => clearInterval(auto);
const auto = setInterval(() => {
  if (!seen || held || still.matches || document.hidden) return;
  if (at + way < 0 || at + way >= BOOKS.length) way = -way;
  go(at + way);
}, 3800);
for (const k of ['pointerdown', 'wheel', 'keydown']) shelf.addEventListener(k, stop, { passive: true });
shelf.addEventListener('pointerenter', () => (held = true));
shelf.addEventListener('pointerleave', () => (held = false));
shelf.addEventListener('focusin', () => (held = true));
shelf.addEventListener('focusout', () => (held = false));
new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(shelf);

/* Chrome on Android would offer the web version: here the APK is the one to install */
addEventListener('beforeinstallprompt', (e) => e.preventDefault());
