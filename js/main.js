/*
  MAIN SCRIPT
  -----------
  Used on every page. Its jobs:
  1. Highlight the current page in the navigation.
  2. Home: featured post and the three latest posts.
  3. Writing page: full list + category filter.
  4. Journey page: posts in the journey category.
  5. Books page: bookshelf by year + yearly reviews.
  6. Article pages: "More writing".
  7. Fill in the year in the footer.

  Each part only runs if its element exists on the current page.
  Interface text comes from the dictionary via t('key') (see js/i18n.js).
*/

// Path to the site root as seen from this page.
// Pages inside posts/ set data-root="../" on the <body> tag.
const ROOT = document.body.dataset.root || '';

// Make text safe before inserting it into HTML (escapes < > & " ').
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// '2026-12-08' -> '8 Desember 2026' (ID) or 'December 8, 2026' (EN)
function formatDate(text) {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day)
    .toLocaleDateString(t('_locale'), { day: 'numeric', month: 'long', year: 'numeric' });
}

// Sort newest first.
const SORTED_POSTS = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

// The journey and books categories have their own pages; the rest use the filter on the Writing page.
const CATEGORY_PAGES = { journey: 'journey.html', books: 'books.html' };

// Small HTML helpers used throughout
const postUrl = (post) => ROOT + 'posts/' + post.file;
const categoryUrl = (code) => ROOT + (CATEGORY_PAGES[code] || 'writing.html#' + code);
const categoryLabel = (post) => `<a class="label" href="${escapeHtml(categoryUrl(post.category))}">${escapeHtml(t('category.' + post.category))}</a>`;
const dateTag = (post) => `<time class="date" datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>`;
const imageTag = (post) => post.image ? `<a href="${escapeHtml(postUrl(post))}" tabindex="-1"><img src="${escapeHtml(ROOT + post.image)}" alt=""></a>` : '';

// One row in a list: category & date on the left, title & summary on the right
function postRow(post) {
  return `
    <li class="post-row">
      <div class="post-meta">${categoryLabel(post)}${dateTag(post)}</div>
      <div>
        <h3><a class="title-link" href="${escapeHtml(postUrl(post))}">${escapeHtml(post.title)}</a></h3>
        <p>${escapeHtml(post.summary)}</p>
      </div>
    </li>`;
}

// Fill an <ol class="post-list"> with posts, or an "empty" message
function renderList(container, posts) {
  container.innerHTML = posts.length
    ? posts.map(postRow).join('')
    : `<li class="empty">${escapeHtml(t('posts.empty'))}</li>`;
}

/* ---------- 1. Current page in the nav ---------- */
const currentPage = document.body.dataset.page;
document.querySelectorAll('.nav a').forEach((a) => {
  if (a.dataset.page === currentPage) a.setAttribute('aria-current', 'page');
});

/* ---------- 2. Home ---------- */
const featuredBox = document.getElementById('featured');
if (featuredBox) {
  // The post marked featured; if none, the newest one.
  const featured = SORTED_POSTS.find((p) => p.featured) || SORTED_POSTS[0];
  if (!featured.image) featuredBox.classList.add('no-image');
  featuredBox.innerHTML = `
    ${featured.image ? `<div class="featured-image">${imageTag(featured)}</div>` : ''}
    <div class="featured-text">
      ${categoryLabel(featured)}
      <h1><a class="title-link" href="${escapeHtml(postUrl(featured))}">${escapeHtml(featured.title)}</a></h1>
      <p>${escapeHtml(featured.summary)}</p>
      <a class="button" href="${escapeHtml(postUrl(featured))}">${escapeHtml(t('home.readPost'))}</a>
    </div>`;

  // The three newest posts other than the featured one
  const latest = SORTED_POSTS.filter((p) => p !== featured).slice(0, 3);
  document.getElementById('latest').innerHTML = latest.map((p) => `
    <article>
      ${imageTag(p)}
      ${categoryLabel(p)}
      <h3><a class="title-link" href="${escapeHtml(postUrl(p))}">${escapeHtml(p.title)}</a></h3>
      <p>${escapeHtml(p.summary)}</p>
      ${dateTag(p)}
    </article>`).join('');
}

/* ---------- 3. Writing page: category filter ---------- */
const allPostsBox = document.getElementById('all-posts');
if (allPostsBox) {
  const filter = document.getElementById('filter');
  filter.innerHTML = ['all', ...CATEGORIES]
    .map((c) => `<a href="#${c}">${escapeHtml(t('category.' + c))}</a>`).join('');

  // Show the posts that match the address, e.g. writing.html#essay
  function showPosts() {
    const chosen = location.hash.slice(1) || 'all';
    renderList(allPostsBox, SORTED_POSTS.filter((p) => chosen === 'all' || p.category === chosen));
    filter.querySelectorAll('a').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + chosen);
    });
  }

  showPosts();                                     // when the page opens
  window.addEventListener('hashchange', showPosts); // when a filter is clicked
}

/* ---------- 4. Journey page ---------- */
const journeyBox = document.getElementById('journey-posts');
if (journeyBox) {
  renderList(journeyBox, SORTED_POSTS.filter((p) => p.category === 'journey'));
}

/* ---------- 5. Books page ---------- */
const shelfBox = document.getElementById('bookshelf');
if (shelfBox) {
  // Group books by year: { 2026: [...], 2025: [...] }
  const byYear = {};
  BOOKS.forEach((b) => { (byYear[b.year] ||= []).push(b); });

  shelfBox.innerHTML = Object.keys(byYear).sort((a, b) => b - a).map((year) => {
    const books = byYear[year];
    return `
      <section class="shelf">
        <h3>${year}<small>${books.length} ${escapeHtml(t('books.unit'))}</small></h3>
        <ul>${books.map((b) => `
          <li>
            <strong>${escapeHtml(b.title)}</strong> <span class="author">· ${escapeHtml(b.author)}</span>
            ${b.note ? `<p>${escapeHtml(b.note)}</p>` : ''}
            ${b.review ? `<a class="small-link" href="posts/${escapeHtml(b.review)}">${escapeHtml(t('books.readReview'))}</a>` : ''}
          </li>`).join('')}
        </ul>
      </section>`;
  }).join('');

  renderList(document.getElementById('yearly-reviews'), SORTED_POSTS.filter((p) => p.category === 'books'));
}

/* ---------- 6. Article: more writing ---------- */
const moreBox = document.getElementById('more-posts');
if (moreBox) {
  const thisFile = moreBox.dataset.file;
  renderList(moreBox, SORTED_POSTS.filter((p) => p.file !== thisFile).slice(0, 3));
}

/* ---------- 7. Year in the footer ---------- */
document.querySelectorAll('.year').forEach((el) => (el.textContent = new Date().getFullYear()));
