/*
  POSTS DATA
  ----------
  This is the site's tiny "database": an array (list) of objects.
  Each object = one post. The Home, Writing, Journey, and Books pages read
  this list to build their post lists automatically.

  To add a new post:
  1. Copy one of the files in posts/, give it a new name, and change its content.
  2. Add a new object at the VERY TOP of the list below.
     "file" must match the name of the file you created exactly.
  3. (Optional) Have a photo? Put it in images/ and add
     image: 'images/photo-name.jpg'. Without a photo the layout still looks clean.
*/

// Category codes. Their display names (Esai/Essays, etc.) live in js/i18n.js: 'category.essay'.
//   journey : career & work stories  -> also shown on the Journey page
//   essay   : longer pieces of thinking
//   notes   : short everyday stories
//   books   : yearly book reviews     -> also shown on the Books page
const CATEGORIES = ['journey', 'essay', 'notes', 'books'];

const POSTS = [
  {
    title: 'Mengapa saya mulai menulis lagi',
    summary: 'Menulis memaksa saya berpikir lebih jernih. Ini alasan saya membuka catatan ini, dan apa yang ingin saya bagikan di sini.',
    date: '2026-12-08',            // format: year-month-day
    category: 'essay',             // must be one of the codes in CATEGORIES
    file: 'why-i-started-writing-again.html',
    featured: true,                // true = shown large on the home page
    // image: 'images/photo.jpg',  // optional: remove the // to use a photo
  },
  {
    title: 'Lima buku yang mengubah cara saya berpikir tahun ini',
    summary: 'Dari sejarah hingga sains populer, inilah bacaan yang paling sering saya pikirkan kembali sepanjang tahun.',
    date: '2026-11-28',
    category: 'books',
    file: 'five-books-this-year.html',
  },
  {
    title: 'Pagi di Yogyakarta, sebelum kota bangun',
    summary: 'Jalan kaki jam lima pagi, kopi di angkringan, dan pelajaran tentang melambat.',
    date: '2026-11-15',
    category: 'notes',
    file: 'morning-in-yogyakarta.html',
  },
  {
    title: 'AI dan cara kita belajar',
    summary: 'Kalau jawaban bisa didapat dalam hitungan detik, apa yang masih perlu kita pelajari sendiri?',
    date: '2026-10-30',
    category: 'essay',
    file: 'ai-and-how-we-learn.html',
  },
];
