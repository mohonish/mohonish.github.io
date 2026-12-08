// Builds the site into plain HTML files. No dependencies: node site/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { me, work, projects, blog, posts, personal, more } from './content.mjs';
import { reading, read, next } from './books.mjs';

const root = new URL('../', import.meta.url);
const file = (p) => readFileSync(new URL(p, root), 'utf8');
const write = (p, s) => {
  const to = new URL(p, root);
  mkdirSync(new URL('./', to), { recursive: true });
  writeFileSync(to, s.trim() + '\n');
  console.log(String(Buffer.byteLength(s)).padStart(7), p);
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const today = new Date();
const gradients = JSON.parse(file('site/gradients.json'));
const plain = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const art = (names) => [...new Set(names)].map((n) => `.g-${n}{background-image:url(${gradients[n]})}`).join('');
const minify = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/;}/g, '}').replace(/: /g, ':').trim();
const css = minify(file('site/style.css'));
const writingCss = minify(file('site/writing.css'));
const personalCss = minify(file('site/personal.css'));
const js = file('site/main.js').replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '').trim();

const icon = {
  linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" class="line sun" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" class="line moon" aria-hidden="true"><path d="M20.5 14.2A9 9 0 1 1 9.8 3.5a7.2 7.2 0 0 0 10.7 10.7z"/></svg>',
  pin: '<svg viewBox="0 0 16 13" class="line" aria-hidden="true"><path d="M12.85 5.5c0 2.9-3 5.6-4.2 6.6a1 1 0 0 1-1.3 0c-1.2-1-4.2-3.7-4.2-6.6a4.85 4.85 0 0 1 9.7 0z"/><circle cx="8" cy="5.5" r="1.6"/></svg>',
  glass: '<svg viewBox="0 0 16 13" class="line" aria-hidden="true"><path d="M3.5.65h9M3.5 12.35h9M4.6.65v1.8c0 .55.2 1 .6 1.4L8 6.5l2.8-2.65c.4-.4.6-.85.6-1.4V.65M4.6 12.35v-1.8c0-.55.2-1 .6-1.4L8 6.5l2.8 2.65c.4.4.6.85.6 1.4v1.8"/></svg>',
  book: '<svg viewBox="0 0 16 13" class="line" aria-hidden="true"><path d="M8 2.9A2.25 2.25 0 0 0 5.75.65h-4.6v9.7H6a2 2 0 0 1 2 2 2 2 0 0 1 2-2h4.85V.65h-4.6A2.25 2.25 0 0 0 8 2.9zv9.2"/></svg>',
  out: '<svg viewBox="0 0 24 24" width="15" height="15" class="line out" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="20" height="20" class="line chevron" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>',
  pause: '<svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true"><path class="i-pause" d="M2 1h3v10H2zM7 1h3v10H7z"/><path class="i-play" d="m3 1 8 5-8 5z"/></svg>',
};

/* ---------- shared page frame ---------- */

const social = `<a href="${me.linkedin}" aria-label="LinkedIn" rel="me">${icon.linkedin}</a><a href="${me.x}" aria-label="X" rel="me">${icon.x}</a>`;

const page = ({ path, title, description, body, extraCss = '', head = '', here = '' }) => `<!doctype html>
<html lang="en" data-mode="day">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#F2F2F0">
<script>(function(d){d.classList.add('js');try{if(sessionStorage.mode==='night'){d.dataset.mode='night';document.querySelector('meta[name=theme-color]').content='#171615'}}catch(e){}})(document.documentElement)</script>
${path ? `<link rel="canonical" href="${me.url}${path}">
<meta property="og:type" content="website">
<meta property="og:url" content="${me.url}${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${me.url}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">'}
<link rel="preload" href="/assets/fonts/host-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<style>${css}${extraCss}</style>
${head}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="who" href="/"${here === 'home' ? ' aria-current="page"' : ''}><img class="on-day" src="/assets/img/avatar.webp" alt="" width="36" height="36"><img class="on-night" src="/assets/img/avatar-night.webp" alt="" width="36" height="36"><span class="on-day">${me.name}</span><span class="on-night">Nocturnal Mohonish</span></a>
<button class="switch" type="button" role="switch" aria-checked="false" aria-label="Night mode"><span class="beam"></span><span class="thumb"></span><span class="side">${icon.sun}<span>Day</span></span><span class="side">${icon.moon}<span>Night</span></span></button>
<nav aria-label="Main"><a class="text" href="/writing/"${here === 'writing' ? ' aria-current="page"' : ''}>Writing</a><a class="text" href="/personal/"${here === 'personal' ? ' aria-current="page"' : ''}>Personal</a>${social}</nav>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<nav class="pages" aria-label="Pages"><a href="/writing/">Writing</a><a href="/personal/">Personal</a></nav>
<div class="foot"><span class="mail">${me.mail}</span><p>For AI Agents | <a href="/llms.txt">llms.txt</a></p><div class="social">${social}</div></div>
</div></footer>
<script>${js}</script>
</body>
</html>`;

/* ---------- home: the two calendars ---------- */

for (const p of projects) {
  const [year, month] = p.started.split('-');
  p.dates = `${MONTHS[month - 1]} ${year}`;
}
const since = (x) => (x.site ? `Started ${x.dates}` : x.dates);
const accent = (x) => `--accent:${x.accent[0]};--ink:${x.accent[1]};--ink-sub:${x.accent[2]}`;
const tile = (x) => `<span class="tile${x.bare ? ' bare' : ''}" aria-hidden="true">${x.icon}</span>`;

const block = (x, i, style, slim) => `<li class="block${i ? '' : ' is-on'}${slim ? ' slim' : ''}" id="${x.id}" style="${style}"><button type="button"${i ? '' : ' aria-current="true"'}><span class="sr">${x.name}, ${x.line}, ${since(x)}</span></button>${tile(x)}<div class="label" aria-hidden="true"><b>${x.name}</b><span${x.short ? ' class="long"' : ''}>${x.line}</span>${x.short ? `<span class="short">${x.short}</span>` : ''}</div>${x.site ? `<a class="aside" href="https://${x.site}">${x.site}</a>` : `<span class="aside" aria-hidden="true">${x.dates}</span>`}</li>`;

const shot = (name, x) => `<div class="shot"><img src="/assets/img/${name}.webp" alt="${x.name} screenshot" width="1152" height="720" loading="lazy" decoding="async"></div>`;
const media = (x, i) => {
  const { logo, shots, video } = x.media;
  const open = `<div class="media${i ? '' : ' is-on'}${logo ? ` logo g-${logo}` : ''}"${logo ? '' : ` style="background-color:${x.accent[0]}"`}>`;
  if (logo) return `${open}${tile(x)}</div>`;
  if (video) return `${open}<div class="shot"><video src="/assets/img/${video}.mp4" poster="/assets/img/${video}.webp" muted loop playsinline preload="none"></video></div><button class="pause" type="button" aria-label="Pause">${icon.pause}</button></div>`;
  if (shots.length === 1) return `${open}${shot(shots[0], x)}</div>`;
  return `${open}<div class="slides">${shots.map((s) => `<div class="slide">${shot(s, x)}</div>`).join('')}</div><div class="thumbs">${shots.map((s, n) => `<button type="button" aria-label="Image ${n + 1} of ${shots.length}"${n ? '' : ' aria-current="true"'}><img src="/assets/img/${s}.webp" alt="" width="68" height="46" loading="lazy" decoding="async"></button>`).join('')}</div></div>`;
};

const caption = (x, i) => `<div class="cap${i ? '' : ' is-on'}"><div><h2>${x.name}</h2><p>${x.about}</p></div><div class="meta">${x.site ? `<a href="https://${x.site}">${x.site}</a>` : x.role ? `<span>${x.role}</span>` : ''}<span class="when">${since(x)}</span></div>${x.did ? `<ul>${x.did.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}</div>`;

const life = (mode, label, items, first, calendar) => `<section class="life on-${mode} wrap" aria-label="${label}"${items[0].accent ? ` style="${accent(items[0])}"` : ''}>
<div class="scrim"></div>
<div class="preview"><button class="bar" type="button" aria-expanded="false">${tile(items[0])}<span class="txt"><b>${items[0].name}</b><span>${since(items[0])}</span></span>${icon.up}</button><div class="card"><div class="frame">${items.map(media).join('')}</div><div class="caps">${items.map(caption).join('')}</div></div></div>
<div class="cal ${mode}"><div class="marker" aria-hidden="true"><span>${first}</span></div>${calendar}</div>
</section>`;

// Day: true to scale, 100px a year. The years before 2015 are folded to 34px each.
const YEAR = 100, FOLDED = 34, FOLD = 2015;
const at = (ym) => { const [y, m] = ym.split('-').map(Number); return y + (m - 1) / 12; };
const now = today.getFullYear() + today.getMonth() / 12 + today.getDate() / 365;
const y = (t) => Math.round(t >= FOLD ? (now - t) * YEAR : (now - FOLD) * YEAR + (FOLD - t) * FOLDED);
const firstYear = Math.floor(at(work.at(-1).from));

let ticks = '<i data-tick="Now" style="top:0"></i>';
for (let yr = Math.floor(now) - 1; yr >= firstYear; yr--) ticks += `<i data-tick="${yr}" style="top:${y(yr + 1)}px"${yr < FOLD ? ' class="tight"' : ''}><span>${yr}</span></i>`;
const dayCal = `<div class="ticks" aria-hidden="true">${ticks}</div><ol style="height:${y(firstYear)}px">${work.map((x, i) => {
  const top = x.to ? y(at(x.to)) + 2 : 0;
  const end = y(at(x.from)) - (i === work.length - 1 ? 0 : 2);
  return block(x, i, `top:${top}px;height:${end - top}px`, end - top < 72);
}).join('')}</ol>`;

// Night: a row for each month, only as tall as what started in it. Empty years fold to one line.
const rows = [];
const newest = Number(projects[0].started.slice(0, 4)), oldest = Number(projects.at(-1).started.slice(0, 4));
for (let yr = newest; yr >= oldest; yr--) {
  const started = (m) => projects.filter((p) => p.started === `${yr}-${String(m).padStart(2, '0')}`);
  const busy = MONTHS.map((_, i) => i + 1).filter((m) => started(m).length);
  if (!busy.length) { rows.push({ tick: yr, label: `<span>${yr}</span>`, year: true, items: [] }); continue; }
  for (let m = busy.at(-1); m >= (yr === oldest ? busy[0] : 1); m--) {
    const head = m === busy.at(-1), name = MONTHS[m - 1];
    rows.push({ tick: name, label: head ? `<b><span>${yr}</span></b>${yr === newest ? '' : `<span>${name}</span>`}` : `<span>${name}</span>`, year: head, items: started(m) });
  }
}
const nightCal = rows.map((r) => `<div class="row${r.items.length ? ' full' : ''}${r.year ? ' year' : ''}"><i data-tick="${r.tick}" aria-hidden="true">${r.label}</i>${r.items.length ? `<ol>${r.items.map((p) => block(p, projects.indexOf(p), `--rest:${p.rest[0]};--rest-sub:${p.rest[1]};${accent(p)}`)).join('')}</ol>` : ''}</div>`).join('');

/* ---------- home: the rest ---------- */

const when = (date) => {
  const [yy, mm, dd] = date.split('-').map(Number);
  return `<time datetime="${date}">${dd} ${MONTHS[mm - 1]} ${yy}</time>`;
};
const link = (p) => `${blog}/${p.slug}/`;
const [latest, ...earlier] = posts;
const counter = (li, words, date) => {
  const [yy, mm, dd] = date.split('-').map(Number);
  const months = (today.getFullYear() - yy) * 12 + today.getMonth() + 1 - mm - (today.getDate() < dd);
  const parts = [[Math.floor(months / 12), 'year'], [months % 12, 'month'], [Math.floor((today - new Date(yy, mm - 1 + months, dd)) / 864e5), 'day']];
  return `<li class="${li}">${icon.glass}<span class="age" data-since="${date}">${words} for <span>${parts.map(([n, unit]) => `<b>${n}</b> ${unit}${n === 1 ? '' : 's'}`).join(', ')}</span></span></li>`;
};

const home = `<section class="intro wrap">
<h1><span class="on-day">${me.day}</span><span class="on-night">${me.night}</span></h1>
<ul class="facts"><li>${icon.pin}<span id="clock">Vancouver, Canada</span></li>${counter('on-day', 'Shipping software', me.shippingSince)}${counter('on-night', 'Hacking on side projects', me.hackingSince)}${reading.length ? `<li>${icon.book}<span>Now reading <a href="/personal/#bookshelf">${reading[0].title}</a> by ${reading[0].writer}</span></li>` : ''}</ul>
</section>
${life('day', 'Work', work, 'Now', dayCal)}
${life('night', 'Side projects', projects, rows[0].tick, nightCal)}`;

/* ---------- writing ---------- */

const readMore = `<p>Read more on <a class="go" href="${blog}/">Sufficiently Advanced${icon.out}</a></p>`;
const writing = `<section class="writing">
<div class="head"><h1>Writing</h1>${readMore}</div>
<a class="lead" href="${link(latest)}"><span class="pic"><img src="/assets/img/post-1.webp" srcset="/assets/img/post-1-s.webp 720w,/assets/img/post-1.webp 1280w" sizes="(min-width:840px) 760px,92vw" alt="" width="1280" height="645" fetchpriority="high"></span><span class="t"><span><b>${latest.title}</b><span>${latest.about}</span></span>${when(latest.date)}</span></a>
<ul class="more">${earlier.map((p, i) => `<li><a href="${link(p)}"><span class="pic"><img src="/assets/img/post-${i + 2}.webp" alt="" width="200" height="106" loading="lazy" decoding="async"></span><b>${p.title}</b>${when(p.date)}</a></li>`).join('')}</ul>
${readMore}
</section>`;

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: me.name, url: `${me.url}/`, image: `${me.url}/assets/img/og.png`,
  jobTitle: 'Senior Software Engineer', worksFor: { '@type': 'Organization', name: 'Adobe' },
  address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressCountry: 'CA' },
  alumniOf: work.filter((w) => w.school).map((w) => ({ '@type': 'CollegeOrUniversity', name: w.name })),
  sameAs: [me.linkedin, me.x, `${blog}/`],
};

/* ---------- personal ---------- */

const spine = (b) => `<li class="book f-${b.face}" style="--w:${b.w};--h:${b.h};--s:${b.size};--t:${b.track || 0}em;color:${b.ink};background:linear-gradient(90deg,#0000002b,#ffffff30 12%,#fff0 40%,#00000024),${b.bg}"><span${b.caps ? ' class="upper"' : b.lower ? ' class="lower"' : ''}>${b.lines || b.title}</span>${b.author ? `<small${b.byCaps ? ' class="upper"' : ''} style="color:${b.by}">${b.author}</small>` : ''}${b.mark || ''}</li>`;
const cover = (b) => {
  const c = b.cover || { title: b.ink, by: b.by };
  return `<li><span class="sr">${b.title} by ${b.writer}</span><div class="cover f-${b.face}" aria-hidden="true" style="background:${b.bg};color:${c.title}">${c.art || ''}<b${b.caps ? ' class="upper"' : ''} style="--s:${Math.min(34, Math.floor(180 / Math.max(...b.title.split(' ').map((w) => w.length))))};--t:${b.track || 0}em">${b.title}</b>${c.sub ? `<em class="upper" style="color:${c.by}">${c.sub}</em>` : ''}<small style="color:${c.by}">${b.writer}</small></div></li>`;
};
// The shelf is 760 wide. A longer list shrinks a little to fit, and past that it scrolls.
const wide = [...read, ...next].reduce((sum, b) => sum + b.w + 2, 0) + reading.length * 182 + 36;
const fit = Math.max(.85, Math.min(1, 760 / wide));
const { photo } = personal;

const personalBody = `<article class="me">
<h1 class="sr">About ${me.name}</h1>
<div class="photo"><img src="/assets/img/${photo.src}.webp" srcset="/assets/img/${photo.src}-s.webp 800w,/assets/img/${photo.src}.webp 1520w" sizes="(min-width:522px) 480px,92vw" alt="${photo.alt}" width="1520" height="1140" fetchpriority="high"></div>
<p class="about">${personal.about}</p>
<h2 id="bookshelf">Bookshelf</h2>
<div class="shelf${wide * fit > 761 ? ' long' : ''}" style="--fit:${fit.toFixed(3)}" tabindex="0" role="group" aria-label="Bookshelf"><div class="board">
${[['Read', read, spine], ['Reading now', reading, cover], ['Up next', next, spine]].filter(([, books]) => books.length).map(([name, books, draw]) => `<section${draw === cover ? ' class="now"' : ''}><ul>${books.map(draw).join('')}</ul><h3>${name}</h3></section>`).join('\n')}
</div></div>
</article>`;

/* ---------- write everything ---------- */

write('index.html', page({ path: '/', here: 'home', title: `${me.name}, senior software engineer at Adobe`, description: me.description, body: home, extraCss: art([...work, ...projects].map((x) => x.media.logo).filter(Boolean)), head: `<script type="application/ld+json">${JSON.stringify(person)}</script>\n` }));
write('writing/index.html', page({ path: '/writing/', here: 'writing', title: `Writing, ${me.name}`, description: `Essays by ${me.name} on how technology works, from the blog Sufficiently Advanced.`, body: writing, extraCss: writingCss }));
write('personal/index.html', page({ path: '/personal/', here: 'personal', title: `Personal, ${me.name}`, description: `Life outside work, and what ${me.name} is reading.`, body: personalBody, extraCss: personalCss }));
write('404.html', page({ title: 'Page not found', description: 'This page does not exist.', body: '<section class="intro wrap lost"><h1>Nothing here, day or night.</h1><p><a class="go" href="/">Go to the home page</a></p></section>' }));
write('about/index.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>${me.name}</title><link rel="canonical" href="${me.url}/"><meta http-equiv="refresh" content="0;url=/"><a href="/">${me.name}</a></html>`);

// For an agent answering someone's question about Mohonish: the site plus the rest of the résumé, on one page. The blog gets a link, not its posts.
const bullets = (list) => list.map((x) => `- ${x}`).join('\n');
const span = (w) => w.dates.replace(/to now$/, 'to present');
const job = (w) => `### ${w.full}: ${w.line.startsWith(w.role) ? w.line : `${w.role}, ${w.line[0].toLowerCase()}${w.line.slice(1)}`}\n\n${span(w)}. ${w.place}.\n\n${bullets(w.did || [w.about])}`;
const school = (w) => `### ${w.full}\n\n${w.degree}. ${span(w)}.${w.did ? `\n\n${bullets(w.did)}` : ''}`;
const shelf = (name, books) => books.length ? `### ${name}\n\n${bullets(books.map((b) => b.writer ? `${b.title} by ${b.writer}` : b.title))}\n\n` : '';
write('llms.txt', `# ${me.name}

> ${me.name} (Moho) is a senior software engineer at Adobe, based in Vancouver, Canada, who builds tasteful software at the intersection of creativity and AI.

This is ${me.url} on a single page, in plain text, for AI agents. Where it says "I" or "my", that is Mohonish. Updated ${today.getDate()} ${MONTHS[today.getMonth()]} ${today.getFullYear()}.

## At a glance

- Now: ${work[0].line} at Adobe. ${work[0].about}
- Shipping software professionally since June 2015, and hacking on side projects since 2009.
- Lives in Vancouver, Canada.
${reading.length ? `- Reading now: ${reading.map((b) => b.title + (b.writer ? ` by ${b.writer}` : '')).join(', ')}.\n` : ''}
## Work

${work.filter((w) => !w.school).map(job).join('\n\n')}

## Education

${work.filter((w) => w.school).map(school).join('\n\n')}

## Awards

${bullets(more.awards)}

## Skills

${bullets(more.skills)}

## Side projects

${projects.map((p) => `- [${p.name}](https://${p.site}): ${p.about} Started ${p.dates}.`).join('\n')}

## Writing

[Sufficiently Advanced](${blog}) is Mohonish's blog and weekly newsletter. It takes apart AI products, startups and technology trends, and explains how they work in plain English.

## Personal

${personal.about}

## Bookshelf

${shelf('Reading now', reading)}${shelf('Read', read)}${shelf('Up next', next)}## Contact

- Email: ${me.mail}
- [LinkedIn](${me.linkedin})
- [X](${me.x})`.replace(/’/g, "'"));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${me.url}/</loc></url><url><loc>${me.url}/writing/</loc></url><url><loc>${me.url}/personal/</loc></url></urlset>`);
