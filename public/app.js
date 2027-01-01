/* Page templates and routing. The words are in content.js. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const course = id => SITE.courses.find(c => c.id === id), piece = id => SITE.library.find(p => p.id === id);
const pic = (f, alt = '') => `<img src="images/${f}" alt="${alt}" width="960" height="640">`;

const mail = subject => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
const talk = (subject, cls = '') => `<a class="btn ${cls}" href="${mail(subject)}">Let’s talk</a>`;
const address = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
// Which cards the Library page shows, and what's in its search box. Remembered while the tab is open, so going back to the Library doesn't lose them.
const memory = (() => { try { return sessionStorage; } catch { return {}; } })();
let shown = memory.shown ?? 'all', asked = memory.asked ?? '';

/* ---------- addresses ----------
   Links are written as #courses, #course-primes or #read-trig everywhere. build.mjs makes each page a real address, such as /library/trig-from-the-ground-up/,
   and marks it with data-page; on those pages, linked() swaps every # link for its address. Opened straight from this folder, or in the private preview,
   there is no data-page and the # links work as they are. */
const page = document.documentElement.dataset.page;
const slug = x => x.slug ?? x.id;
function path(key) {
  const [, k, id] = /^(course|read)-(.+)$/.exec(key) ?? [], it = k === 'course' ? course(id) : k === 'read' ? piece(id) : null;
  if (k) return it ? `/${k === 'course' ? 'courses' : 'library'}/${slug(it)}/` : undefined;
  return key === 'home' ? '/' : key === 'fit' ? '/#fit' : Object.hasOwn(pages, key) && !['course', 'read'].includes(key) ? `/${key}/` : undefined;
}
const linked = html => page === undefined ? html : html.replace(/href="#([\w-]+)"/g, (all, key) => path(key) ? `href="${path(key)}"` : all);

const band = (cls, html) => `<section class="band ${cls}"><div class="in">${html}</div></section>`;
const top = (h, p = '', more = '') => band('deep', `<div class="stack"><h1 tabindex="-1">${h}</h1>${p && `<p class="lead">${p}</p>`}${more}</div>`);
const what = `<p class="what">${SITE.what}</p>`;
const face = `<img class="face" src="${SITE.about.photo}" alt="${SITE.about.alt}" width="1199" height="1312">`;
// Closes the Library page, for visitors who never saw the home page.
const teacher = band('white', `<div class="teacher">${face}<div class="stack"><h2>${SITE.teacher.short}</h2><div class="row"><a class="btn" href="#courses">See the courses</a>${talk('Lessons', 'line')}</div></div></div>`);
// Closes each essay and learning resource, in the piece's own column.
const ending = p => `<aside class="ending">${face}<div><p><strong>${p.end[0]}</strong> ${p.end[1]}</p><p>${SITE.ending[0]}<a href="${mail(p.title)}">${SITE.ending[1]}</a>${SITE.ending[2]}</p></div></aside>`;
const kind = p => p.type === 'learn' ? 'Learning Resource' : 'Essay';
// The hammer (Learning Resources) and the pen nib (essays), in the color of the text around them.
const icons = {
  learn: '<path transform="rotate(40 12 12)" d="M3 4.6h4.4v1.2h6.8c3.6 0 6.2 1.7 7.8 5.4-2.3-1.5-4.5-2-7.2-1.9l.5 13a1.5 1.5 0 0 1-1.5 1.600h-1.900a1.5 1.5 0 0 1-1.5-1.6l.5-13H7.400v1.700H3z"/>',
  essay: '<path transform="rotate(45 12 12)" fill-rule="evenodd" d="M7.6 0h8.8v3.4H7.6zM8 4.8h8l3 7.4c-1.2 4.3-4.9 7-6.4 12.3V15.6a2.1 2.1 0 1 0-1.2 0V24.5C9.9 19.2 6.2 16.5 5 12.2z"/>',
};
const icon = type => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icons[type]}</svg>`;
const minutes = p => Math.max(1, Math.round(bodyOf(p).length / 230)); // at 230 words a minute
const gives = p => p.type === 'learn' ? 'Try it yourself' : `${minutes(p)}-minute read`; // what the reader will get
const groups = `${SITE.groups} <a href="${mail('Small groups')}">Write to me</a>.`;
const level = c => c.level ? `<p class="level">${c.level}</p>` : '';
const courseCard = c => `<a class="card" href="#course-${c.id}">${pic(c.img)}<div><h3>${c.title}</h3>${level(c)}<p>${c.line}</p></div></a>`;
const pieceCard = (p, found = '') => `<a class="card" href="#read-${p.id}">${pic(p.img, p.alt)}<p class="kind ${p.type}">${icon(p.type)}<span>${kind(p)}</span><span class="gives">${gives(p)}</span></p><div><h3>${p.title}</h3><p>${p.text}</p>${found && `<p class="found">${found}</p>`}</div></a>`;
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* Turns an essay's plain text into a page: paragraphs, ## headings, numbered and bulleted lists, images with captions, bold, italics and links. */
const inline = t => esc(t).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|#[\w-]+)\)/g, '<a href="$2">$1</a>');
const prose = (t, parts) => t.trim().split(/\n\s*\n/).map(b => {
  const part = parts && /^\{\{(\w+)\}\}$/.exec(b); if (part) return parts[part[1]]();
  const im = /^!\[([^\]]*)\]\((images\/[\w.-]+)\)(?:\n\*(.+)\*)?$/.exec(b);
  return im ? `<figure><img src="${im[2]}" alt="${esc(im[1])}">${im[3] ? `<figcaption>${esc(im[3])}</figcaption>` : ''}</figure>`
    : b.startsWith('## ') ? `<h2>${inline(b.slice(3))}</h2>` : b.startsWith('- ') ? list(b.split('\n').map(x => inline(x.replace(/^- /, '')))) : /^\d+\. /.test(b) ? `<li>${inline(b.replace(/^\d+\. /, ''))}</li>` : `<p>${inline(b)}</p>`;
}).join('\n').replace(/(?:^<li>.*<\/li>\n?)+/gm, m => `<ol>${m}</ol>`);

/* ---------- the order of the Library page ---------- */
function shelf(type) {
  const place = p => (SITE.learnOrder.indexOf(p.id) + 1) || Infinity, of = t => SITE.library.filter(p => p.type === t);
  const learn = of('learn').sort((a, b) => place(a) === place(b) ? 0 : place(a) - place(b)), essays = of('essay');
  if (type !== 'all') return type === 'learn' ? learn : essays;
  return Array.from({ length: Math.max(learn.length, essays.length) }, (_, i) => [essays[i], learn[i]]).flat().filter(Boolean);
}

/* ---------- what to read before and after a Learning Resource ---------- */
const pieceLink = p => `<a href="#read-${p.id}">${p.title}</a>`, pieces = ids => (ids ?? []).map(piece).filter(Boolean);
function before(p) {
  const and = a => a.map(pieceLink).join(' and '), needs = pieces(p.buildsOn), code = pieces(p.codeUses);
  return (needs.length ? `<p>It helps to have read ${and(needs)} first.</p>` : '') + (code.length ? `<p>To write the code yourself, it helps to have read ${and(code)} first.</p>` : '');
}
function after(p) {
  const all = pieces(SITE.learnOrder), at = all.indexOf(p); if (at < 0) return '';
  const next = [...new Set([...all.filter(q => q.buildsOn?.includes(p.id)), ...all.slice(at + 1)])].slice(0, 2);
  if (!next.length && at > 0) next.push(all[at - 1]); // the last one points back to its neighbor
  return next.length ? `<div class="next"><h2>Where to go next</h2><ul>${next.map(q => `<li><strong>${pieceLink(q)}</strong><br>${q.lead ?? q.text}</li>`).join('')}</ul></div>` : '';
}

/* ---------- search on the Library page ---------- */
const plainWords = s => s.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const single = w => w.length > 3 ? w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1') : w;
const small = new Set('a an and are as at be but can do does for from how i in is it its my of on or so that the this to what when where which who why will with you your'.split(' '));
// The text of a piece, split at the spaces: [as printed, [plain words]]. Worked out the first time somebody searches.
const bodyOf = p => p.body ??= (() => {
  const html = p.id === 'mandelbrot' ? mandelArticle('') : ESSAYS[p.id] ? prose(ESSAYS[p.id].text, ESSAYS[p.id].parts) : '';
  const page = new DOMParser().parseFromString(html.replace(/<(?=\/?(p|h\d|li|td|th|tr|div|section|button|pre|figcaption|blockquote|br)\b)/g, ' <'), 'text/html');
  page.querySelectorAll('svg, math, button').forEach(e => e.remove());
  return page.body.textContent.split(/\s+/).filter(Boolean).map(w => [w, plainWords(w)]);
})();
// How well one typed word fits a list of words: 2 = the whole word, 1 = the start of one, 0 = not there.
const fits = (typed, words) => words.some(w => single(w) === single(typed)) ? 2 : words.some(w => w.startsWith(typed)) ? 1 : 0;
// Where a typed word first appears in the text, as a whole word if possible. Short words have to match exactly, so "art" doesn't find "article".
const place = (typed, body) => {
  const whole = body.findIndex(([, words]) => fits(typed, words) === 2);
  return whole >= 0 || typed.length < 4 ? [whole, 2] : [body.findIndex(([, words]) => fits(typed, words)), 1];
};
const snippet = (body, at) => {
  const from = Math.max(0, at - 7), to = at + 9;
  return (from ? '…' : '') + body.slice(from, to).map(([w], n) => n === at - from ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ') + (to < body.length ? '…' : '');
};
function search(text, pieces) {
  const all = plainWords(text), big = all.filter(w => !small.has(w)), typed = big.length ? big : all;
  const scored = pieces.map(p => {
    const tags = plainWords(p.tags ?? ''), title = plainWords(p.title), line = plainWords(`${p.text} ${p.lead ?? ''}`); let found = '';
    const scores = typed.map(w => {
      // Tags first, then titles, then the description, then the text. "mathematics" also finds the tag "math".
      const inTags = fits(w, tags) || +tags.some(t => t.length > 3 && w.startsWith(t)); if (inTags) return 6 + inTags;
      const inTitle = fits(w, title); if (inTitle) return 4 + inTitle;
      const inLine = fits(w, line); if (inLine === 2 || (inLine && w.length > 3)) return 2 + inLine;
      const [at, how] = place(w, bodyOf(p)); if (at < 0) return 0;
      found ||= snippet(bodyOf(p), at); return how;
    });
    return { p, found, scores, total: scores.reduce((a, b) => a + b, 0) };
  }).sort((a, b) => b.total - a.total);
  const every = scored.filter(s => s.scores.every(Boolean));
  // If nothing has every word, offer the pieces with at least one of them in a tag or title.
  return every.length ? { hits: every } : { hits: scored.filter(s => s.scores.some(n => n > 4)), close: true };
}

/* ---------- quotes on the home page ---------- */
const quoteBand = () => band('deep quotes', `<div class="quoteset">${SITE.quotes.map(q => `<figure${q.text.length > 120 ? ' class="long"' : ''}><blockquote><p>“${q.text}”</p></blockquote><figcaption>${q.by}${q.from ? `<small>${q.from}</small>` : ''}</figcaption></figure>`).join('')}</div>${SITE.quotes.length > 1 ? '<button class="btn line" id="nextquote" type="button">Another quote</button>' : ''}`);
function rotateQuotes() {
  const all = $$('.quoteset figure'), next = $('#nextquote'); let at = Math.floor(Math.random() * all.length);
  const show = i => { at = i % all.length; all.forEach((f, n) => f.classList.toggle('on', n === at)); };
  show(at); if (!next) return;
  // Once a minute, but not while someone is pointing at the quote. Pressing the button stops the timer.
  quoteTimer = setInterval(() => { if (!$('.quotes').matches(':hover')) show(at + 1); }, 60000);
  next.onclick = () => { clearInterval(quoteTimer); $('.quoteset').setAttribute('aria-live', 'polite'); show(at + 1); };
}

/* ---------- pages ---------- */
const pages = {
  home: () => ({ html:
    `<section class="band deep" style="padding-top:20px"><div class="in hero"><div class="stack" style="gap:22px"><h1 tabindex="-1">${SITE.hero.title}</h1><p class="what">${SITE.hero.sub}</p><p class="lead">${SITE.hero.text}</p><div class="row">${talk('Lessons')}<a class="btn line" href="#courses">See the courses</a></div></div>
    <div class="toy"><canvas id="toy" role="img" aria-label="A spiral of dots that changes as you change the turn"></canvas><pre>for n in range(900):
    turn(n * <b id="deg">137.5</b>)
    dot(distance = sqrt(n))</pre><div class="row"><label for="turn">Turn</label><input id="turn" type="range" min="90" max="180" step="0.1" value="137.5"><button class="btn line" id="nudge" type="button">Surprise me</button></div></div></div></section>`
    + band('white', `<div class="teacher">${face}<div class="stack"><h2>${SITE.teacher.title}</h2><p class="lead soft">${SITE.teacher.text}</p><a href="#about">More about me</a></div></div>`)
    + quoteBand()
    + band('', `<h2 style="margin-bottom:24px">${SITE.how.title}</h2><ol class="steps">${SITE.how.steps.map(s => `<li><h3>${s.title}</h3><p class="soft">${s.text}</p></li>`).join('')}</ol>`)
    + band('white', `<div class="fit" id="fit"><h2 tabindex="-1">${SITE.fit.title}</h2><div class="split"><div class="stack"><p class="fitlead">${SITE.fit.lead}</p><p>Why does that happen? <a href="#read-maths">${piece('maths').title}</a></p><div class="yes"><h3>${SITE.fit.listTitle}</h3>${list(SITE.fit.list)}<p>${SITE.fit.note}</p><p>${SITE.fit.try[0]}<a href="#read-puzzles">${SITE.fit.try[1]}</a>${SITE.fit.try[2]}</p></div></div><figure><img src="images/worksheet.webp" alt="A half-finished math worksheet, its wide margin filled with a student’s pencil drawings of nested squares, a spiral and other geometric patterns" width="1200" height="800"><figcaption>${SITE.fit.caption[0]}<a href="${mail('Is this a good fit?')}">${SITE.fit.caption[1]}</a>${SITE.fit.caption[2]}</figcaption></figure></div>
      <div class="no"><p><strong>${SITE.fit.notTitle}</strong> ${SITE.fit.notList.join(', ')}</p><div class="row"><strong>Still not sure?</strong>${talk('Is this a good fit?')}</div></div></div>`)
    + band('', `<div class="stack" style="margin-bottom:28px"><h2>Pick something to be curious about</h2><p class="lead soft">Each course is a set of one-to-one lessons, paced to you.</p></div><div class="grid">${SITE.courses.map(courseCard).join('')}
      <a class="card" href="${mail('My own idea')}" style="background:var(--sun)"><div style="padding-top:28px"><h3>Have your own idea?</h3><p style="color:var(--ink)">Bring a question, a game or a half-finished project, and we’ll build the lessons around it.</p></div></a></div>`)
    + band('white', `<div class="split"><div class="stack"><p class="quote">${SITE.approach.title}</p><p class="lead soft">${SITE.approach.intro}</p><a class="btn" href="#approach">How you’ll learn</a></div>${pic('bridge.webp', 'Linocut of a girl kneeling on a half-built rope bridge, laying a plank she has just sawn as the far side disappears into mist')}</div>`)
    + band('', `<div class="row between" style="margin-bottom:28px"><h2>From the library</h2><a href="#library">See everything</a></div><div class="grid">${['pool', 'mandelbrot', 'sourdough'].map(i => pieceCard(piece(i))).join('')}</div>`),
    run() { spiral(); rotateQuotes(); } }),

  courses: () => ({ html: top('Courses', 'Each course is a set of live, one-to-one lessons online. All of them are open now.', `<p>${groups}</p>`) + band('', `<div class="grid">${SITE.courses.map(courseCard).join('')}</div>`)
    + band('white', SITE.futureCourses.map(c => `<div class="split idea">${c.demo === 'map' ? mapDemo.html() : pic(c.img)}<div class="stack"><p class="tbd">Future course, not open yet</p><h2>${c.title}</h2><p class="lead soft">${c.text}</p>${c.try ? `<p class="lead soft">${c.try}</p>` : ''}</div></div>`).join('')), run() { sizer = mapDemo.run($, $$); } }),

  course: id => { const c = course(id); return c && { nav: 'courses', title: c.title, html:
    band('deep', `<div class="split"><div class="stack" style="gap:20px">${what}<h1 tabindex="-1">${c.title}</h1>${level(c)}${c.about.split('\n\n').map(t => `<p class="lead">${t}</p>`).join('')}<div class="row">${talk(c.title)}</div><p><a href="#fit">${SITE.fit.title}</a></p></div>${pic(c.img)}</div>`)
    + band('white', `<div class="cols"><div class="stack"><h2>What you might make</h2>${list(c.make)}</div><div class="stack"><h2>Ideas you’ll meet</h2>${list(c.meet)}${c.note ? `<p class="note">${c.note}</p>` : ''}</div></div>`)
    + (c.read.length ? band('', `<h2 style="margin-bottom:24px">Read before you start</h2><div class="grid">${c.read.map(i => pieceCard(piece(i))).join('')}</div>`) : '') }; },

  approach: () => ({ html: top(SITE.approach.title, SITE.approach.intro)
    + band('white', SITE.approach.ideas.map(i => `<div class="split idea">${pic(i.img)}<div class="stack"><h2>${i.title}</h2><p class="lead soft">${i.text}</p>${i.link ? `<a href="${i.link[0]}">${i.link[1]}</a>` : i.read ? `<a href="#read-${i.read}">Read the essay</a>` : ''}</div></div>`).join(''))
    + band('', `<div class="stack together"><h2>${SITE.approach.together.title}</h2><div class="cols">${SITE.approach.together.items.map(i => `<div class="stack"><h3>${i.title}</h3>${i.planned ? '<p class="tbd">Planned, not available yet</p>' : ''}<p class="soft">${i.text}</p>${i.groups ? `<p>${groups}</p>` : ''}</div>`).join('')}</div></div>`)
    + band('sun', `<div class="row between"><h2>Want to ask about lessons?</h2>${talk('Lessons')}</div>`) }),

  library: () => ({ html: band('deep', `<div class="shelf"><div class="stack"><h1 tabindex="-1">Library</h1><p class="lead">Things to explore if you’re learning to code, and essays on how learning works.</p></div><div class="stack"><form role="search" id="find"><input type="search" id="q" aria-label="${SITE.search.label}" placeholder="${SITE.search.label}" autocomplete="off" enterkeyhint="search" maxlength="80"></form><div class="row" role="group" aria-label="Show">${[['all', 'All'], ['learn', 'Learning Resources'], ['essay', 'Essays']].map(([k, n]) => `<button class="btn line" type="button" data-show="${k}">${icons[k] ? icon(k) : ''}${n}</button>`).join('')}</div></div></div>`) + band('', `<div id="say" role="status"></div><div class="grid" id="cards">${shelf('all').map(p => pieceCard(p)).join('')}</div>`) + teacher,
    run() {
      const box = $('#q'), say = $('#say'), cards = $('#cards'); let wait;
      const ask = () => `${SITE.search.ask} <a href="${esc(mail(`Library idea: ${asked.trim()}`))}">${SITE.email}</a>.`;
      const show = () => {
        clearTimeout(wait); asked = memory.asked = box.value; memory.shown = shown; $$('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === shown));
        const pieces = shelf(shown);
        if (!plainWords(asked).length) { say.innerHTML = ''; cards.innerHTML = linked(pieces.map(p => pieceCard(p)).join('')); return; }
        const { hits, close } = search(asked, pieces), whole = search(asked, shelf('all'));
        cards.innerHTML = linked(hits.map(h => pieceCard(h.p, h.found)).join(''));
        if (hits.length && !close) say.innerHTML = `<p>${hits.length} ${hits.length === 1 ? 'match' : 'matches'}</p>`;
        else if (shown !== 'all' && whole.hits.length && (!whole.close || !hits.length)) {
          cards.innerHTML = ''; say.innerHTML = `<h2>Nothing on that in ${shown === 'learn' ? 'Learning Resources' : 'Essays'}.</h2><button class="btn" type="button">Search the whole library</button>`;
          $('button', say).onclick = () => { shown = 'all'; show(); box.focus(); };
        } else if (hits.length) say.innerHTML = `<h2>${SITE.search.close}</h2><p>${ask()}</p>`;
        else say.innerHTML = `<h2>${SITE.search.none}</h2><p class="lead">${ask()}</p>`;
      };
      $$('[data-show]').forEach(b => b.onclick = () => { shown = b.dataset.show; show(); });
      box.value = asked; box.oninput = () => { clearTimeout(wait); wait = setTimeout(() => { if (box.isConnected) show(); }, 200); };
      $('#find').onsubmit = e => { e.preventDefault(); show(); box.blur(); if (innerWidth < 700 && asked) say.scrollIntoView(); }; // on a phone, the results start below the keyboard
      show();
    } }),

  read: id => { const p = piece(id); const e = Object.hasOwn(ESSAYS, id) && ESSAYS[id], live = id === 'mandelbrot'; if (!p || !(e || live)) return; const c = p.course && course(p.course);
    return { nav: 'library', title: p.title, html:
      band('deep', `<div class="split"><div class="stack"><p class="byline"><span class="kind ${p.type}">${icon(p.type)}${kind(p)}</span><span>${gives(p)}</span></p><p>By <a href="#about">${SITE.byline}</a></p><h1 tabindex="-1" style="font-size:clamp(34px,4.4vw,50px)">${p.title}</h1><p class="lead">${p.lead ?? p.text}</p>${before(p)}</div>${pic(p.img, p.alt)}</div>`)
      + (live ? mandelArticle(after(p) + ending(p)) : band('white', `<article class="prose essay-text${e.wide ? ' wide' : ''}">${prose(e.text, e.parts)}${after(p)}${ending(p)}${e.url ? `<p class="soft">First published on <a href="${e.url}">Medium</a>, ${new Date(e.date + 'T12:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.</p>` : ''}</article>`))
      + (c ? band('sun', `<div class="row between"><h2>Want to build this yourself?</h2><a class="btn" href="#course-${c.id}">See the ${/[a-z] [A-Z]/.test(c.title) ? c.title.replace(/^The /, '') : c.title.replace(/^[A-Z](?=[a-z])/, m => m.toLowerCase())} course</a></div>`) : ''),
      run: live ? mandel : e.parts ? () => e.parts.run($) : null }; },

  about: () => ({ title: SITE.about.title, html: top(SITE.about.title)
    + band('white', `<div class="split bio"><div class="prose">${prose(SITE.about.text)}</div><img src="${SITE.about.photo}" alt="${SITE.about.alt}" width="1199" height="1312"></div>`)
    + band('', `<p class="quote"><a href="#read-why">${piece('why').title}</a></p>`) }),
};

pages.pricing = () => { const s = SITE.pricing; return { title: s.title, about: s.about, html:
  band('deep', `<div class="split"><div class="stack" style="gap:20px"><h1 tabindex="-1">${s.title}</h1><p class="lead">${s.intro}</p><div class="row">${talk('Lessons')}<a class="btn line" href="#courses">See the courses</a></div></div><div class="stack price"><h2>${s.offer.name}</h2><p class="sum">${s.offer.price}</p><p>${s.offer.text}</p></div></div>`)
  + band('white', `<div class="split offer"><div class="yes"><h2>${s.listTitle}</h2><ul>${s.list.map(i => `<li>${i.text}</li>`).join('')}</ul></div><div class="stack" style="gap:36px"><div class="stack"><h2>${s.groups.title}</h2><p>${s.groups.text} ${groups}</p></div><div class="stack"><h2>${s.free.title}</h2><p>${s.free.text}</p></div></div></div>`)
  + band('', `<h2 style="margin-bottom:28px">${s.questionsTitle}</h2><div class="cols asked">${s.questions.map(i => `<div class="stack"><h3>${i.q}</h3><p class="soft">${i.a}</p></div>`).join('')}</div>`)
  + band('sun', `<div class="row between"><h2>Want to ask about lessons?</h2>${talk('Lessons')}</div>`) }; };

pages.credits = () => ({ title: SITE.credits.title, html: top(SITE.credits.title, SITE.credits.intro)
  + band('white', `<dl class="credits">${SITE.credits.items.map(c => `<div><dt><a href="${c.url}">${c.name}</a> by ${c.by}</dt><dd>${c.use}</dd><dd>${c.text ? `<a href="${c.text}">${c.license}</a>` : c.license}</dd></div>`).join('')}</dl><p class="note">${SITE.credits.note}</p>`) });

/* ---------- pieces ---------- */
function spiral() {
  const c = $('#toy'), g = c.getContext('2d'), s = $('#turn'); let raf;
  const draw = () => { const w = c.clientWidth, h = c.clientHeight, k = Math.min(devicePixelRatio || 1, 2); if (!w) return; c.width = w * k; c.height = h * k; g.scale(k, k); g.translate(w / 2, h / 2);
    const a = s.value * Math.PI / 180, R = Math.hypot(w, h) / 2, col = ['#ffd84d', '#ffffff', '#8fe3cb', '#2aa198'];
    for (let n = 1; n < 900; n++) { const r = Math.sqrt(n / 900) * R; g.fillStyle = col[Math.min(3, Math.floor(r / R * 4))]; g.beginPath(); g.arc(r * Math.cos(n * a), r * Math.sin(n * a), 1.6 + 4.2 * r / R, 0, 7); g.fill(); }
    $('#deg').textContent = (+s.value).toFixed(1); };
  const to = v => { cancelAnimationFrame(raf); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.value = v; return draw(); }
    const from = +s.value, t0 = performance.now(), step = t => { if (!c.isConnected) return; const p = Math.min(1, (t - t0) / 1400); s.value = from + (v - from) * p * p * (3 - 2 * p); draw(); if (p < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  let i = 0; const fun = [120.3, 99.5, 144.2, 137.5, 90.4, 151.1]; $('#nudge').onclick = () => to(fun[i++ % fun.length]);
  s.oninput = () => { cancelAnimationFrame(raf); draw(); }; sizer = new ResizeObserver(draw); sizer.observe(c);
}

const mandelSketch = `import p5

size = 4     # Try 2 for a sharper picture. It takes longer.
steps = 30

def setup():
    p5.createCanvas(400, 300)
    p5.noStroke()
    for across in range(0, 400, size):
        for down in range(0, 300, size):
            c = complex((across - 270) / 130, (150 - down) / 130)
            z = 0
            n = 0
            while abs(z) < 2 and n < steps:
                z = z * z + c
                n = n + 1
            if n == steps:
                p5.fill("black")
            else:
                p5.fill(255, 255 - n * 8, 0)
            p5.rect(across, down, size, size)
`;
const mandelArticle = end => band('white', `<div class="prose"><figure class="opener"><blockquote><p>“Hardware has limitations, software doesn’t.”</p></blockquote><figcaption>Anonymous, from “Real Computer Scientists Don’t Write Code”</figcaption></figure><p>Neither does the Mandelbrot set. However far you zoom in, you never reach a smooth edge. Your computer, though, will eventually run out of room to process it. The one on this page stops after 25 zooms. The set keeps going.</p><p class="lead">Pick a point on the page and call it <i>c</i>. Start with zero. Square it and add <i>c</i>. Take the answer, square it and add <i>c</i> again. Keep going.</p><p>For some points the numbers run away and get huge. For others they stay small forever, however long you wait. The Mandelbrot set is every point where they stay small.</p></div>`)
  + band('', `<div class="lab"><canvas id="mb" tabindex="0" role="img" aria-label="The Mandelbrot set. Click a point to follow its path; arrow keys move the point."></canvas><div class="side"><h3>Click anywhere on the picture</h3><p id="mbsay" role="status"></p><ol id="mbsteps"></ol><div class="row deep" style="background:none"><button class="btn" id="mbin" type="button">Zoom in here</button><button class="btn line" id="mbout" type="button">Start over</button></div></div></div>`)
  + band('white', `<div class="prose"><h2>Where do the colors come from?</h2><p>The dark middle is the set itself. Outside it, the color shows how many steps a point takes to escape. Points near the edge hold on longest, which is why the edge glows.</p><h2>How can a point be a number?</h2><p>Each point is a complex number. It has two parts: how far across (the real part), and how far up (the imaginary part). Squaring one stretches it and turns it around the center. Do that again and again and the path spirals, hops or flies away.</p><h2>Something to try</h2><p>Click just inside the edge, then just outside it. Two points that are almost touching can end up with completely different paths.</p><p>Then draw the whole thing yourself, in about 20 lines of Python. Change the numbers, or the colors, and see what you get.</p><p><a class="btn" href="${workbenchLink(mandelSketch, 'Mandelbrot set')}" target="workbench">Try it in Workbench</a></p>${end}</div>`);
function mandel() {
  const c = $('#mb'), g = c.getContext('2d'); let v = { x: -.6, y: 0, w: 3.3 }, p = { x: -.12, y: .72 }, img;
  const stops = [[6, 54, 61], [14, 124, 123], [143, 227, 203], [255, 216, 77], [255, 255, 255]];
  const paint = () => { const W = c.width = Math.min(720, Math.round(c.clientWidth * 1.3)) || 600, H = c.height = Math.round(W / 1.5), max = Math.round(120 + 60 * Math.log2(3.3 / v.w)); img = g.createImageData(W, H);
    for (let j = 0, q = 0; j < H; j++) for (let i = 0; i < W; i++, q += 4) { const a = v.x + (i / W - .5) * v.w, b = v.y - (j / H - .5) * v.w / 1.5; let x = 0, y = 0, n = 0, m = 0; while (n < max && (m = x * x + y * y) < 64) { const t = x * x - y * y + a; y = 2 * x * y + b; x = t; n++; }
      let k = [3, 26, 30]; if (n < max) { const s = Math.min(3.999, 4 * Math.pow(Math.max(0, n + 1 - Math.log2(Math.log2(m) / 2)) / (34 * Math.pow(max / 120, 1.7)), .62)), f = s | 0, u = s - f; k = [0, 1, 2].map(z => stops[f][z] + (stops[f + 1][z] - stops[f][z]) * u); }
      img.data[q] = k[0]; img.data[q + 1] = k[1]; img.data[q + 2] = k[2]; img.data[q + 3] = 255; } mark(); };
  const mark = () => { g.putImageData(img, 0, 0); const W = c.width, H = c.height, X = a => (a - v.x) / v.w * W + W / 2, Y = b => H / 2 - (b - v.y) / v.w * W; let x = 0, y = 0, n = 0; const pts = [], steps = [];
    while (n < 400 && x * x + y * y < 1e4) { const t = x * x - y * y + p.x; y = 2 * x * y + p.y; x = t; n++; if (n < 80) pts.push([X(x), Y(y)]); if (n <= 6) steps.push(`${x.toFixed(2)}, ${y.toFixed(2)}`); if (x * x + y * y > 4 && !mark.out) mark.out = n; }
    if (v.w > 1) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); pts.forEach(q => g.lineTo(...q)); g.stroke(); g.fillStyle = '#fff'; pts.forEach(q => { g.beginPath(); g.arc(...q, 2.6, 0, 7); g.fill(); }); }
    g.fillStyle = '#f26444'; g.beginPath(); g.arc(X(p.x), Y(p.y), 7, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
    $('#mbsay').textContent = mark.out ? `This point escapes after ${mark.out} ${mark.out === 1 ? 'step' : 'steps'}. Its first few stops:` : 'This point is still small after 400 steps, so it looks like it’s in the set. Its first few stops:'; mark.out = 0; $('#mbsteps').innerHTML = steps.map(s => `<li>${s}</li>`).join(''); };
  c.onclick = e => { const r = c.getBoundingClientRect(); p = { x: v.x + ((e.clientX - r.left) / r.width - .5) * v.w, y: v.y - ((e.clientY - r.top) / r.height - .5) * v.w / 1.5 }; mark(); };
  c.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); p = { x: p.x + d[0] * v.w / 100, y: p.y + d[1] * v.w / 100 }; mark(); };
  $('#mbin').onclick = () => { if (v.w > 1e-11) v = { x: p.x, y: p.y, w: v.w / 3 }; paint(); }; $('#mbout').onclick = () => { v = { x: -.6, y: 0, w: 3.3 }; paint(); };
  let last = 0; sizer = new ResizeObserver(() => { if (c.clientWidth !== last) { last = c.clientWidth; paint(); } }); sizer.observe(c);
}

/* ---------- router ---------- */
let sizer = null, quoteTimer = 0, first = true;
const homeTitle = document.title; // set in index.html, for search engines
const links = [['home', 'Home'], ['courses', 'Courses'], ['approach', 'Approach'], ['pricing', 'Pricing'], ['library', 'Library'], ['workbench/', 'Workbench'], ['about', 'About']]; // a name ending in / is a page of its own
const menu = at => links.map(([i, t]) => i.endsWith('/') ? `<a href="${i}">${t}</a>` : `<a href="#${i}" ${i === at ? 'aria-current="page"' : ''}>${t}</a>`).join('');
// Everything about one page: what to show, its title, and which menu item is current.
function make(h) {
  const [, k, id] = /^(course|read)-(.+)$/.exec(h) || [, h], key = Object.hasOwn(pages, k) ? k : 'home', p = pages[key](id) || pages.home();
  const at = p.nav || (Object.hasOwn(pages, h) ? h : 'home'), name = p.title || (at !== 'home' && links.find(l => l[0] === at)?.[1]);
  return { html: linked(p.html), run: p.run, about: p.about, title: name ? `${name} | ${SITE.name}` : homeTitle, nav: linked(menu(at)), foot: linked(menu(at) + `<a href="#credits" ${at === 'credits' ? 'aria-current="page"' : ''}>Credits</a>`) };
}
const brand = `${SITE.name}<small>${SITE.tagline}</small>`, write = `${SITE.what}<br>${address}`;
function go() {
  sizer?.disconnect(); sizer = null; clearInterval(quoteTimer);
  const hash = location.hash.slice(1), p = make(page ?? (hash || 'home'));
  $('#page').innerHTML = p.html; $('#nav').innerHTML = p.nav; $('#foot').innerHTML = p.foot; document.title = p.title;
  p.run?.(); if (hash === 'fit' && $('#fit')) { $('#fit').scrollIntoView(); $('#fit h2').focus({ preventScroll: true }); } else if (!first) { scrollTo(0, 0); $('h1')?.focus({ preventScroll: true }); } first = false;
}
if (globalThis.BUILD) Object.assign(BUILD, { keys: Object.keys(pages), make, path, brand, write });
else {
  $$('.brand').forEach(b => b.innerHTML = brand); $('#write').innerHTML = write;
  if (page === undefined) addEventListener('hashchange', go);
  go();
}
}
