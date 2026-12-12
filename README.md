# zullwakes.com

The personal website of Zull Wakes: career journey, writing, and book notes.
Live at **https://zullwakes.com**.

Built with plain **HTML, CSS, and JavaScript**. No framework, no build step,
nothing to install. Open `index.html` in a browser (or use VS Code's Live Server)
and the site runs.

> Panduan lengkap berbahasa Indonesia: [docs/PANDUAN-id.md](docs/PANDUAN-id.md)

## Structure

```
index.html          Home (featured post, four "Explore" cards, latest posts)
journey.html        Career timeline + posts about work
writing.html        All posts + category filter
books.html          Yearly reviews + bookshelf by year
about.html          About / "Meet Zull", with a "Now" section
posts/              One HTML file per post
images/             Photos (optional)
css/style.css       All styles (colours, type, layout)
js/i18n.js          Interface text dictionary (ID/EN) + language buttons
js/theme.js         Dark/light mode (button in the header)
js/posts-data.js    List of posts and categories
js/books-data.js    List of books read (for the Books page)
js/main.js          Builds page content from the data: lists, filter, bookshelf
CNAME               Custom domain for GitHub Pages (do not delete)
docs/               Documentation
```

Folders starting with `~` (backups, references, previews) are private and
excluded by `.gitignore`.

## How it works

1. **HTML** is the skeleton. Some parts are left empty on purpose, such as
   `<div id="latest"></div>`.
2. **CSS** (`css/style.css`) handles the look. Colours are variables at the top
   (`--bg`, `--ink`, `--accent`, ...). Every colour is written as
   `light-dark(light, dark)`, so dark mode is just a different `color-scheme`.
3. **JavaScript** fills in the empty parts:
   - `posts-data.js` and `books-data.js` hold the data.
   - `main.js` reads that data and builds each section with `innerHTML`. It looks
     elements up by `id`, so home-page code only runs on the home page.
4. **Category filter** uses the part of the address after `#`:
   `writing.html#essay` shows the Essay category.

Script order at the bottom of each page matters: data first, then `main.js`.
`i18n.js` and `theme.js` load in `<head>` so the language and theme are set
before the page appears.

## Languages (ID / EN)

All interface text lives in the `I18N` object in `js/i18n.js`. Post content is
not translated.

- In HTML, translatable text is marked `data-i18n="key"`,
  e.g. `<a data-i18n="nav.books">Buku</a>`.
- In JavaScript, text is read with `t('key')`, e.g. `t('home.readPost')`.
- The choice is saved in `localStorage` under `lang`.

**Rename a section:** change its value in `I18N`; no HTML edits needed.
**Add a language** (Korean, Japanese, Chinese...): copy the `en: { ... }` block,
rename it to `ko` / `ja` / `zh`, and translate the values. Its button appears
automatically.

## Adding a post

1. Copy a file in `posts/`, e.g. to `posts/new-post.html`.
2. In the new file, update `<title>`, the category label, title, summary, date,
   the content inside `<div class="prose">`, and `data-file="new-post.html"`.
3. Add an object at the top of `POSTS` in `js/posts-data.js`:

```js
{
  title: 'Post title',
  summary: 'One or two sentences.',
  date: '2026-12-20',
  category: 'essay',     // journey, essay, notes, or books
  file: 'new-post.html',
},
```

Posts with category `journey` also appear on the Journey page; `books` posts
appear on the Books page as yearly reviews. Add `featured: true` to show a post
large on the home page.

## Adding a book

Add a line to `BOOKS` in `js/books-data.js`:

```js
{ title: 'Book title', author: 'Author name', year: 2026, note: 'Short impression.' },
```

## Publishing

The site is hosted on GitHub Pages (branch `main`, folder `/ (root)`) with the
custom domain `zullwakes.com` (DNS at Cloudflare). To publish a change:

```
git pull
git add .
git commit -m "Describe the change"
git push
```

The live site updates about a minute after the push.
