/* What Color Is the Bear? Edit the text between the last pair of backticks. A blank line starts a new paragraph; *word* is italic; ## is a heading.
   A picture goes just before its puzzle's title, and ends up in the margin beside it. {{scale}}, {{tower}}, {{cipher}} and {{magic}} are the things to play with, just below. There are no answers on this page, or in this file, on purpose. */
{
const secret = 'B AWJY W KYTQYX, WHE BX BK XABK: XAY PYKX MWQX RI W MNFFCY BK HRX XAY WHKDYQ. BX BK XAY LRLYHX SNKX PYIRQY, DAYH URN XQU WH BEYW, WHE BX IBXK, WHE XAY QYKX RI XAY CYXXYQK KXWQX XR IWCC BHXR MCWTY.';

/* ---------- the scale ----------
   It never decides which coin is the fake until it has to. Every weighing gives the result that leaves the most possibilities open,
   so nobody wins by luck, but a method that always works always wins. */
function scale(box) {
  const find = s => box.querySelector(s), coins = [...Array(12).keys()];
  let on, log, left, open;
  const names = side => coins.filter(c => on[c] === side).map(c => c + 1).join(', ');
  // Which way the scale would tip if coin c were the fake: 1 = left side down, -1 = right side down, 0 = level.
  const tip = ({ c, heavy }) => on[c] * (heavy ? 1 : -1);
  const start = () => { on = coins.map(() => 0); log = []; left = 3; open = coins.flatMap(c => [{ c, heavy: true }, { c, heavy: false }]); draw(0); say('Put the same number of coins on each side, then weigh them.'); };
  const say = t => { find('.sc-say').textContent = t; };
  function draw(tilt) {
    const pan = side => coins.filter(c => on[c] === side).map((c, i) => `<g transform="translate(${(i % 4) * 34 - 51} ${-18 - Math.floor(i / 4) * 34})"><circle r="15.5"/><text y="6">${c + 1}</text></g>`).join('');
    const d = tilt * 22, arm = (x, y, s) => `<path d="M${x} ${y}l-76 92h152z" class="string"/><path d="M${x - 88} ${y + 92}h176l-14 12h-148z" class="pan"/><g class="gold" transform="translate(${x} ${y + 92})">${pan(s)}</g>`;
    find('.sc-pic').innerHTML = `<svg viewBox="0 0 640 262" aria-hidden="true"><path d="M320 40v196M250 240h140" class="post"/><path d="M140 ${52 + d}L500 ${52 - d}" class="beam"/><circle cx="320" cy="52" r="10" class="hub"/>${arm(140, 52 + d, 1)}${arm(500, 52 - d, -1)}</svg>`;
    box.querySelectorAll('[data-coin]').forEach(b => { const s = on[b.dataset.coin], where = ['right side', 'off the scale', 'left side'][s + 1]; b.className = ['r', '', 'l'][s + 1]; b.disabled = !left; b.setAttribute('aria-label', `Coin ${+b.dataset.coin + 1}, ${where}`); b.querySelector('small').textContent = ['right', '', 'left'][s + 1]; });
    find('.sc-log').innerHTML = log.map(l => `<li>${l}</li>`).join('');
    find('.sc-weigh').hidden = find('.sc-clear').hidden = !left; find('.sc-name').hidden = !!left; find('.sc-weigh').textContent = left === 1 ? 'Weigh (last one)' : `Weigh (${left} left)`;
  }
  function weigh() {
    const a = on.filter(s => s > 0).length, b = on.filter(s => s < 0).length;
    if (!a || a !== b) { draw(0); return say('The same number of coins has to go on each side, or the scale won’t tell you anything.'); }
    const ways = [1, 0, -1].map(t => ({ t, rest: open.filter(o => tip(o) === t) })), most = Math.max(...ways.map(w => w.rest.length)), best = ways.filter(w => w.rest.length === most);
    const { t, rest } = best[Math.floor(Math.random() * best.length)], what = t > 0 ? 'The left side went down' : t < 0 ? 'The right side went down' : 'They balanced';
    open = rest; left--; log.push(`<b>${names(1)}</b> against <b>${names(-1)}</b>. ${what}.`); draw(t);
    say(`${what}. ${left ? 'You can move the coins and weigh again.' : 'That was your last one. Which coin is the fake?'}`);
  }
  function accuse(heavy) {
    const c = +find('.sc-name select').value, right = open.length === 1 && open[0].c === c && open[0].heavy === heavy;
    const other = open.find(o => o.c !== c || o.heavy !== heavy), word = h => h ? 'heavier' : 'lighter';
    find('.sc-name').hidden = true;
    say(right ? `You got it: coin ${c + 1}, and it’s ${word(heavy)}. Does your method work no matter which way the scale tips? Start over and see.`
      : `Not this time. It was coin ${other.c + 1}, and it’s ${word(other.heavy)}. Look back at your weighings: they fit. Start over and try something else.`);
  }
  box.querySelectorAll('[data-coin]').forEach(b => b.onclick = () => { const c = b.dataset.coin; on[c] = { 0: 1, 1: -1, '-1': 0 }[on[c]]; draw(0); });
  find('.sc-weigh').onclick = weigh; find('.sc-clear').onclick = () => { on.fill(0); draw(0); }; find('.sc-again').onclick = start;
  find('.sc-heavy').onclick = () => accuse(true); find('.sc-light').onclick = () => accuse(false);
  start();
}

/* ---------- the cipher: type a guess once and it fills in everywhere ---------- */
function cipher(box) {
  const guess = {}, grid = box.querySelector('.ci-text');
  grid.innerHTML = secret.split(' ').map(w => `<span class="ci-word">${[...w].map(l => /[A-Z]/.test(l) ? `<label><input data-l="${l}" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Your guess for ${l}"><span>${l}</span></label>` : `<i>${l}</i>`).join('')}</span>`).join(' ');
  const all = [...grid.querySelectorAll('input')], seen = new Set();
  all.forEach(i => { if (seen.has(i.dataset.l)) i.tabIndex = -1; seen.add(i.dataset.l); }); // Tab stops once at each letter
  const draw = () => all.forEach(i => { const g = guess[i.dataset.l] ?? ''; i.value = g; i.classList.toggle('twice', !!g && Object.values(guess).filter(x => x === g).length > 1); });
  const light = l => all.forEach(i => i.classList.toggle('same', i.dataset.l === l));
  const step = (i, d) => { const to = all[all.indexOf(i) + d]; to?.focus(); };
  all.forEach(i => {
    i.onfocus = () => { light(i.dataset.l); i.select(); }; i.onblur = () => light('');
    i.oninput = () => { const g = i.value.toUpperCase().replace(/[^A-Z]/g, '').slice(-1); if (g) guess[i.dataset.l] = g; else delete guess[i.dataset.l]; draw(); if (g) step(i, 1); };
    i.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(i, e.key === 'ArrowRight' ? 1 : -1); } else if (e.key === 'Backspace' && !i.value) { e.preventDefault(); step(i, -1); } };
  });
  box.querySelector('.ci-clear').onclick = () => { for (const k in guess) delete guess[k]; draw(); };
}

/* ---------- the tower: click a pole to pick up its top disk and another to put it down, or drag ----------
   It counts moves and remembers the best for each number of disks. It never says what the fewest possible is. */
function tower(box) {
  const find = s => box.querySelector(s), X = [150, 450, 750], names = ['left', 'middle', 'right'], best = {};
  let size = 3, poles, held, moves, done, drag = null;
  const say = t => { find('.tw-say').textContent = t; };
  const count = n => `${n} ${n === 1 ? 'move' : 'moves'}`;
  const start = () => { poles = [Array.from({ length: size }, (_, i) => size - i), [], []]; held = null; moves = 0; done = false; build(); say('Move the whole stack to another pole.'); };
  const wide = d => 76 + (d - 1) * (184 / Math.max(size - 1, 4)); // the biggest disk still leaves room between the poles
  function build() {
    find('.tw-disks').innerHTML = poles[0].map(d => `<g class="disk" data-d="${d}"><rect x="${-wide(d) / 2}" y="-28" width="${wide(d)}" height="28" rx="7"/><path d="M${-wide(d) / 2 + 12} -9H${wide(d) / 2 - 12}"/></g>`).join('');
    draw();
  }
  function put(d, x, y) { find(`[data-d="${d}"]`).style.transform = `translate(${x}px,${y}px)`; }
  function draw() {
    poles.forEach((p, i) => p.forEach((d, n) => put(d, X[i], held && held.d === d ? 62 : 330 - n * 29)));
    box.querySelectorAll('[data-pole]').forEach((b, i) => b.setAttribute('aria-label', `${names[i]} pole, ${poles[i].length ? `disks from the top: ${[...poles[i]].reverse().join(', ')}` : 'empty'}${held && held.from === i ? ', top disk picked up' : ''}`));
    find('.tw-moves').textContent = count(moves); find('.tw-size').textContent = `${size} disks`; find('.tw-less').disabled = size === 3; find('.tw-more').disabled = size === 8;
    const tried = Object.keys(best); find('.tw-best').textContent = tried.length ? `Your best so far: ${tried.map(n => `${n} disks in ${count(best[n])}`).join(', ')}.` : '';
  }
  const lift = i => { if (done || !poles[i].length) return; held = { d: poles[i].at(-1), from: i }; draw(); };
  function drop(i) {
    const { d, from } = held, top = poles[i].at(-1); held = null;
    if (i !== from && top < d) say('You can’t put a disk on top of a smaller one.');
    else if (i !== from) {
      poles[i].push(poles[from].pop()); moves++; say('');
      if (i && poles[i].length === size) { done = true; best[size] = Math.min(best[size] ?? Infinity, moves); say(`You moved all ${size}, in ${count(moves)}. Could anybody do it in fewer? How would you know?`); }
    }
    draw();
  }
  const choose = i => held ? drop(i) : lift(i), stage = find('.tw-stage');
  const at = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 360]; };
  const nearest = x => x < 300 ? 0 : x < 600 ? 1 : 2;
  stage.onpointerdown = e => {
    if (e.button) return; const [x, y] = at(e), i = nearest(x), had = held;
    if (had) { drag = { x, y, had }; } else { lift(i); drag = held && { x, y }; }
    if (drag) stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = e => {
    if (!drag || !held) return; const [x, y] = at(e);
    if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) < 14) return;
    drag.moved = true; stage.classList.add('dragging'); put(held.d, Math.max(60, Math.min(840, x)), Math.max(40, Math.min(330, y + 14)));
  };
  stage.onpointerup = e => { const d = drag; drag = null; stage.classList.remove('dragging'); if (held && d && (d.moved || d.had)) drop(nearest(at(e)[0])); };
  stage.onpointercancel = () => { drag = null; held = null; stage.classList.remove('dragging'); draw(); };
  // The pointer is handled above, so these only answer the keyboard and screen readers.
  box.querySelectorAll('[data-pole]').forEach((b, i) => { b.onclick = e => { if (!e.detail) choose(i); }; });
  find('.tw-less').onclick = () => { size--; start(); }; find('.tw-more').onclick = () => { size++; start(); }; find('.tw-again').onclick = start;
  start();
}

/* ---------- the magic square: click a number and then a square, or drag ----------
   It adds up each line once the line is full. It never says what the sum should be. */
function magic(box) {
  const find = s => box.querySelector(s), tiles = [...box.querySelectorAll('[data-tile]')], cells = [...box.querySelectorAll('[data-cell]')], sums = [...box.querySelectorAll('[data-line]')];
  let at, held = null, drag = null, skip = false; // at[n - 1] is the square that n is in, or null while it waits below
  const on = c => { const i = at.indexOf(c); return i < 0 ? null : i + 1; };
  const line = el => el.dataset.line.split('').map(c => on(+c));
  function draw() {
    cells.forEach((b, c) => { const n = on(c); b.textContent = n ?? ''; b.classList.toggle('full', !!n); b.classList.toggle('held', !!n && n === held); b.setAttribute('aria-label', `Row ${(c / 3 | 0) + 1}, column ${c % 3 + 1}: ${n ?? 'empty'}${n && n === held ? ', picked up' : ''}`); });
    tiles.forEach((b, i) => { const here = at[i] === null; b.textContent = here ? i + 1 : ''; b.classList.toggle('full', here); b.classList.toggle('held', here && held === i + 1); b.setAttribute('aria-label', here ? `Number ${i + 1}${held === i + 1 ? ', picked up' : ''}` : `Put ${i + 1} back`); });
    sums.forEach(e => { const l = line(e); e.querySelector('b').textContent = l.every(Boolean) ? l.reduce((a, b) => a + b) : ''; });
    const all = sums.map(e => e.textContent.trim().split(' ').pop()), full = at.every(c => c !== null), won = full && new Set(all).size === 1;
    box.classList.toggle('won', won);
    find('.mq-say').textContent = won ? 'You did it! Every row, column and diagonal has the same sum. Is that the only way to do it?' : full ? 'Not yet. Those sums aren’t all the same.' : '';
  }
  function put(n, c) { const was = at[n - 1], there = on(c); if (there) at[there - 1] = was; at[n - 1] = c; } // two numbers trade places
  const source = b => b.dataset.tile ? (at[b.dataset.tile - 1] === null ? +b.dataset.tile : null) : on(+b.dataset.cell);
  function choose(b) {
    const n = source(b);
    if (held === null) held = n ?? (b.dataset.tile ? (at[b.dataset.tile - 1] = null) : null);
    else if (n === held) held = null;
    else if (b.dataset.cell) { put(held, +b.dataset.cell); held = null; }
    else if (at[held - 1] === null) held = n ?? held;
    else { at[held - 1] = null; held = null; }
    draw();
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-tile],[data-cell]'); if (b && !skip) choose(b); });
  box.addEventListener('pointerdown', e => { const b = e.target.closest('[data-tile],[data-cell]'), n = b && !e.button && source(b); drag = n ? { b, n, x: e.clientX, y: e.clientY } : null; });
  box.addEventListener('pointermove', e => {
    if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(x, y) < 8) return;
    if (!drag.moved) { drag.moved = true; held = null; draw(); drag.b.classList.add('drag'); box.setPointerCapture(e.pointerId); }
    drag.b.style.transform = `translate(${x}px,${y}px)`;
  });
  const end = e => {
    const d = drag; drag = null; if (!d?.moved) return;
    d.b.style.transform = ''; d.b.classList.remove('drag'); skip = true; setTimeout(() => { skip = false; });
    if (e.type === 'pointerup') { const over = document.elementFromPoint(e.clientX, e.clientY), c = over?.closest('[data-cell]'); if (c && box.contains(c)) put(d.n, +c.dataset.cell); else at[d.n - 1] = null; }
    draw();
  };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  const start = () => { at = Array(9).fill(null); held = null; draw(); };
  find('.mq-again').onclick = start; start();
}

/* Puts each picture, small, in the margin beside the title and text that follow it. Clicking a picture opens it full size. */
function rows(article) {
  let to = null, row = null;
  const make = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
  const big = make('dialog', 'bigpic'); big.innerHTML = '<button type="button" aria-label="Close the picture"><img alt=""></button>'; big.onclick = () => big.close();
  for (const e of [...article.children]) {
    if (e.matches('.next, .ending')) break;
    if (e.matches('figure')) {
      const img = e.querySelector('img'), open = make('button', 'smallpic'); open.type = 'button'; open.append(img); e.append(open);
      open.setAttribute('aria-label', `Enlarge the picture: ${img.alt}`);
      open.onclick = () => { const full = big.querySelector('img'); full.src = img.src; full.alt = img.alt; big.showModal(); };
      row = make('section', 'puzzle'); e.before(row); row.append(e, to = make('div', 'words'));
    } else if (e.matches('.toybox')) row.append(e);
    else {
      if (!to || (e.matches('h2') && to.children.length)) { to = make('div', 'words'); e.before(to); }
      to.append(e);
    }
  }
  article.classList.add('margins'); article.append(big);
}

ESSAYS.puzzles = { wide: true, parts: {
  scale: () => `<div class="toybox" id="scale"><div class="sc-pic"></div><p class="soft">Tap a coin once for the left side, twice for the right, and a third time to take it off.</p><div class="sc-coins">${Array.from({ length: 12 }, (_, i) => `<button type="button" data-coin="${i}">${i + 1}<small></small></button>`).join('')}</div><div class="row"><button type="button" class="btn sc-weigh">Weigh</button><button type="button" class="btn line sc-clear">Clear the scale</button><button type="button" class="btn line sc-again">Start over</button></div><p class="sc-say" role="status"></p><div class="row sc-name" hidden><select aria-label="The fake coin">${Array.from({ length: 12 }, (_, i) => `<option value="${i}">Coin ${i + 1}</option>`).join('')}</select><button type="button" class="btn sc-heavy">is heavier</button><button type="button" class="btn sc-light">is lighter</button></div><ol class="sc-log"></ol></div>`,
  cipher: () => '<div class="toybox" id="cipher"><div class="ci-text"></div><div class="row"><button type="button" class="btn line ci-clear">Clear my guesses</button></div></div>',
  tower: () => `<div class="toybox" id="tower"><p class="soft">Click a pole to pick up its top disk, then click the pole where you want it. Or drag it.</p><div class="tw-stage"><svg viewBox="0 0 900 360" aria-hidden="true"><path class="tw-base" d="M20 330h860v22H20z"/><path class="tw-pole" d="M150 330V96M450 330V96M750 330V96"/><g class="tw-disks"></g></svg>${[0, 1, 2].map(i => `<button type="button" data-pole="${i}"></button>`).join('')}</div><p class="tw-say" role="status"></p><div class="row between"><div class="row tw-count"><button type="button" class="btn line tw-less" aria-label="One disk fewer">−</button><strong class="tw-size" aria-live="polite"></strong><button type="button" class="btn line tw-more" aria-label="One disk more">+</button></div><strong class="tw-moves"></strong><button type="button" class="btn line tw-again">Start over</button></div><p class="soft tw-best"></p></div>`,
  magic: () => { const sum = (cells, name) => `<span class="mq-sum" data-line="${cells}"><span class="sr">${name}: </span><b></b></span>`, cell = c => `<button type="button" data-cell="${c}"></button>`;
    return `<div class="toybox" id="magic"><p class="soft">Click a number, then click the square where you want it. Or drag it. The sums appear as you fill each line.</p><div class="mq-grid">${[0, 1, 2].map(r => `<span></span>${[0, 1, 2].map(c => cell(r * 3 + c)).join('')}${sum([0, 1, 2].map(c => r * 3 + c).join(''), `Row ${r + 1}`)}`).join('')}${sum('246', 'Diagonal from the top right')}${[0, 1, 2].map(c => sum(`${c}${c + 3}${c + 6}`, `Column ${c + 1}`)).join('')}${sum('048', 'Diagonal from the top left')}</div><div class="mq-tiles">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-tile="${n}"></button>`).join('')}</div><p class="mq-say" role="status"></p><div class="row"><button type="button" class="btn line mq-again">Start over</button></div></div>`; },
  run($) { magic($('#magic')); rows($('.essay-text')); scale($('#scale')); tower($('#tower')); cipher($('#cipher')); },
}, text: `
*You only get one chance per puzzle per lifetime.*

When I tell people the riddle about the bear, most of them give up after a few minutes and ask me for the answer. I never tell them.

If I gave you the answer, I’d be robbing you of the joy of solving it yourself. So there are no answers on this page. (Yes, you could look them up. Please don’t.)

With the best puzzles, you don’t need anybody to tell you that you’re right. When you know the answer, you *know* you know the answer.

And there’s no time limit. Go off and think about it for as long as you want. Share one with your family over dinner.

Here are some of my favorites, none of which I get credit for creating.

![A pencil drawing of a bear’s paw print, with five toes and long claws, next to the print of a hiking boot.](images/tracks.webp)

## What Color Is the Bear?

A hunter leaves his tent and walks one mile directly south, where he encounters bear tracks going west. He follows the tracks due west for one mile, then gives up and turns north. He walks one mile directly north, and arrives back at his tent.

What color is the bear?

(It’s not a joke, and everything you need is right there. I’ve seen kindergartners figure it out. Adults usually take longer.)

![A painting in the style of a medieval manuscript. A merchant in a red hat frowns at twelve identical gold coins on a table, next to an empty balance scale.](images/coins.webp)

## Twelve Gold Coins

You have twelve gold coins that look exactly alike. One of them is a fake. It weighs a tiny bit more than the others, or a tiny bit less, but you don’t know which.

You also have a balance scale, the old-fashioned kind with two pans. It can tell you which side is heavier, but not by how much.

You can use the scale three times. Find the fake, and say whether it’s heavier or lighter.

{{scale}}

(A warning: you can’t win this one by luck. The scale doesn’t decide which coin is the fake until you’ve left it no choice.)

![A painting of a puzzled census taker on a front porch, scratching his head over a clipboard, while a woman in an apron leans in the doorway, smiling.](images/census.webp)

## The Census Taker

A census taker knocks on a door and asks the woman who answers how many children she has, and how old they are.

“I have three daughters,” she says. “If you multiply their ages together, you get 36.”

“That’s not enough information,” he says.

“Well, I would tell you what the sum of their ages is, but that wouldn’t be enough information either.”

The census taker, exasperated, asks, “Can’t you tell me *anything* else?”

“My oldest daughter likes horses.”

Understanding dawns in the census taker’s eyes. “Thank you!” he says, and writes down their ages.

How old are they?

![A blueprint of a round manhole cover with a geometric pattern, drawn in white lines on dark blue.](images/manhole.webp)

## Why Are Manhole Covers Round?

There are many advantages to a round manhole cover, but one of them is absolutely critical. Which one?

Then see if you can come up with another shape that would work.

![A comic book panel of a red-haired girl at a desk at night, staring wide-eyed at a letter covered in strange symbols, with crumpled paper all around her.](images/secret.webp)

## A Secret Message

Every letter in this message has been swapped for a different one, and it’s the same swap all the way through. If one X stands for a T, they all do. (But that doesn’t mean a T stands for an X.) The spaces and the punctuation are real.

I did this with a group of fifth graders, and they loved it.

Click on a letter and type your guess.

{{cipher}}

![An old-fashioned engraving of three wooden poles on a base. Seven disks are stacked on the left pole, the biggest at the bottom and the smallest on top. The other two poles are empty.](images/tower.webp)

## The Tower

In 1883 the French mathematician Édouard Lucas invented a puzzle. There are three poles, and on one of them is a stack of disks, each a different size, with the biggest at the bottom and the smallest on top. Move the whole stack to another pole.

There are two rules:

1. Only one disk at a time can be moved.

2. Disks can only be placed on top of larger disks; a larger disk may never be placed on a smaller one.

Try it here, or with coins and three spots on the table. Start with three, then try four.

Solving it once is fun. But here’s the more interesting question: can you explain how to do it every time, for *any* number of disks, in the fewest possible moves?

{{tower}}

![A black and white drawing of an impossible building. Students in uniform climb staircases that run sideways, upside down and in a circle, past dozens of closed doors.](images/doors.webp)

## One Hundred Doors

A school has a hundred doors in a row, all closed, and a hundred students.

The first student opens every door. The second student goes to every second door and closes it. The third goes to every third door, and changes it: if it’s open, they close it, and if it’s closed, they open it. The fourth changes every fourth door, and so on, until all hundred students have had a turn.

Which doors are open at the end? And why those?

![A Chinese ink painting of a huge old turtle climbing out of a misty river. Its shell is divided into nine blank squares, three rows of three, and three villagers stare at it in astonishment.](images/turtle.webp)

## The Magic Square

Put the numbers 1 to 9 in a three-by-three square, one in each space, so that every row, every column and both diagonals have the same sum.

Play around with it for a little bit. Then pause, and ask yourself: what *must* be true about the solution?

{{magic}}

![Four people crowd together at the edge of a gorge at night: a giant of a man, an old man with a staff, a grinning child, and a boy pointing a flashlight at a rickety rope bridge that disappears into the dark.](images/flashlight-bridge.webp)

## Four People and a Flashlight

Four people need to cross a rickety bridge in the dark. It can only hold two of them at a time. They have one flashlight, and nobody can cross without it, so somebody always has to bring it back.

One of them can cross in 1 minute. One takes 2 minutes, one takes 5, and one takes 10. When two cross together, they go at the slower one’s speed.

Can you get everybody across in 17 minutes?

(There’s no trick. Nobody throws the flashlight, and nobody gets carried.)

## What does this have to do with programming?

You can solve every one of these with nothing harder than multiplication. What they take is the willingness to try something, notice what’s wrong with it, wonder why, and try something else.

That’s what programming is like, too. If one of these puzzles got under your skin, or your child’s, there’s a good chance programming would also be interesting.

I don’t mean that you solved it, or how long it took. I mean that you put it down, and then found yourself thinking about it again in the shower.

(Want puzzles that you solve *by* writing a program? There’s [a course for that](#course-puzzles).)
` };
}
