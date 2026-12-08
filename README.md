# moho.me

Plain HTML, no framework. GitHub Pages serves the files in this repo as they are.

- `site/content.mjs`: all the words, dates, projects, posts and books
- `site/style.css`, `site/writing.css`, `site/personal.css`, `site/main.js`: look and behaviour, inlined into each page
- `site/build.mjs`: writes `index.html`, `writing/`, `personal/`, `404.html`, `llms.txt` and `sitemap.xml`

Build, then preview at http://localhost:4400:

    SITE_EMAIL=you@example.com node site/build.mjs
    python3 -m http.server 4400

`SITE_EMAIL` is the address shown in the footer and in `llms.txt`. Without it, both leave the address out.
