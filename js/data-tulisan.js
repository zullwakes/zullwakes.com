/*
  DATA TULISAN
  ------------
  Ini "database" kecil situs kita: sebuah array (daftar) berisi objek.
  Setiap objek = satu tulisan. Beranda, halaman Tulisan, Perjalanan, dan Buku
  membaca daftar ini untuk membuat daftar tulisan secara otomatis.

  Cara menambah tulisan baru:
  1. Salin salah satu file di folder tulisan/, beri nama baru, lalu ganti isinya.
  2. Tambahkan satu objek baru di PALING ATAS daftar di bawah ini.
     "file" harus sama persis dengan nama file yang kamu buat.
  3. (Opsional) Punya foto? Taruh di folder gambar/ lalu tambahkan
     gambar: 'gambar/nama-foto.jpg'. Tanpa foto pun tampilannya tetap rapi.
*/

// Kode kategori. Namanya (Esai/Essays, dst.) ada di js/bahasa.js: 'kategori.esai'.
//   perjalanan : kisah karier & pekerjaan  -> juga tampil di halaman Perjalanan
//   esai       : pikiran yang lebih panjang
//   catatan    : cerita pendek sehari-hari
//   buku       : review buku tahunan       -> juga tampil di halaman Buku
const KATEGORI = ['perjalanan', 'esai', 'catatan', 'buku'];

const DAFTAR_TULISAN = [
  {
    judul: 'Mengapa saya mulai menulis lagi',
    ringkasan: 'Menulis memaksa saya berpikir lebih jernih. Ini alasan saya membuka catatan ini, dan apa yang ingin saya bagikan di sini.',
    tanggal: '2026-12-08',          // format: tahun-bulan-tanggal
    kategori: 'esai',               // harus salah satu kode di KATEGORI
    file: 'mengapa-saya-menulis.html',
    unggulan: true,                 // true = tampil besar di beranda
    // gambar: 'gambar/foto.jpg',   // opsional: hapus // di depan untuk memakai foto
  },
  {
    judul: 'Lima buku yang mengubah cara saya berpikir tahun ini',
    ringkasan: 'Dari sejarah hingga sains populer, inilah bacaan yang paling sering saya pikirkan kembali sepanjang tahun.',
    tanggal: '2026-11-28',
    kategori: 'buku',
    file: 'lima-buku-tahun-ini.html',
  },
  {
    judul: 'Pagi di Yogyakarta, sebelum kota bangun',
    ringkasan: 'Jalan kaki jam lima pagi, kopi di angkringan, dan pelajaran tentang melambat.',
    tanggal: '2026-11-15',
    kategori: 'catatan',
    file: 'pagi-di-yogyakarta.html',
  },
  {
    judul: 'AI dan cara kita belajar',
    ringkasan: 'Kalau jawaban bisa didapat dalam hitungan detik, apa yang masih perlu kita pelajari sendiri?',
    tanggal: '2026-10-30',
    kategori: 'esai',
    file: 'ai-dan-cara-kita-belajar.html',
  },
];
