// How each book looks on the shelf. The list itself is books.txt, in the main folder.
// w, h: spine size. face: cond, serif, didone, geo or sans. size: title size. track: letter spacing in em.
// lines: the title broken over two lines. bg: any CSS background. ink, by: title and author colours. A book that isn't here gets a plain spine of its own.
import { readFileSync } from 'node:fs';

const looks = {
  'Poor Charlie’s Almanack': { w: 54, h: 272, face: 'serif', size: 23, lines: 'Poor Charlie’s<br>Almanack', ink: '#E3D6A4', by: '#E3D6A4', bg: 'linear-gradient(#241D6B 0 0) 0 0/100% 78% no-repeat, repeating-linear-gradient(90deg, #B3A26A 0 2px, #241D6B 2px 4px)', author: '' },
  'A High-Performing Mind': { w: 34, h: 250, face: 'cond', size: 22, track: .02, caps: true, ink: '#FFFFFF', by: '#FFFFFF', bg: 'linear-gradient(#2369B0 0, #2E78BD 48%, #C5413A 72%, #22306B 73%)', author: '' },
  'When Breath Becomes Air': { w: 32, h: 250, face: 'didone', size: 13, track: .01, caps: true, ink: '#1D1B1A', by: '#36657F', bg: '#F9F0E6', author: '', mark: '<svg viewBox="0 0 12 30" fill="#7DB4CF"><path d="M6 0c4 5 5 13 1 21l-.4 9h-.8L5.4 21C1 14 2 5 6 0z"/></svg>' },
  'The Dip': { w: 20, h: 196, face: 'cond', size: 17, lower: true, ink: '#171717', by: '#FFFFFF', bg: 'linear-gradient(#FBFBF9 0 50%, #0B74AE 50%)', author: 'Seth Godin' },
  'Never Split the Difference': { w: 40, h: 254, face: 'cond', size: 18, lines: 'Never split<br>the difference', caps: true, ink: '#1A1512', by: '#FFFFFF', bg: 'linear-gradient(176deg, #F4BE12 0 76%, #F7EFE2 76% 77.5%, #C92A1E 77.5%)', author: 'Voss' },
  Essentialism: { w: 36, h: 234, face: 'geo', size: 20, lower: true, ink: '#AD1457', by: '#3A3A3A', bg: '#FAFAF8', author: 'McKeown', mark: '<svg viewBox="0 0 24 24" fill="none" stroke="#3A3A3A" stroke-width="1"><ellipse cx="12" cy="12" rx="9" ry="10"/><ellipse cx="12.5" cy="11.5" rx="10" ry="8.5"/><ellipse cx="11.5" cy="12.5" rx="8.5" ry="9"/></svg>' },
  Wanting: { w: 36, h: 246, face: 'geo', size: 22, track: .08, caps: true, ink: '#123C4A', by: '#123C4A', bg: '#1FDCCB', author: 'Burgis',
    cover: { title: '#FFF23A', by: '#123C4A', sub: 'The power of mimetic desire in everyday life', art: '<svg viewBox="0 0 180 272" fill="none" stroke="#123C4A" stroke-width="1.3" stroke-linecap="round"><path d="M-4 112c60 22 120 60 190 118M-4 130c60 22 120 60 190 118M14 119v18M34 128v18M54 138v18M74 149v18M94 161v18M114 174v18M134 189v18M154 204v18M172 219v18"/><g fill="#1FDCCB" transform="translate(0 25)"><circle cx="43" cy="69" r="5"/><path d="M43 74c-6 2-6 12-5 20h10c1-8 1-18-5-20zM40 94v17M46 94v19"/><circle cx="126" cy="126" r="5"/><path d="M126 131c-6 2-6 12-5 20h10c1-8 1-18-5-20zM123 151v18M129 151v20"/></g></svg>' } },
  'To Sell Is Human': { w: 36, h: 246, face: 'geo', size: 15, track: .04, caps: true, ink: '#1C1C1C', by: '#666462', bg: 'linear-gradient(#111 0 0) 0 0/100% 5px no-repeat, linear-gradient(#111 0 0) 0 100%/100% 5px no-repeat, #FBFBFA', author: 'Pink', mark: '<svg viewBox="0 0 12 16" fill="#D6203F"><path d="M4.5 0h3L11 13H1zM0 14h12v2H0z"/></svg>' },
  Quit: { w: 38, h: 252, face: 'serif', size: 34, ink: '#141414', by: '#C4281C', bg: '#FCFBF9', author: 'Duke', byCaps: true },
  Mastery: { w: 26, h: 224, face: 'cond', size: 20, track: .16, caps: true, ink: '#161616', by: '#FFFFFF', bg: 'linear-gradient(#FBF9F6 0 56%, #C92B33 56%)', author: 'Leonard' },
  'Psycho-Cybernetics': { w: 38, h: 238, face: 'cond', size: 22, ink: '#C41E2A', by: '#FFFFFF', bg: 'linear-gradient(#FBFBFA 0 77%, #C41E2A 77%)', author: 'Maltz', byCaps: true },
  'The Pivot Year': { w: 40, h: 230, face: 'serif', size: 15, track: .16, caps: true, ink: '#EFE9DC', by: '#C9BC9C', bg: '#1C1B1A', author: '', mark: '<svg viewBox="0 0 16 22" fill="#C8A967"><path d="M8 0l1 9.500L16 11l-7 1.500L8 22l-1-9.500L0 11l7-1.500z"/></svg>' },
  'Lonesome Dove': { w: 60, h: 264, face: 'serif', size: 24, lines: 'Lonesome<br>Dove', track: .06, caps: true, ink: '#2A2823', by: '#F3EEDC', bg: 'linear-gradient(#E3DFC6 0, #D5D1B6 66%, #8D8B78 78%, #4A4940 90%)', author: 'McMurtry' },
  'The Inner Game of Tennis': { w: 26, h: 228, face: 'sans', size: 12.5, caps: true, ink: '#1B1B1A', by: '#1B1B1A', bg: 'linear-gradient(#2E8B3D 0 0) 0 0/100% 5px no-repeat, linear-gradient(#2E8B3D 0 0) 0 100%/100% 5px no-repeat, #F6F3EA', author: '', mark: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#B5D334"/><path d="M2 3c4 2 4 8 0 10M14 3c-4 2-4 8 0 10" fill="none" stroke="#fff" stroke-width="1.2"/></svg>' },
  'Four Thousand Weeks': { w: 36, h: 242, face: 'serif', size: 16, ink: '#1E1C1A', by: '#1E1C1A', bg: 'linear-gradient(#F5EF4A 0 0) 50% 100%/100% 27% no-repeat, #F1E9DB', author: 'Burkeman' },
};

const plain = [['#5F7480', '#FFFFFF'], ['#8F5647', '#FFFFFF'], ['#C9B58F', '#2E281B'], ['#47575B', '#FFFFFF'], ['#715C70', '#FFFFFF'], ['#A9B59B', '#232A1C']];
const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const known = Object.fromEntries(Object.entries(looks).map(([title, look]) => [key(title), look]));

function book(line) {
  const cut = line.lastIndexOf(' by ');
  const title = cut < 0 ? line : line.slice(0, cut), by = cut < 0 ? '' : line.slice(cut + 4);
  const n = [...title].reduce((sum, c) => sum + c.charCodeAt(0), 0), [bg, ink] = plain[n % plain.length];
  const own = { w: 34 + (n % 3) * 4, h: 232 + (n % 5) * 8, face: n % 2 ? 'serif' : 'cond', size: Math.max(9, Math.min(22, Math.floor((title.length > 16 ? 400 : 270) / title.length))), bg, ink, by: ink, author: title.length > 16 ? '' : by.split(' ').at(-1) };
  return { title, writer: by, ...(known[key(title)] || own) };
}

const lists = { 'reading now': [], read: [], 'up next': [] };
let list;
for (const line of readFileSync(new URL('../books.txt', import.meta.url), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)) {
  const heading = lists[line.toLowerCase().replace(/:$/, '')];
  if (heading) list = heading;
  else if (list) list.push(book(line));
  else throw new Error(`books.txt: "${line}" comes before any heading. The headings are Reading now, Read and Up next.`);
}
export const reading = lists['reading now'], read = lists.read, next = lists['up next'];
