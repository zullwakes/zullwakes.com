# Panduan situs zullwakes.com (Bahasa Indonesia)

Panduan ini untuk belajar. Versi bahasa Inggrisnya ada di `README.md` di folder utama.
Semua kode dan komentar di situs ini berbahasa Inggris, supaya terlihat profesional
dan mudah dibaca siapa saja. Isi tulisan tetap berbahasa Indonesia.

Situs ini dibuat dengan **HTML, CSS, dan JavaScript biasa**. Tidak ada framework,
tidak perlu install apa pun. Buka `index.html` lewat Live Server dan situsnya jalan.

## Susunan folder

```
index.html          Beranda (tulisan utama, 4 kotak "Jelajahi", tulisan terbaru)
journey.html        Tab 1 Perjalanan: linimasa karier + tulisan tentang pekerjaan
writing.html        Tab 2 Tulisan: semua tulisan + filter kategori
books.html          Tab 3 Buku: review tahunan + rak buku per tahun
about.html          Tab 4 Kenalan / Meet Zull, dengan bagian "Sekarang"
posts/              Satu file HTML untuk setiap tulisan
images/             Tempat foto (opsional)
css/style.css       Semua tampilan (warna, huruf, tata letak)
js/i18n.js          Kamus teks tampilan ID/EN + tombol bahasa
js/theme.js         Mode gelap/terang
js/posts-data.js    Daftar tulisan dan kategori ("database" kecil)
js/books-data.js    Daftar buku yang sudah dibaca
js/main.js          Membuat isi halaman dari data
CNAME               Domain zullwakes.com untuk GitHub Pages (JANGAN dihapus)
docs/               Dokumentasi (termasuk file ini)
~backup/, ~...      Folder pribadi (diawali ~), tidak ikut ke GitHub
```

## Kamus istilah di kode

Supaya mudah membaca kodenya, ini padanan nama lama (Indonesia) dan baru (Inggris):

| Dulu | Sekarang | Artinya |
|---|---|---|
| `tulisan/`, `tulisan.html` | `posts/`, `writing.html` | tulisan |
| `buku.html` | `books.html` | buku |
| `perjalanan.html` | `journey.html` | perjalanan karier |
| `tentang.html` | `about.html` | halaman Kenalan |
| `gambar/` | `images/` | foto |
| `gaya.css` | `style.css` | tampilan |
| `bahasa.js`, `KAMUS`, `data-teks` | `i18n.js`, `I18N`, `data-i18n` | terjemahan |
| `tema.js` | `theme.js` | mode gelap |
| `data-tulisan.js`, `DAFTAR_TULISAN` | `posts-data.js`, `POSTS` | daftar tulisan |
| `data-buku.js`, `DAFTAR_BUKU` | `books-data.js`, `BOOKS` | daftar buku |
| `utama.js` | `main.js` | skrip utama |
| `judul`, `ringkasan`, `tanggal`, `kategori`, `unggulan`, `gambar` | `title`, `summary`, `date`, `category`, `featured`, `image` | isi data tulisan |
| `esai`, `catatan`, `buku`, `perjalanan` | `essay`, `notes`, `books`, `journey` | kode kategori |
| `--latar`, `--tinta`, `--abu`, `--garis`, `--aksen` | `--bg`, `--ink`, `--muted`, `--line`, `--accent` | variabel warna |
| `.wadah`, `.isi` | `.container`, `.prose` | kotak pembungkus, isi artikel |

## Cara kerjanya, singkatnya

1. **HTML** adalah kerangka. Beberapa bagian sengaja kosong, misalnya `<div id="latest"></div>`.
2. **CSS** mengatur tampilan. Warna ada di bagian paling atas `css/style.css` sebagai variabel.
   Setiap warna ditulis `light-dark(warnaTerang, warnaGelap)`, jadi mode gelap otomatis ikut.
3. **JavaScript** mengisi bagian yang kosong:
   - `posts-data.js` dan `books-data.js` berisi datanya.
   - `main.js` membaca data itu lalu membuat isi halaman dengan `innerHTML`.
4. **Filter kategori** memakai bagian alamat setelah `#`: `writing.html#essay` menampilkan Esai.

Urutan `<script>` di akhir halaman penting: data dulu, baru `main.js`.

## Pilihan bahasa (ID / EN)

Semua teks tampilan ada di objek `I18N` di `js/i18n.js`. Di HTML, teks yang bisa
diterjemahkan diberi tanda `data-i18n="kunci"`. Di JavaScript dipanggil dengan `t('kunci')`.

- **Ganti nama tab**: ubah teksnya di `I18N`, tidak perlu mengubah file HTML.
- **Tambah bahasa** (Korea, Jepang, China): salin blok `en: { ... }`, ganti `en` jadi
  `ko` / `ja` / `zh`, lalu terjemahkan teks di kanan. Tombolnya muncul sendiri.

## Menambah tulisan baru

1. Salin salah satu file di `posts/`, misalnya jadi `posts/judul-baru.html`
   (nama file pakai huruf kecil dan tanda `-`).
2. Di file itu ganti `<title>`, label kategori, judul, ringkasan, tanggal, isi di dalam
   `<div class="prose">`, dan `data-file="judul-baru.html"`.
3. Tambahkan satu objek di paling atas `POSTS` di `js/posts-data.js`:

```js
{
  title: 'Judul baru',
  summary: 'Satu atau dua kalimat.',
  date: '2026-12-20',
  category: 'essay',     // journey, essay, notes, atau books
  file: 'judul-baru.html',
},
```

Tulisan berkategori `journey` otomatis muncul di halaman Perjalanan, dan `books`
muncul di halaman Buku sebagai review tahunan. Tambahkan `featured: true` untuk
menjadikannya tulisan utama di beranda.

## Menambah buku

Tambahkan satu baris di `BOOKS` di `js/books-data.js`:

```js
{ title: 'Judul buku', author: 'Nama penulis', year: 2026, note: 'Kesan singkat.' },
```

## Mempublikasikan perubahan

```
git pull
git add .
git commit -m "Jelaskan perubahannya"
git push
```

Sekitar satu menit setelah push, perubahannya tampil di zullwakes.com.

## Latihan

- Ganti warna aksen (`--accent`) di `css/style.css`.
- Tambahkan bahasa ketiga di `js/i18n.js`.
- Tambahkan waktu baca ("3 menit baca") di daftar tulisan.
