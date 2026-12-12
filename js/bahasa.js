/*
  PILIHAN BAHASA
  --------------
  Semua teks TAMPILAN (menu, judul halaman, tombol, label) ada di "kamus" ini.
  Isi tulisan tidak diterjemahkan: tetap dalam bahasa aslinya.

  Cara kerjanya:
  1. Di HTML, teks yang bisa diterjemahkan diberi tanda data-teks="kunci",
     misalnya <a data-teks="menu.buku">Buku</a>.
  2. Saat halaman dibuka, file ini mencari semua elemen bertanda data-teks
     lalu mengganti isinya dengan teks dari kamus sesuai bahasa pilihan.
  3. Pilihan disimpan di localStorage (seperti mode gelap), jadi diingat.
  4. Saat tombol bahasa diklik, pilihan disimpan lalu halaman dimuat ulang,
     supaya bagian yang dibuat js/utama.js juga ikut berganti bahasa.

  MENAMBAH BAHASA BARU (misalnya Korea):
  - Salin seluruh blok `en: { ... }`, tempel di bawahnya, ganti `en` jadi `ko`.
  - Terjemahkan teks di sebelah kanan. Kunci di sebelah kiri JANGAN diubah.
  - Tombol "KO" otomatis muncul di header. HTML tidak perlu diubah.
  Kalau ada kunci yang lupa diterjemahkan, teks bahasa Indonesia yang dipakai.

  File ini dimuat di <head>, sebelum tema.js, karena tema.js memakai fungsi t().
*/

const KAMUS = {
  id: {
    _lokal: 'id-ID',          // dipakai untuk format tanggal: 8 Desember 2026
    _nama: 'Bahasa Indonesia',

    // Judul di tab browser
    'judul.beranda':    'Zull Wakes',
    'judul.perjalanan': 'Perjalanan · Zull Wakes',
    'judul.tulisan':    'Tulisan · Zull Wakes',
    'judul.buku':       'Buku · Zull Wakes',
    'judul.kenalan':    'Kenalan · Zull Wakes',

    // Menu
    'menu.beranda':    'Beranda',
    'menu.perjalanan': 'Perjalanan',
    'menu.tulisan':    'Tulisan',
    'menu.buku':       'Buku',
    'menu.kenalan':    'Kenalan',
    'menu.label':      'Navigasi utama',

    // Tombol mode gelap dan bahasa
    'tema.gelap':   'Gelap',
    'tema.terang':  'Terang',
    'tema.label':   'Ganti mode gelap atau terang',
    'bahasa.label': 'Pilih bahasa',

    // Kalimat penjelas tiap tab
    'desk.perjalanan': 'Kisah dan pelajaran dari pekerjaan saya, dari awal sampai sekarang.',
    'desk.tulisan':    'Semua esai dan catatan, dari yang terbaru.',
    'desk.buku':       'Semua buku yang pernah saya baca, dan review di akhir setiap tahun.',
    'desk.kenalan':    'Siapa saya dan apa yang sedang saya kerjakan.',

    // Kategori tulisan
    'kategori.semua':      'Semua',
    'kategori.perjalanan': 'Perjalanan',
    'kategori.esai':       'Esai',
    'kategori.catatan':    'Catatan',
    'kategori.buku':       'Buku',

    // Beranda
    'beranda.baca':     'Baca tulisan',
    'beranda.terbaru':  'Terbaru',
    'beranda.semua':    'Semua tulisan →',
    'beranda.jelajahi': 'Jelajahi',
    'beranda.buka':     'Buka →',
    'beranda.tentang':  'Saya Zull Wakes. Saya membaca lebih banyak daripada menulis, dan situs ini usaha saya untuk membalik kebiasaan itu.',
    'beranda.kenalan':  'Kenalan lebih dekat →',

    // Daftar tulisan
    'tulisan.kosong': 'Belum ada tulisan di sini.',
    'tulisan.lain':   'Tulisan lain',

    // Perjalanan
    'perjalanan.linimasa': 'Linimasa',
    'perjalanan.tulisan':  'Tulisan tentang pekerjaan',

    // Buku
    'buku.rak':    'Rak buku',
    'buku.satuan': 'buku',
    'buku.review': 'Review tahunan',
    'buku.ulasan': 'Baca ulasan →',

    // Kenalan
    'kenalan.halo':     'Halo, saya Zull.',
    'kenalan.sekarang': 'Sekarang',
    'kenalan.bekerja':  'Bekerja',
    'kenalan.membaca':  'Membaca',
    'kenalan.belajar':  'Belajar',
    'kenalan.kontak':   'Hubungi saya',
  },

  en: {
    _lokal: 'en-US',          // December 8, 2026
    _nama: 'English',

    'judul.beranda':    'Zull Wakes',
    'judul.perjalanan': 'Journey · Zull Wakes',
    'judul.tulisan':    'Writing · Zull Wakes',
    'judul.buku':       'Books · Zull Wakes',
    'judul.kenalan':    'Meet Zull · Zull Wakes',

    'menu.beranda':    'Home',
    'menu.perjalanan': 'Journey',
    'menu.tulisan':    'Writing',
    'menu.buku':       'Books',
    'menu.kenalan':    'Meet Zull',
    'menu.label':      'Main navigation',

    'tema.gelap':   'Dark',
    'tema.terang':  'Light',
    'tema.label':   'Switch between dark and light mode',
    'bahasa.label': 'Choose language',

    'desk.perjalanan': 'Stories and lessons from my working life, from the start until now.',
    'desk.tulisan':    'All essays and notes, newest first.',
    'desk.buku':       'Every book I have read, plus a review at the end of each year.',
    'desk.kenalan':    'Who I am and what I am working on now.',

    'kategori.semua':      'All',
    'kategori.perjalanan': 'Journey',
    'kategori.esai':       'Essays',
    'kategori.catatan':    'Notes',
    'kategori.buku':       'Books',

    'beranda.baca':     'Read post',
    'beranda.terbaru':  'Latest',
    'beranda.semua':    'All writing →',
    'beranda.jelajahi': 'Explore',
    'beranda.buka':     'Open →',
    'beranda.tentang':  'I am Zull Wakes. I read more than I write, and this site is my attempt to turn that habit around.',
    'beranda.kenalan':  'Meet Zull →',

    'tulisan.kosong': 'Nothing here yet.',
    'tulisan.lain':   'More writing',

    'perjalanan.linimasa': 'Timeline',
    'perjalanan.tulisan':  'Writing about work',

    'buku.rak':    'Bookshelf',
    'buku.satuan': 'books',
    'buku.review': 'Yearly reviews',
    'buku.ulasan': 'Read the review →',

    'kenalan.halo':     'Hi, I am Zull.',
    'kenalan.sekarang': 'Now',
    'kenalan.bekerja':  'Working',
    'kenalan.membaca':  'Reading',
    'kenalan.belajar':  'Learning',
    'kenalan.kontak':   'Get in touch',
  },

  // Bahasa berikutnya tinggal ditambahkan di sini, misalnya:
  // ko: { _lokal: 'ko-KR', _nama: '한국어', 'menu.buku': '책', ... },
};

const KUNCI_BAHASA = 'bahasa'; // nama "laci" di localStorage

// Bahasa yang sedang dipakai. Kalau belum pernah memilih: Indonesia.
const BAHASA = (() => {
  try {
    const simpanan = localStorage.getItem(KUNCI_BAHASA);
    return KAMUS[simpanan] ? simpanan : 'id';
  } catch (e) { return 'id'; }
})();

// t('menu.buku') -> 'Buku' atau 'Books', sesuai bahasa yang dipilih
function t(kunci) {
  return KAMUS[BAHASA][kunci] ?? KAMUS.id[kunci] ?? kunci;
}

// Beri tahu browser bahasa halaman ini (penting untuk pembaca layar & Google)
document.documentElement.lang = BAHASA;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Ganti semua teks bertanda data-teks
  document.querySelectorAll('[data-teks]').forEach((el) => {
    el.textContent = t(el.dataset.teks);
  });
  // 2. Label untuk pembaca layar (aria-label) bertanda data-teks-label
  document.querySelectorAll('[data-teks-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.teksLabel));
  });

  // 3. Buat satu tombol untuk setiap bahasa di KAMUS (ID, EN, ...)
  const kotak = document.getElementById('pilih-bahasa');
  if (!kotak) return;
  kotak.innerHTML = Object.keys(KAMUS).map((kode) => `
    <button type="button" data-bahasa="${kode}" lang="${kode}"
      aria-pressed="${kode === BAHASA}" title="${KAMUS[kode]._nama}">${kode.toUpperCase()}</button>`).join('');

  kotak.addEventListener('click', (e) => {
    const tombol = e.target.closest('button[data-bahasa]');
    if (!tombol || tombol.dataset.bahasa === BAHASA) return;
    try { localStorage.setItem(KUNCI_BAHASA, tombol.dataset.bahasa); } catch (err) { /* tidak apa-apa */ }
    location.reload(); // muat ulang halaman dengan bahasa baru
  });
});
