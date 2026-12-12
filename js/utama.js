/*
  SKRIP UTAMA
  -----------
  Dipakai di semua halaman. Tugasnya:
  1. Menandai menu yang sedang aktif.
  2. Beranda: tulisan utama, tiga tulisan terbaru, dan kotak "Jelajahi" (4 tab).
  3. Halaman Tulisan: daftar lengkap + filter kategori.
  4. Halaman Perjalanan: tulisan berkategori perjalanan.
  5. Halaman Buku: rak buku per tahun + review tahunan.
  6. Halaman artikel: "Tulisan lain".
  7. Mengisi tahun di footer.

  Setiap bagian hanya jalan kalau elemennya ada di halaman itu.
  Teks tampilan diambil dari kamus lewat t('kunci') (lihat js/bahasa.js).
*/

// Lokasi folder utama dilihat dari halaman ini.
// Halaman di folder tulisan/ menulis data-akar="../" di tag <body>.
const AKAR = document.body.dataset.akar || '';

// Mengamankan teks sebelum dimasukkan ke HTML (karakter < > & " ' diubah).
function aman(teks) {
  return String(teks)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// '2026-12-08' -> '8 Desember 2026' (ID) atau 'December 8, 2026' (EN)
function formatTanggal(teks) {
  const [tahun, bulan, hari] = teks.split('-').map(Number);
  return new Date(tahun, bulan - 1, hari)
    .toLocaleDateString(t('_lokal'), { day: 'numeric', month: 'long', year: 'numeric' });
}

// Urutkan dari yang terbaru ke yang terlama.
const TULISAN = [...DAFTAR_TULISAN].sort((a, b) => b.tanggal.localeCompare(a.tanggal));

// Kategori perjalanan dan buku punya halaman sendiri; sisanya memakai filter di halaman Tulisan.
const HALAMAN_KATEGORI = { perjalanan: 'perjalanan.html', buku: 'buku.html' };

// Potongan HTML yang sering dipakai
const linkTulisan = (t) => AKAR + 'tulisan/' + t.file;
const linkKategori = (kode) => AKAR + (HALAMAN_KATEGORI[kode] || 'tulisan.html#' + kode);
const label = (x) => `<a class="label" href="${aman(linkKategori(x.kategori))}">${aman(t('kategori.' + x.kategori))}</a>`;
const tanggal = (x) => `<time class="tanggal" datetime="${aman(x.tanggal)}">${formatTanggal(x.tanggal)}</time>`;
const foto = (x) => x.gambar ? `<a href="${aman(linkTulisan(x))}" tabindex="-1"><img src="${aman(AKAR + x.gambar)}" alt=""></a>` : '';

// Satu baris di daftar: kategori & tanggal di kiri, judul & ringkasan di kanan
function buatBaris(x) {
  return `
    <li class="baris">
      <div class="samping">${label(x)}${tanggal(x)}</div>
      <div>
        <h3><a class="tautan-judul" href="${aman(linkTulisan(x))}">${aman(x.judul)}</a></h3>
        <p>${aman(x.ringkasan)}</p>
      </div>
    </li>`;
}

// Isi sebuah <ol class="daftar"> dengan tulisan, atau pesan "belum ada"
function isiDaftar(kotak, daftar) {
  kotak.innerHTML = daftar.length
    ? daftar.map(buatBaris).join('')
    : `<li class="kosong">${aman(t('tulisan.kosong'))}</li>`;
}

/* ---------- 1. Menu aktif ---------- */
const namaHalaman = document.body.dataset.halaman;
document.querySelectorAll('.menu a').forEach((a) => {
  if (a.dataset.halaman === namaHalaman) a.setAttribute('aria-current', 'page');
});

/* ---------- 2. Beranda ---------- */
const kotakUtama = document.getElementById('utama');
if (kotakUtama) {
  // Tulisan bertanda unggulan; kalau tidak ada, yang terbaru.
  const utama = TULISAN.find((x) => x.unggulan) || TULISAN[0];
  if (!utama.gambar) kotakUtama.classList.add('tanpa-foto');
  kotakUtama.innerHTML = `
    ${utama.gambar ? `<div class="utama-foto">${foto(utama)}</div>` : ''}
    <div class="utama-teks">
      ${label(utama)}
      <h1><a class="tautan-judul" href="${aman(linkTulisan(utama))}">${aman(utama.judul)}</a></h1>
      <p>${aman(utama.ringkasan)}</p>
      <a class="tombol" href="${aman(linkTulisan(utama))}">${aman(t('beranda.baca'))}</a>
    </div>`;

  // Tiga tulisan terbaru selain tulisan utama
  const terbaru = TULISAN.filter((x) => x !== utama).slice(0, 3);
  document.getElementById('terbaru').innerHTML = terbaru.map((x) => `
    <article>
      ${foto(x)}
      ${label(x)}
      <h3><a class="tautan-judul" href="${aman(linkTulisan(x))}">${aman(x.judul)}</a></h3>
      <p>${aman(x.ringkasan)}</p>
      ${tanggal(x)}
    </article>`).join('');
}

/* ---------- 3. Halaman Tulisan: filter kategori ---------- */
const kotakSemua = document.getElementById('semua-tulisan');
if (kotakSemua) {
  const filter = document.getElementById('filter');
  filter.innerHTML = ['semua', ...KATEGORI]
    .map((k) => `<a href="#${k}">${aman(t('kategori.' + k))}</a>`).join('');

  // Tampilkan baris sesuai alamat, misalnya tulisan.html#esai
  function tampilkan() {
    const pilihan = location.hash.slice(1) || 'semua';
    isiDaftar(kotakSemua, TULISAN.filter((x) => pilihan === 'semua' || x.kategori === pilihan));
    filter.querySelectorAll('a').forEach((a) => {
      a.classList.toggle('aktif', a.getAttribute('href') === '#' + pilihan);
    });
  }

  tampilkan();                                      // saat halaman dibuka
  window.addEventListener('hashchange', tampilkan); // saat filter diklik
}

/* ---------- 4. Halaman Perjalanan ---------- */
const kotakKarier = document.getElementById('tulisan-perjalanan');
if (kotakKarier) {
  isiDaftar(kotakKarier, TULISAN.filter((x) => x.kategori === 'perjalanan'));
}

/* ---------- 5. Halaman Buku ---------- */
const kotakRak = document.getElementById('rak-buku');
if (kotakRak) {
  // Kelompokkan buku per tahun: { 2026: [...], 2025: [...] }
  const perTahun = {};
  DAFTAR_BUKU.forEach((b) => { (perTahun[b.tahun] ||= []).push(b); });

  kotakRak.innerHTML = Object.keys(perTahun).sort((a, b) => b - a).map((tahun) => {
    const buku = perTahun[tahun];
    return `
      <section class="rak">
        <h3>${tahun}<small>${buku.length} ${aman(t('buku.satuan'))}</small></h3>
        <ul>${buku.map((b) => `
          <li>
            <strong>${aman(b.judul)}</strong> <span class="penulis">· ${aman(b.penulis)}</span>
            ${b.catatan ? `<p>${aman(b.catatan)}</p>` : ''}
            ${b.ulasan ? `<a class="tautan-kecil" href="tulisan/${aman(b.ulasan)}">${aman(t('buku.ulasan'))}</a>` : ''}
          </li>`).join('')}
        </ul>
      </section>`;
  }).join('');

  isiDaftar(document.getElementById('review-tahunan'), TULISAN.filter((x) => x.kategori === 'buku'));
}

/* ---------- 6. Artikel: tulisan lain ---------- */
const kotakLain = document.getElementById('tulisan-lain');
if (kotakLain) {
  const fileIni = kotakLain.dataset.file;
  isiDaftar(kotakLain, TULISAN.filter((x) => x.file !== fileIni).slice(0, 3));
}

/* ---------- 7. Tahun di footer ---------- */
document.querySelectorAll('.tahun').forEach((el) => (el.textContent = new Date().getFullYear()));
