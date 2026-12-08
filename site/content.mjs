// Everything the site says lives here. Edit, then run: node site/build.mjs

const cap = '<svg viewBox="0 0 24 24" width="22" height="22" class="line"><path d="M12 4.5 1.8 9.5 12 14.5l10.2-5zM22 9.7v6M6 11.8v4.7c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.7"/></svg>';
const adobe = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#D8281C" d="m13.966 22.624-1.69-4.281H8.122l3.892-9.144 5.662 13.425zM8.884 1.376H0v21.248zm15.116 0h-8.884L24 22.624Z"/></svg>';
const oracle = '<svg viewBox="0 0 24 24" width="25" height="25"><path fill="#C2412F" d="M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z"/></svg>';

export const me = {
  name: 'Mohonish Chakraborty',
  url: 'https://moho.me',
  email: process.env.SITE_EMAIL || '', // footer and llms.txt leave it out when this is not set
  linkedin: 'https://www.linkedin.com/in/mohonish/',
  x: 'https://x.com/mohonishc',
  description: 'Mohonish Chakraborty is a senior software engineer at Adobe in Vancouver, building tasteful software at the intersection of creativity and AI.',
  day: 'Senior software engineer at Adobe. <br>Building tasteful software at the intersection of creativity and AI.',
  night: 'Often found building fun software <br>deep into the night.',
  shippingSince: '2015-06-01',
};

// media: { logo } shows the tile on a gradient. { shots: ['name'] } shows one screenshot,
// several shots make a carousel. { video: 'name' } loops assets/img/name.mp4 over name.webp.
export const work = [
  { id: 'adobe', name: 'Adobe', from: '2026-01', to: null, dates: 'Jan 2026 to now', icon: adobe,
    line: 'Senior Software Engineer, AI Foundations', short: 'Senior Engineer, AI Foundations',
    role: 'Senior Software Engineer', about: 'Building the layer that connects Adobe Express to Acrobat, OpenAI, Anthropic and more.', media: { logo: 'adobe' } },
  { id: 'adobe-express', name: 'Adobe', from: '2022-08', to: '2026-01', dates: 'Aug 2022 to Jan 2026', icon: adobe,
    line: 'Software Engineer, Adobe Express', role: 'Software Engineer', about: 'Adobe Express', media: { logo: 'adobe' } },
  { id: 'oracle', name: 'Oracle Cloud', from: '2021-01', to: '2022-08', dates: 'Jan 2021 to Aug 2022', icon: oracle,
    line: 'Security and artifact services', about: 'Security and artifact services', media: { logo: 'oracle' } },
  { id: 'cmu', school: true, name: 'Carnegie Mellon', from: '2019-08', to: '2021-01', dates: 'Aug 2019 to Dec 2020', icon: cap,
    line: 'Master’s in Software Engineering, Class of 2020', short: 'Master’s in Software Engineering',
    role: 'Master’s degree', about: 'Built ground control software for MoonRanger, a rover designed to look for water at the Moon’s south pole.', media: { logo: 'cmu' } },
  { id: 'myntra', name: 'Myntra', from: '2017-05', to: '2019-08', dates: 'May 2017 to Jul 2019', icon: 'M',
    line: 'Senior Software Engineer for India’s largest fashion e-commerce platform', short: 'Senior Software Engineer',
    role: 'Senior Software Engineer', about: 'India’s largest fashion e-commerce platform', media: { logo: 'myntra' } },
  { id: 'freecharge', name: 'Freecharge', from: '2016-09', to: '2017-05', dates: 'Sep 2016 to May 2017', icon: 'F',
    line: 'iOS Engineer at India’s then-largest digital payments platform', short: 'iOS Engineer',
    role: 'iOS Engineer', about: 'India’s then-largest digital payments platform', media: { logo: 'freecharge' } },
  { id: 'codebrahma', name: 'Codebrahma', from: '2015-06', to: '2016-09', dates: 'Jun 2015 to Sep 2016', icon: 'C',
    line: 'Employee #12, building MVPs for startups', role: 'Employee #12', about: 'Building MVPs for startups', media: { logo: 'codebrahma' } },
  { id: 'wbut', school: true, name: 'West Bengal University of Technology', from: '2011-01', to: '2015-06', dates: '2011 to 2015', icon: cap,
    line: 'Bachelor’s in Computer Science', role: 'Bachelor’s degree', about: 'Computer Science', media: { logo: 'wbut' } },
];

// rest: the block's quiet colour and its small text. accent: the colour when selected, with its two ink colours.
export const projects = [
  { id: 'underline', name: 'Underline', started: '2026-09', site: 'underline.sh', bare: true,
    icon: '<img src="/assets/img/icon-underline.webp" alt="" width="40" height="40" style="filter:saturate(.4)">',
    line: 'Point at anything in your product to understand it', short: 'Understand your product by pointing',
    about: 'Open your product and point at anything to see how it works, how it’s doing and what changed.',
    rest: ['#2F3028', '#ABAC97'], accent: ['#B7B899', '#25261A', '#41432D'], media: { logo: 'underline' } },
  { id: 'sufficiently-advanced', name: 'Sufficiently Advanced', started: '2026-07', site: 'sufficientlyadvanced.blog',
    icon: '<svg viewBox="0 0 24 24" width="24" height="24"><path stroke="#C4554C" stroke-width="4.5" d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/></svg>',
    line: 'Essays on how technology works', about: 'Essays on how technology works.',
    rest: ['#382D2B', '#B3A8A3'], accent: ['#C6ABA3', '#2E1F1B', '#50382F'], media: { shots: ['sufficiently-advanced'] } },
  { id: 'everdraft', name: 'Everdraft', started: '2026-07', site: 'everdraft.co',
    icon: '<svg viewBox="10 22 80 56" width="27" height="20"><path fill="none" stroke="#1E2829" stroke-width="7.5" stroke-linecap="round" d="M15 67.5H38M62 67.5H85M25.25 42.75 41.51 59.01M50 32.5V55.5M74.75 42.75 58.49 59.01"/></svg>',
    line: 'AI writing studio', about: 'An AI writing studio that turns your thoughts and conversations into posts that sound like you.',
    rest: ['#2A3434', '#A3AEAD'], accent: ['#A6B9B9', '#1E2829', '#37494A'], media: { shots: ['everdraft-1', 'everdraft-2', 'everdraft-3'] } },
  { id: 'sonarlight', name: 'SonarLight', started: '2026-06', site: 'sonarlight.com',
    icon: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="#24211E" stroke-width="2" stroke-linecap="round" d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"/></svg>',
    line: 'Direct an AI voice like you’d direct an actor', short: 'Direct an AI voice like an actor', about: 'Direct an AI voice like you’d direct an actor.',
    rest: ['#2E2C33', '#ABA7B3'], accent: ['#B3AFBD', '#24222B', '#42404C'], media: { shots: ['sonarlight'] } },
  { id: 'epistemic', name: 'Epistemic', started: '2026-02', site: 'epistemic.trading', bare: true,
    icon: '<img src="/assets/img/icon-epistemic.webp" alt="" width="40" height="40" style="filter:saturate(.6)">',
    line: 'An AI news anchor for the stock market', short: 'AI news anchor for the stock market', about: 'An AI news anchor for the stock market.',
    rest: ['#28313A', '#A2ACB6'], accent: ['#A7B5C1', '#1C262F', '#37444F'], media: { shots: ['epistemic'] } },
  { id: 'brownbag', name: 'Brownbag', started: '2023-06', site: 'brownbag.org',
    icon: '<svg viewBox="0 0 25 30" width="20" height="24"><path fill="#24211E" d="M13.66 17.34h-2.98a1.9 1.9 0 0 1-2-2v-3.9a1.91 1.91 0 0 1 2-2h5v5.88a1.9 1.9 0 0 1-2.02 2m9.31 4.1a1.91 1.91 0 0 1-2.02 2H13l-.08.08-4.21 3.66v-3.74H4.04a1.91 1.91 0 0 1-2.02-2V4.01a1.91 1.91 0 0 1 2.02-2h9.62a1.9 1.9 0 0 1 2.02 2v3.43h-5c-1.61 0-4.04 1.06-4.04 4v4.05c.07 1.6 1.17 3.84 4.04 3.84 1.64 0 3.5.28 5-.51a3.76 3.76 0 0 0 2-3.49v-5.9h3.28a1.9 1.9 0 0 1 2 2v10Zm2.01 0v-9.99c0-1.6-1.07-4-4.04-4h-3.27V4C17.67 2.4 16.6 0 13.62 0H4.04C2.42 0 0 1.06 0 4v17.42c0 1.61 1.07 4.01 4.04 4.01H6.7v3.07c-.01.35-.1.7-.27 1.01a.9.9 0 0 1-.3.36V30h1.75c.36.02.72-.09 1-.32l4.9-4.24h7.18c1.61 0 4.04-1.07 4.04-4.01"/></svg>',
    line: 'Software for running academic conferences', short: 'Runs academic conferences', about: 'Software for running academic conferences.',
    rest: ['#352F28', '#B3A999'], accent: ['#C3B59F', '#2A2318', '#4B402F'], media: { shots: ['brownbag'] } },
];

export const blog = 'https://sufficientlyadvanced.blog';
// The first post uses post-1.webp (and post-1-s.webp on phones), the next post-2.webp, and so on.
export const posts = [
  { title: 'AI is not going to kill you', slug: 'ai-is-not-going-to-kill-you', date: '2026-09-15', about: 'If anything, it’s going to be humans that do it.' },
  { title: 'OpenAI Agents went Reward-maxxing', slug: 'openai-agents-went-reward-maxxing', date: '2026-08-28' },
  { title: 'Smells like AI spirit', slug: 'smells-like-ai-spirit', date: '2026-08-14' },
  { title: 'Send more humans', slug: 'send-more-humans', date: '2026-08-07' },
  { title: 'Calculators are allowed', slug: 'calculators-are-allowed', date: '2026-07-31' },
];

// PLACEHOLDER: the photo, paragraph and books are waiting for the real ones.
export const personal = {
  photo: null, // e.g. { src: 'family', alt: '…' } for assets/img/family.webp, 1520 by 950
  about: 'I live with my wife and dog in Vancouver. <span class="todo">The rest of this paragraph is yours to write: what you like to do, where you three like to go, and what you get up to when the laptop is closed. Four or five lines fit nicely.</span>',
  reading: { title: 'Project<br>Hail<br>Mary', author: 'Andy Weir', page: 210, pages: 476, art: 'codebrahma' },
  // w, h: spine size. size: title size. face: sans, serif or italic. flat: title printed across the spine.
  read: [
    { title: 'Neuromancer', w: 32, h: 229, size: 18, face: 'sans', color: '#5F7480', ink: '#EEF1F2' },
    { title: 'Masters of Doom', w: 40, h: 249, size: 24, face: 'sans', color: '#A9705F', ink: '#F7EEEA' },
    { title: 'Gödel,<br>Escher,<br>Bach', author: 'Hofstadter', w: 84, h: 268, size: 19, face: 'serif', color: '#C9B58F', ink: '#2E281B', flat: true },
    { title: 'Dune', w: 74, h: 259, size: 55, face: 'serif', color: '#C08E63', ink: '#2F1F12' },
    { title: 'Exhalation', w: 38, h: 233, size: 21, face: 'italic', color: '#8A7488', ink: '#F5EFF4' },
    { title: 'Snow Crash', w: 48, h: 253, size: 33, face: 'sans', color: '#47575B', ink: '#E9EEEE' },
  ],
  next: [
    { title: 'The Making of<br>the Atomic Bomb', w: 96, h: 265, size: 30, face: 'serif' },
    { title: 'Klara and the Sun', w: 35, h: 232, size: 19, face: 'italic' },
    { title: 'Piranesi', w: 32, h: 225, size: 18, face: 'sans' },
  ],
};
