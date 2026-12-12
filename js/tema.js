/*
  MODE GELAP / TERANG
  -------------------
  File ini dimuat di <head>, SEBELUM halaman tampil, supaya tidak ada
  "kedipan" putih saat pembaca memakai mode gelap.

  Cara kerjanya:
  - Pilihan disimpan di localStorage (penyimpanan kecil di browser pembaca),
    jadi tetap diingat walau pindah halaman atau membuka situs besok.
  - Pilihan dipasang sebagai atribut di tag <html>: data-theme="dark" atau "light".
  - CSS (lihat bagian 1 di css/gaya.css) membaca atribut itu dan mengganti warna.
  - Bawaannya mode terang.
  - Teks tombol diambil dari kamus di js/bahasa.js (dimuat sebelum file ini).
*/

const KUNCI_TEMA = 'tema'; // nama "laci" di localStorage

// Ambil pilihan yang tersimpan. try/catch: sebagian browser memblokir localStorage.
function ambilTema() {
  try { return localStorage.getItem(KUNCI_TEMA) || 'light'; } catch (e) { return 'light'; }
}

function pasangTema(tema) {
  document.documentElement.dataset.theme = tema;   // <html data-theme="...">
  try { localStorage.setItem(KUNCI_TEMA, tema); } catch (e) { /* tidak apa-apa */ }
  // Perbarui tulisan di tombol (kalau tombolnya sudah ada)
  const tombol = document.getElementById('tombol-tema');
  if (tombol) {
    const gelap = tema === 'dark';
    tombol.setAttribute('aria-pressed', gelap);
    // t() berasal dari js/bahasa.js: 'Gelap'/'Terang' atau 'Dark'/'Light'
    tombol.querySelector('span').textContent = gelap ? t('tema.terang') : t('tema.gelap');
  }
}

// 1. Langsung pasang tema saat file ini dibaca
pasangTema(ambilTema());

// 2. Setelah HTML selesai dimuat, hubungkan tombolnya
document.addEventListener('DOMContentLoaded', () => {
  const tombol = document.getElementById('tombol-tema');
  pasangTema(ambilTema()); // isi tulisan tombol
  tombol.addEventListener('click', () => {
    pasangTema(ambilTema() === 'dark' ? 'light' : 'dark');
  });
});
