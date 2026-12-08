# moho.me

The personal site of Mohonish Chakraborty, live at [moho.me](https://moho.me).

- **Day mode** shows work, **night mode** shows side projects. The switch in the header flips between them.
- **Writing** (`/writing/`) lists recent essays from [Sufficiently Advanced](https://sufficientlyadvanced.blog).
- **Personal** (`/personal/`) has a photo, a short bio and a bookshelf.
- **llms.txt** (`/llms.txt`) is the plain-text version for AI agents.

It's plain HTML, CSS and JavaScript with no framework and nothing to install. A small script turns the content files into finished pages, and GitHub Pages serves them from the `master` branch.

## Update the bookshelf

Edit [`books.txt`](books.txt), right on github.com if you like. One book per line, written as `Title by Author`, under "Reading now", "Read" or "Up next". Move a line to another heading when you start or finish a book.

Once the change is on `master`, the site rebuilds and publishes itself in a minute or two. "Now reading" on the home page comes from the same file.

New books get a plain spine. To design one, add it to `site/books.mjs`.

## Update anything else

You need [Node.js](https://nodejs.org) 18 or newer.

1. Edit the content in `site/content.mjs`.
2. Build the pages:

       node site/build.mjs

3. Preview at http://localhost:4400:

       python3 -m http.server 4400

4. Commit everything, including the built pages, and push to `master`. The site updates in a minute or two.

Don't edit the built files by hand (`index.html`, `404.html`, `about/`, `personal/`, `writing/`, `llms.txt`, `sitemap.xml`). The next build overwrites them.

### Common changes

| To change | Edit |
| --- | --- |
| Intro lines, email, social links | `me` in `site/content.mjs` |
| A job or school, and its bullets | `work` in `site/content.mjs` |
| A side project | `projects` in `site/content.mjs` |
| Essays on the Writing page | `posts` in `site/content.mjs`, newest first. Images are `assets/img/post-1.webp`, `post-2.webp` and so on, in the same order |
| Bio and photo on the Personal page | `personal` in `site/content.mjs` |
| Awards and skills (only in `llms.txt`) | `more` in `site/content.mjs` |

## What's where

| Path | What it is |
| --- | --- |
| `books.txt` | The bookshelf list |
| `site/content.mjs` | All the other words, dates and links |
| `site/books.mjs` | What each book's spine looks like |
| `site/build.mjs` | The script that writes the pages |
| `site/*.css`, `site/main.js` | Design and interactions, built into each page |
| `assets/` | Images and fonts (font licences are in `assets/fonts/LICENSES.txt`) |
| `.github/workflows/books.yml` | Rebuilds the site when `books.txt` changes |
