(() => {
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 899px)');
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const smooth = () => (calm.matches ? 'instant' : 'smooth');
const mark = (list, i) => list.forEach((el, n) => (n === i ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current')));

// A calendar with its preview, told in chapters. Both stay pinned while the marker travels down through time;
// every block gets its own stretch of scroll, and the page only moves on after the last one.
function calendar(el) {
  const cal = $('.cal', el), marker = $('.marker', el), pill = $('span', marker);
  const blocks = $$('.block', el), buttons = blocks.map((b) => b.firstElementChild);
  const media = $$('.media', el), caps = $$('.cap', el), ticks = $$('[data-tick]', cal);
  const names = $$('[data-tick] span', cal);
  const preview = $('.preview', el), bar = $('.bar', el), scrim = $('.scrim', el);
  const crisp = (n) => Math.round(n * devicePixelRatio) / devicePixelRatio;
  let on = 0, goal = -1, timer, g;

  function measure() {
    if (!el.offsetParent) return (g = null);
    const top = cal.getBoundingClientRect().top;
    const from = (n) => n.getBoundingClientRect().top - top;
    const full = cal.lastElementChild.getBoundingClientRect().bottom - top;
    const line = parseFloat(getComputedStyle(cal).top);
    const view = root.clientHeight;
    // The story ends with the footer at the bottom of the window; on phones, with the calendar resting on the sheet.
    const footer = $('footer').offsetHeight;
    const tall = narrow.matches ? Math.min(full, Math.max(160, view - line - 96)) : Math.max(preview.offsetHeight, Math.min(full, view - line - footer - 106));
    const shift = Math.max(0, full - tall);
    // Where the marker is at the start of each chapter, and at the very end
    const last = blocks.at(-1), knots = [...blocks.map(from), from(last) + Math.min(64, last.offsetHeight * .6)];
    knots[0] = 0;
    const ratio = shift / knots.at(-1), beat = narrow.matches ? clamp(view * .17, 110, 160) : clamp(view * .21, 150, 240);
    const starts = [0];
    blocks.forEach((_, i) => starts.push(starts[i] + Math.max(beat, (knots[i + 1] - knots[i]) * ratio)));
    cal.style.height = `${tall}px`;
    el.style.marginBottom = `${Math.max(narrow.matches ? 56 : 106, view - line - tall - footer)}px`;
    el.style.height = `${tall + starts.at(-1)}px`;
    g = { begin: el.getBoundingClientRect().top + scrollY - line, knots, starts, ratio, names: names.map((n) => from(n) + n.offsetHeight / 2), ticks: ticks.map((t) => ({ top: from(t.closest('.row') || t), name: t.dataset.tick })) };
    update();
  }

  function update() {
    if (!g) return;
    const end = g.starts.at(-1), s = clamp(scrollY - g.begin, 0, end);
    const i = Math.min(blocks.length - 1, g.starts.findLastIndex((n) => n <= s + .5));
    const at = g.knots[i] + (g.knots[i + 1] - g.knots[i]) * clamp((s - g.starts[i]) / (g.starts[i + 1] - g.starts[i]), 0, 1);
    cal.style.transform = `translateY(${-crisp(at * g.ratio)}px)`;
    marker.style.transform = `translateY(${crisp(at)}px)`;
    const name = g.ticks.findLast((t) => t.top <= at + 1)?.name ?? g.ticks[0].name;
    if (pill.textContent !== name) pill.textContent = name;
    g.names.forEach((y, k) => names[k].classList.toggle('is-under', Math.abs(y - at) < 23 || names[k].textContent === name));
    show(goal < 0 ? i : goal);
    preview.classList.toggle('is-away', !isOpen() && scrollY > g.begin + end + 24);
  }

  function show(i) {
    if (i === on) return;
    el.style.setProperty('--way', i > on ? 1 : -1);
    on = i;
    [blocks, media, caps].forEach((list) => list.forEach((n, k) => n.classList.toggle('is-on', k === i)));
    mark(buttons, i);
    ['--accent', '--ink', '--ink-sub'].forEach((v) => el.style.setProperty(v, blocks[i].style.getPropertyValue(v)));
    $('.tile', bar).replaceWith($('.tile', blocks[i]).cloneNode(true));
    $('b', bar).textContent = $('h2', caps[i]).textContent;
    $('.txt > span', bar).textContent = $('.when', caps[i]).textContent;
    bar.classList.remove('is-new');
    if (narrow.matches) { void bar.offsetWidth; bar.classList.add('is-new'); }
    $$('video', el).forEach((v) => play(v, media[i].contains(v)));
  }

  // While the page scrolls itself to a block, hold that block instead of flicking through the ones it passes.
  function go(i) {
    if (i === on) return;
    const y = g.begin + (i && g.starts[i] + (g.starts[i + 1] - g.starts[i]) * .35);
    goal = i;
    show(i);
    clearTimeout(timer);
    timer = setTimeout(release, 1500);
    scrollTo({ top: y, behavior: smooth() });
  }
  function release() { clearTimeout(timer); if (goal >= 0) { goal = -1; update(); } }

  buttons.forEach((b, i) => b.addEventListener('click', () => { go(i); if (narrow.matches) open(true); }));
  blocks.forEach((b, i) => b.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) go(i); }));
  addEventListener('scrollend', release);
  ['wheel', 'touchmove'].forEach((e) => addEventListener(e, release, { passive: true }));

  // The sheet on phones: tap it, or drag it by its bar.
  const isOpen = () => preview.classList.contains('is-open');
  function open(yes) {
    preview.classList.toggle('is-open', yes);
    scrim.classList.toggle('is-on', yes);
    bar.setAttribute('aria-expanded', yes);
    update();
  }
  let drag = null, dragged = false;
  bar.addEventListener('pointerdown', (e) => {
    dragged = false;
    drag = { y: e.clientY, last: e.clientY, t: e.timeStamp, v: 0, from: isOpen() ? 1 : 0, room: preview.offsetHeight - 68 };
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (!dragged && Math.abs(dy) < 6) return;
    dragged = true;
    drag.v = (e.clientY - drag.last) / Math.max(1, e.timeStamp - drag.t);
    drag.last = e.clientY; drag.t = e.timeStamp;
    drag.p = clamp(drag.from - dy / drag.room, 0, 1);
    preview.classList.add('is-dragged');
    preview.style.setProperty('--p', drag.p);
  });
  ['pointerup', 'pointercancel'].forEach((name) => bar.addEventListener(name, (e) => {
    if (drag && dragged) {
      if (e.timeStamp - drag.t > 80) drag.v = 0;
      preview.classList.remove('is-dragged');
      void preview.offsetWidth;
      preview.style.removeProperty('--p');
      open(Math.abs(drag.v) > .35 ? drag.v < 0 : drag.p > .5);
    }
    drag = null;
  }));
  bar.addEventListener('click', () => { if (!dragged) open(!isOpen()); dragged = false; });
  ['click', 'wheel', 'touchmove'].forEach((e) => scrim.addEventListener(e, () => open(false), { passive: true }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { open(false); bar.focus(); } });
  narrow.addEventListener('change', () => open(false));

  return { measure, update, close: () => open(false) };
}

const calendars = $$('.life').map(calendar);
const measure = () => calendars.forEach((c) => c.measure());
let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; calendars.forEach((c) => c.update()); });
}, { passive: true });
if (calendars.length) { const watch = new ResizeObserver(measure); [document.body, ...$$('.preview'), ...$$('.intro')].forEach((n) => watch.observe(n)); measure(); addEventListener('resize', measure); }

// Day and night
const flip = $('.switch'), tint = $('meta[name=theme-color]');
const isNight = () => root.dataset.mode === 'night';
const sync = () => { flip.setAttribute('aria-checked', isNight()); tint.content = isNight() ? '#171615' : '#F2F2F0'; };
let turn = 0;
function setMode(mode) {
  const apply = () => {
    root.dataset.mode = mode;
    measure();
    try { sessionStorage.mode = mode; } catch {}
    sync();
    // The other calendar starts from its top
    if (calendars.length) scrollTo({ top: 0, behavior: 'instant' });
    calendars.forEach((c) => c.close());
    measure();
  };
  if (!document.startViewTransition || calm.matches) return apply();
  const mine = ++turn;
  root.classList.remove('dusk', 'dawn');
  root.classList.add(mode === 'night' ? 'dusk' : 'dawn');
  document.startViewTransition(apply).finished.finally(() => { if (mine === turn) root.classList.remove('dusk', 'dawn'); });
}
flip.addEventListener('click', () => setMode(isNight() ? 'day' : 'night'));
addEventListener('pageshow', (e) => { if (e.persisted) { try { root.dataset.mode = sessionStorage.mode || 'day'; } catch {} sync(); measure(); } });
sync();

// Carousels
$$('.slides').forEach((s) => {
  const thumbs = $$('button', s.nextElementSibling);
  thumbs.forEach((t, i) => t.addEventListener('click', () => s.scrollTo({ left: i * s.clientWidth, behavior: smooth() })));
  s.addEventListener('scroll', () => mark(thumbs, Math.round(s.scrollLeft / s.clientWidth)), { passive: true });
});

// Looping clips play only while they are on show, and stay paused once someone pauses them
function play(v, yes) { if (yes && !calm.matches && !v.dataset.held) v.play().catch(() => {}); else v.pause(); }
$$('.pause').forEach((b) => {
  const v = $('video', b.parentElement);
  const paint = () => { b.classList.toggle('paused', v.paused); b.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'); };
  b.addEventListener('click', () => { if (v.paused) { delete v.dataset.held; v.play(); } else { v.dataset.held = 1; v.pause(); } });
  v.addEventListener('play', paint); v.addEventListener('pause', paint); paint();
});

// Small live facts
const clock = $('#clock'), days = $('#days');
if (clock) {
  const time = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Vancouver', hour: 'numeric', minute: '2-digit' });
  const tick = () => { clock.textContent = `Vancouver, where it’s ${time.format(new Date())}`; setTimeout(tick, 60100 - (Date.now() % 60000)); };
  tick();
  days.textContent = Math.floor((Date.now() - new Date(days.dataset.since)) / 864e5).toLocaleString('en-US');
}

// The book being read fills up the first time it is seen, and the shelf opens on it
const cover = $('.cover');
if (cover) {
  const shelf = $('.shelf');
  shelf.scrollLeft = cover.offsetLeft + cover.parentElement.offsetLeft + cover.offsetWidth / 2 - shelf.clientWidth / 2;
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { cover.classList.add('is-seen'); o.disconnect(); } }, { threshold: .6 }).observe(cover);
}
})();
