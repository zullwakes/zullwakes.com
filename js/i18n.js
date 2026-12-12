/*
  LANGUAGE SWITCH (i18n)
  ----------------------
  All INTERFACE text (navigation, page titles, buttons, labels) lives in this
  dictionary. Post content is not translated: it stays in its original language.

  How it works:
  1. In the HTML, translatable text is marked with data-i18n="key",
     for example <a data-i18n="nav.books">Buku</a>.
  2. When a page loads, this file finds every element with data-i18n and
     replaces its text with the dictionary entry for the chosen language.
  3. The choice is saved in localStorage (like dark mode), so it is remembered.
  4. When a language button is clicked, the choice is saved and the page
     reloads, so the parts built by js/main.js switch language too.

  ADDING A LANGUAGE (for example Korean):
  - Copy the whole `en: { ... }` block, paste it below, and rename `en` to `ko`.
  - Translate the values on the right. Do NOT change the keys on the left.
  - A "KO" button appears in the header automatically. No HTML changes needed.
  Any key you forget to translate falls back to Indonesian.

  This file is loaded in <head>, before theme.js, because theme.js uses t().
*/

const I18N = {
  id: {
    _locale: 'id-ID',   // used for date formatting
    _name: 'Bahasa Indonesia',

    // Browser tab titles
    'title.home':    'Zull Wakes',
    'title.journey': 'Perjalanan · Zull Wakes',
    'title.writing': 'Tulisan · Zull Wakes',
    'title.books':   'Buku · Zull Wakes',
    'title.about':   'Kenalan · Zull Wakes',

    // Navigation
    'nav.home':    'Beranda',
    'nav.journey': 'Perjalanan',
    'nav.writing': 'Tulisan',
    'nav.books':   'Buku',
    'nav.about':   'Kenalan',
    'nav.label':   'Navigasi utama',

    // Theme and language buttons
    'theme.dark':  'Gelap',
    'theme.light': 'Terang',
    'theme.label': 'Ganti mode gelap atau terang',
    'lang.label':  'Pilih bahasa',

    // One-line intro for each section
    'intro.journey': 'Kisah dan pelajaran dari pekerjaan saya, dari awal sampai sekarang.',
    'intro.writing': 'Semua esai dan catatan, dari yang terbaru.',
    'intro.books':   'Semua buku yang pernah saya baca, dan review di akhir setiap tahun.',
    'intro.about':   'Siapa saya dan apa yang sedang saya kerjakan.',

    // Post categories
    'category.all':     'Semua',
    'category.journey': 'Perjalanan',
    'category.essay':   'Esai',
    'category.notes':   'Catatan',
    'category.books':   'Buku',

    // Home page
    'home.readPost':    'Baca tulisan',
    'home.latest':      'Terbaru',
    'home.allPosts':    'Semua tulisan →',
    'home.explore':     'Jelajahi',
    'home.open':        'Buka →',
    'home.aboutTeaser': 'Saya Zull Wakes. Saya membaca lebih banyak daripada menulis, dan situs ini usaha saya untuk membalik kebiasaan itu.',
    'home.aboutLink':   'Kenalan lebih dekat →',

    // Post lists
    'posts.empty': 'Belum ada tulisan di sini.',
    'posts.more':  'Tulisan lain',

    // Journey page
    'journey.timeline': 'Linimasa',
    'journey.posts':    'Tulisan tentang pekerjaan',

    // Books page
    'books.shelf':      'Rak buku',
    'books.unit':       'buku',
    'books.reviews':    'Review tahunan',
    'books.readReview': 'Baca ulasan →',

    // About page
    'about.hello':    'Halo, saya Zull.',
    'about.now':      'Sekarang',
    'about.working':  'Bekerja',
    'about.reading':  'Membaca',
    'about.learning': 'Belajar',
    'about.contact':  'Hubungi saya',
  },

  en: {
    _locale: 'en-US',   // used for date formatting
    _name: 'English',

    'title.home':    'Zull Wakes',
    'title.journey': 'Journey · Zull Wakes',
    'title.writing': 'Writing · Zull Wakes',
    'title.books':   'Books · Zull Wakes',
    'title.about':   'Meet Zull · Zull Wakes',

    'nav.home':    'Home',
    'nav.journey': 'Journey',
    'nav.writing': 'Writing',
    'nav.books':   'Books',
    'nav.about':   'Meet Zull',
    'nav.label':   'Main navigation',

    'theme.dark':  'Dark',
    'theme.light': 'Light',
    'theme.label': 'Switch between dark and light mode',
    'lang.label':  'Choose language',

    'intro.journey': 'Stories and lessons from my working life, from the start until now.',
    'intro.writing': 'All essays and notes, newest first.',
    'intro.books':   'Every book I have read, plus a review at the end of each year.',
    'intro.about':   'Who I am and what I am working on now.',

    'category.all':     'All',
    'category.journey': 'Journey',
    'category.essay':   'Essays',
    'category.notes':   'Notes',
    'category.books':   'Books',

    'home.readPost':    'Read post',
    'home.latest':      'Latest',
    'home.allPosts':    'All writing →',
    'home.explore':     'Explore',
    'home.open':        'Open →',
    'home.aboutTeaser': 'I am Zull Wakes. I read more than I write, and this site is my attempt to turn that habit around.',
    'home.aboutLink':   'Meet Zull →',

    'posts.empty': 'Nothing here yet.',
    'posts.more':  'More writing',

    'journey.timeline': 'Timeline',
    'journey.posts':    'Writing about work',

    'books.shelf':      'Bookshelf',
    'books.unit':       'books',
    'books.reviews':    'Yearly reviews',
    'books.readReview': 'Read the review →',

    'about.hello':    'Hi, I am Zull.',
    'about.now':      'Now',
    'about.working':  'Working',
    'about.reading':  'Reading',
    'about.learning': 'Learning',
    'about.contact':  'Get in touch',
  },

  // Add more languages here, for example:
  // ko: { _locale: 'ko-KR', _name: '한국어', 'nav.books': '책', ... },
};

const LANG_STORAGE_KEY = 'lang'; // the localStorage "drawer" name

// The current language. Indonesian if the visitor has never chosen one.
const LANG = (() => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return I18N[saved] ? saved : 'id';
  } catch (e) { return 'id'; }
})();

// t('nav.books') -> 'Buku' or 'Books', depending on the chosen language
function t(key) {
  return I18N[LANG][key] ?? I18N.id[key] ?? key;
}

// Tell the browser which language the page is in (for screen readers & search engines)
document.documentElement.lang = LANG;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Replace the text of every element marked with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  // 2. Screen reader labels (aria-label) marked with data-i18n-label
  document.querySelectorAll('[data-i18n-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  });

  // 3. Build one button per language in I18N (ID, EN, ...)
  const container = document.getElementById('lang-switch');
  if (!container) return;
  container.innerHTML = Object.keys(I18N).map((code) => `
    <button type="button" data-lang="${code}" lang="${code}"
      aria-pressed="${code === LANG}" title="${I18N[code]._name}">${code.toUpperCase()}</button>`).join('');

  container.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-lang]');
    if (!button || button.dataset.lang === LANG) return;
    try { localStorage.setItem(LANG_STORAGE_KEY, button.dataset.lang); } catch (err) { /* ignore */ }
    location.reload(); // reload the page in the new language
  });
});
