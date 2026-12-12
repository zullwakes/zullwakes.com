# Panduan situs Zull Wakes

Situs ini dibuat dengan **HTML, CSS, dan JavaScript biasa**. Tidak ada framework,
tidak perlu install apa pun, tidak ada proses build. Buka `index.html` di browser
dan situsnya langsung jalan.

## Susunan folder

```
index.html          Beranda (tulisan utama, Jelajahi 4 tab, terbaru)
perjalanan.html     Tab 1: linimasa karier + tulisan tentang pekerjaan
tulisan.html        Tab 2: semua tulisan + filter kategori
buku.html           Tab 3: review tahunan + rak buku per tahun
tentang.html        Tab 4: Kenalan / Meet Zull, dengan bagian "Sekarang"
tulisan/            Satu file HTML untuk setiap tulisan
css/gaya.css        Semua tampilan (warna, huruf, tata letak)
js/bahasa.js        Kamus teks tampilan ID/EN + tombol bahasa
js/tema.js          Mode gelap/terang (tombol di header)
js/data-tulisan.js  Daftar tulisan dan kategori ("database" kecil)
js/data-buku.js     Daftar buku yang sudah dibaca (untuk halaman Buku)
js/utama.js         Membuat isi halaman dari data: tulisan, filter, rak buku, dll.
gambar/             Tempat foto (opsional)
~backup/, ~...      Folder pribadi (diawali ~), tidak ikut ke GitHub
```

## Cara kerjanya, singkatnya

1. **HTML** adalah kerangka. Setiap halaman punya header, `<main>`, dan footer.
   Beberapa bagian sengaja dibiarkan kosong, misalnya `<div id="tulisan-terbaru"></div>`.
2. **CSS** (`css/gaya.css`) mengatur tampilannya. Warna utama ada di bagian
   paling atas sebagai variabel (`--biru`, `--latar`, dan lainnya). Ganti satu
   nilai di sana, seluruh situs ikut berubah.
3. **JavaScript** mengisi bagian yang kosong tadi:
   - `data-tulisan.js` berisi daftar tulisan (judul, ringkasan, tanggal, kategori, nama file).
   - `utama.js` membaca daftar itu, lalu membuat bagian-bagian halaman dengan `innerHTML`.
     Ia mencari elemen berdasarkan `id`, jadi kode untuk beranda hanya jalan di beranda.
4. **Filter kategori** memakai bagian alamat setelah tanda `#`.
   `tulisan.html#buku` menampilkan kategori Buku. Saat tombol filter diklik,
   alamat berubah, browser memicu event `hashchange`, dan daftar digambar ulang.

Urutan `<script>` di akhir setiap halaman penting: data dulu, lalu skrip
utama, karena skrip utama memakai isi file data.

## Pilihan bahasa (ID / EN)

Semua teks TAMPILAN (menu, judul halaman, tombol, label) ada di `js/bahasa.js`,
di objek `KAMUS`. Isi tulisan tidak diterjemahkan.

- Di HTML, teks yang bisa diterjemahkan diberi tanda `data-teks="kunci"`,
  misalnya `<a data-teks="menu.buku">Buku</a>`.
- Di JavaScript, teks diambil dengan `t('kunci')`, misalnya `t('beranda.baca')`.
- Pilihan bahasa disimpan di `localStorage` (seperti mode gelap). Saat tombol
  diklik, halaman dimuat ulang dengan bahasa baru.

**Mengganti nama tab** (misalnya "Kenalan"): cukup ubah teksnya di `KAMUS`, tidak perlu
mengubah setiap file HTML.

**Menambah bahasa** (Korea, Jepang, China): salin blok `en: { ... }`, ganti `en`
jadi `ko` / `ja` / `zh`, lalu terjemahkan teks di kanan. Tombolnya muncul sendiri.

## Konsep tampilan

Majalah pribadi yang minimalis: struktur seperti situs berita (tulisan utama,
tulisan terbaru, bagian per topik), tapi hanya hitam, abu-abu, putih, dan satu
warna aksen merah (`--aksen` di `css/gaya.css`). Dua huruf dari Google Fonts:
Inter Tight untuk judul dan menu, Source Serif 4 untuk bacaan.

## Foto (opsional)

Situs ini rapi tanpa foto, tapi kalau mau memakai foto:

1. Taruh fotonya di folder `gambar/`, misalnya `gambar/yogyakarta.jpg`.
2. Di `js/data-tulisan.js`, tambahkan `gambar: 'gambar/yogyakarta.jpg'` pada tulisan itu.
   Foto akan muncul di beranda (di samping tulisan utama, atau di atas kartu terbaru).
3. Di file artikelnya, hapus tanda komentar `<!-- ... -->` di sekitar `<figure class="artikel-foto">`
   dan ganti nama filenya.

## Mode gelap

Bawaannya mode terang. Tombol di header menjalankan `js/tema.js`, yang:

1. memasang `data-theme="dark"` (atau `"light"`) di tag `<html>`,
2. menyimpan pilihan itu di `localStorage`, jadi diingat di semua halaman dan kunjungan berikutnya.

Di `css/gaya.css`, setiap warna ditulis `light-dark(warnaTerang, warnaGelap)`.
Browser memilih salah satu sesuai `color-scheme`, yang berubah mengikuti `data-theme`.
Jadi untuk mengganti warna mode gelap, cukup ubah nilai kedua di bagian variabel.

`tema.js` sengaja dimuat di `<head>` (bukan di akhir `<body>`) supaya tema
terpasang sebelum halaman tampil, tanpa kedipan putih.

## Menambah tulisan baru

1. Salin salah satu file di folder `tulisan/`, misalnya jadi `tulisan/judul-baru.html`.
2. Di file baru itu, ganti `<title>`, kategori, judul, ringkasan, tanggal, isi tulisan di dalam `<div class="isi">`,
   dan `data-file="judul-baru.html"` di bagian "Tulisan lain".
3. Buka `js/data-tulisan.js` dan tambahkan satu objek di paling atas `DAFTAR_TULISAN`:

```js
{
  judul: 'Judul baru',
  ringkasan: 'Satu atau dua kalimat.',
  tanggal: '2026-12-20',
  kategori: 'esai',      // perjalanan, esai, catatan, atau buku
  file: 'judul-baru.html',
},
```

Selesai. Beranda dan halaman Tulisan otomatis memuat tulisan barumu.
Untuk menjadikannya tulisan utama di beranda, tambahkan `unggulan: true`
(dan hapus dari tulisan lama).

Tulisan berkategori `perjalanan` otomatis muncul juga di halaman Perjalanan,
dan yang berkategori `buku` muncul di halaman Buku sebagai review tahunan.

## Menambah buku

Buka `js/data-buku.js` dan tambahkan satu baris, misalnya:

```js
{ judul: 'Judul buku', penulis: 'Nama penulis', tahun: 2026, catatan: 'Kesan singkat.' },
```

Halaman Buku otomatis mengelompokkannya per tahun.

## Menambah kategori

Tambahkan kode baru di `KATEGORI` di `js/data-tulisan.js`, lalu tambahkan namanya
di `KAMUS` (`'kategori.kodebaru': 'Nama'`) untuk setiap bahasa. Filternya muncul
otomatis di halaman Tulisan.

## Hal yang bisa kamu coba sebagai latihan

- Ganti warna aksen (`--aksen`) di `css/gaya.css`.
- Tambahkan waktu baca ("3 menit baca") di daftar isi.
- Tambahkan bahasa ketiga di `js/bahasa.js`.

## Mengonlinekan situs (GitHub Pages, gratis)

Lihat langkah git di percakapan dengan Claude: `git init`, `git add .`, `git commit`,
`git push`, lalu Settings → Pages → Branch `main`, folder `/ (root)`.
Kalau repo dinamai `zullwakes.github.io`, alamat situsnya `https://zullwakes.github.io`.
Domain sendiri (misalnya zullwakes.com) bisa disambungkan nanti di Settings → Pages → Custom domain.
