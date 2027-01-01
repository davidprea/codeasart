/* Makes the website: copies public/ to dist/, then writes every page to its own address, with its words already in it so that search engines can read them.
   Cloudflare runs this before each update (see wrangler.jsonc). To look at the result: node build.mjs && npx serve dist */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const site = 'https://codeasart.com', read = f => readFileSync(new URL(`public/${f}`, import.meta.url), 'utf8');
const out = new URL('dist/', import.meta.url), template = read('index.html');
const plain = html => html.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const safe = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Just enough of a browser to run app.js. The DOMParser is for the reading times, which count words.
class DOMParser { parseFromString(html) { return { querySelectorAll: () => [], body: { textContent: plain(html.replace(/<(svg|math|button)\b[\s\S]*?<\/\1>/g, '')) } }; } }
class Observer { observe() {} disconnect() {} }
const BUILD = {}, context = vm.createContext({ BUILD, DOMParser, IntersectionObserver: Observer, ResizeObserver: Observer, addEventListener() {}, console, location: new URL(site), document: { title: /<title>(.*?)<\/title>/.exec(template)[1], documentElement: { dataset: { page: '' } } } });
context.window = context;
for (const [, src, code] of template.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)) vm.runInContext(src ? read(src) : code, context, { filename: src ?? 'index.html' });
const SITE = vm.runInContext('SITE', context), ESSAYS = vm.runInContext('ESSAYS', context);

// Every page: the name used in # links, what search results say about it, and its picture.
const list = [
  { key: 'home' },
  { key: 'courses', about: `One-to-one online courses in coding and math: ${SITE.courses.map(c => c.title).join(', ')}.` },
  { key: 'approach', about: SITE.approach.intro },
  { key: 'library', about: 'Free things to explore if you’re learning to code, and essays on how learning works.' },
  { key: 'about', about: SITE.teacher.text },
  { key: 'credits', about: SITE.credits.intro },
  ...SITE.courses.map(c => ({ key: `course-${c.id}`, about: c.line, img: c.img })),
  ...SITE.library.filter(p => ESSAYS[p.id] || p.id === 'mandelbrot').map(p => ({ key: `read-${p.id}`, about: p.text, img: p.img, article: true })),
];
// Pages added to app.js later are included too. Give such a page an `about` line (see `title`) for search results to show.
for (const key of BUILD.keys) if (!['course', 'read'].includes(key) && !list.some(p => p.key === key)) list.push({ key });

rmSync(out, { recursive: true, force: true });
cpSync(new URL('public/', import.meta.url), out, { recursive: true });
const swap = (html, find, put) => { if (!html.includes(find)) throw new Error(`index.html no longer has: ${find}`); return html.replace(find, () => put); };
const seen = new Set();
for (const { key, about: line, img, article } of list) {
  const p = BUILD.make(key), about = line ?? p.about, path = BUILD.path(key), home = key === 'home';
  if (!path || seen.has(path)) throw new Error(`Two pages have the address ${path} (${key})`); seen.add(path);
  let html = swap(template, '<html lang="en">', `<html lang="en" data-page="${key}">`);
  html = swap(html, '<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">');
  html = html.replace(/<title>.*?<\/title>/, () => `<title>${safe(plain(p.title))}</title>`).replaceAll(`${site}/"`, `${site}${path}"`);
  if (!home) {
    html = html.replace(/(property="og:title" content=")[^"]*/, (_, a) => a + safe(plain(p.title)));
    if (about) html = html.replace(/((?:name="description"|property="og:description") content=")[^"]*/g, (_, a) => a + safe(plain(about)));
    if (img) html = html.replace(/(property="og:image" content=")[^"]*/, (_, a) => `${a}${site}/images/${img}`);
    if (article) html = html.replace('property="og:type" content="website"', 'property="og:type" content="article"');
  } else {
    // Links shared before pages had their own addresses, such as codeasart.com/#read-puzzles.
    const old = Object.fromEntries(list.filter(x => x.key !== 'home').map(x => [x.key, BUILD.path(x.key)]));
    html = swap(html, '<base href="/">', `<base href="/">\n<script>{ const old = ${JSON.stringify(old)}, to = Object.hasOwn(old, location.hash.slice(1)) && old[location.hash.slice(1)]; if (to) location.replace(to); }</script>`);
  }
  html = html.replaceAll('<a class="brand" href="#home"></a>', `<a class="brand" href="/">${BUILD.brand}</a>`).replace('<p class="brand"></p>', () => `<p class="brand">${BUILD.brand}</p>`)
    .replace('id="nav"></nav>', () => `id="nav">${p.nav}</nav>`).replace('id="foot"></nav>', () => `id="foot">${p.foot}</nav>`).replace('<p id="write"></p>', () => `<p id="write">${BUILD.write}</p>`)
    .replace(/(<main id="page">)[\s\S]*?(<\/main>)/, (_, a, b) => a + p.html + b);
  const folder = new URL(`.${path}`, out); mkdirSync(folder, { recursive: true }); writeFileSync(new URL('index.html', folder), html);
}
const all = [...seen, '/workbench/', '/war/'];
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(p => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Built ${seen.size} pages.`);
