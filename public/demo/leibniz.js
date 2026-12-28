/* The graphics in the essay "Staring at the Ceiling" (essays/ceiling.js): a table of halved fractions, a slider that cancels them, the last fraction shrinking, and Newton’s Latin with its pop-up translation. */
const leibniz = (() => {
  const fr = (a, b) => `<span class="fr" role="img" aria-label="${a} over ${b.replace(/<[^>]+>/g, '')}"><span>${a}</span><span>${b}</span></span>`;
  const N = '<i>n</i>', N1 = '<i>n</i> + 1', dots = '<span class="dots" role="img" aria-label="and so on">⋮</span>';

  const halves = () => `<div class="lz-wrap"><table class="lz lz-halves"><tbody>
    <tr><th scope="row">The problem</th>${[1, 3, 6, 10, 15].map(t => `<td>${t === 1 ? '1' : fr('1', String(t))}</td>`).join('')}<td>…</td></tr>
    <tr><th scope="row">Cut in half</th>${[2, 6, 12, 20, 30].map(t => `<td>${fr('1', String(t))}</td>`).join('')}<td>…</td></tr>
    <tr><th scope="row">Look at the bottoms</th>${[1, 2, 3, 4, 5].map(k => `<td>${k} × ${k + 1}</td>`).join('')}<td>…</td></tr>
  </tbody></table></div>`;

  // Each row is [the half, the number added, the number taken away]. Pair p is what row p takes away and row p + 1 puts back.
  const rows = [1, 2, 3, 4, 5].map(k => [fr('1', String(k * (k + 1))), k === 1 ? '1' : fr('1', String(k)), fr('1', String(k + 1))]);
  rows.push([dots, dots, dots], [fr('1', `${N}(${N1})`), fr('1', N), fr('1', N1)]);
  const last = rows.length - 1;
  const cell = (html, pair) => `<td><span class="x"${pair >= 0 && pair < last ? ` data-pair="${pair}"` : ''}>${html}</span></td>`;
  const slider = () => `<div class="lz-play"><table class="lz lz-cancel"><thead><tr><th scope="col">Half</th><th></th><th scope="col">Add</th><th></th><th scope="col">Take away</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr><td>${r[0]}</td><td>${i === last - 1 ? '' : '='}</td>${cell(r[1], i - 1)}<td>${i === last - 1 ? '' : '−'}</td>${cell(r[2], i)}</tr>`).join('')}
  </tbody></table>
  <div class="lz-control"><label for="lz">Drag to cancel</label><input id="lz" type="range" min="0" max="${last}" step="1" value="0"></div>
  <p class="lz-say" id="lzsay" role="status"></p></div>`;

  const shrink = () => `<figure class="lz-shrink"><p>The bigger <i>n</i> gets, the tinier that last fraction gets.</p><div>${[['1', '2'], ['10', '11'], ['100', '101'], ['1,000', '1,001'], ['1,000,000', '1,000,001']].map(([n, b], i) => `<div><div class="s${i}">${fr('1', b)}</div><small><i>n</i> = ${n}</small></div>`).join('')}</div></figure>`;

  // Latin from the 3rd edition (1726); English by Andrew Motte (1729).
  const newton = () => `<figure class="latin"><button type="button" lang="la" aria-describedby="english" aria-expanded="false"><img src="images/newton.webp" alt="Quantitates, ut &amp; quantitatum rationes, quæ ad æqualitatem tempore quovis finito constanter tendunt, &amp; ante finem temporis illius propius ad invicem accedunt quam pro data quavis differentia, fiunt ultimo æquales." width="1360" height="544"><span>Quantitates, ut &amp; quantitatum rationes, quæ ad æqualitatem tempore quovis finito constanter tendunt, &amp; ante finem temporis illius propius ad invicem accedunt quam pro data quavis differentia, fiunt ultimo æquales.</span></button>
    <figcaption>Isaac Newton, <i>Principia</i>, Book 1, Lemma 1. (Point at the Latin, or tap it, for the English.)</figcaption>
    <div class="pop" id="english" role="tooltip">“Quantities, and the ratios of quantities, which in any finite time converge continually to equality, and before the end of that time approach nearer the one to the other than by any given difference, become ultimately equal.”</div></figure>`;
  const popup = $ => {
    const box = $('.latin'), b = $('.latin button'), pop = $('#english');
    const show = on => { if (on) pop.classList.toggle('up', box.getBoundingClientRect().bottom + pop.offsetHeight > innerHeight); pop.classList.toggle('on', on); b.setAttribute('aria-expanded', on); };
    b.onpointerenter = e => { if (e.pointerType === 'mouse') show(true); };
    box.onpointerleave = e => { if (e.pointerType === 'mouse') show(false); };
    b.onclick = e => show(e.detail && matchMedia('(hover: hover)').matches ? true : !pop.classList.contains('on'));
    b.onblur = () => show(false); b.onkeydown = e => { if (e.key === 'Escape') show(false); };
  };

  const say = v => v === 0 ? 'Nothing is crossed off yet.'
    : v < last - 1 ? `The first ${['', 'two', 'three', 'four', 'five'][v]} rows add up to 1 − ${fr('1', String(v + 2))}`
    : v < last ? 'And so on, row after row…'
    : `All that’s left is 1 − ${fr('1', N1)}`;
  const run = $ => {
    const s = $('#lz'), marks = [...document.querySelectorAll('[data-pair]')];
    const draw = () => { const v = +s.value; marks.forEach(m => m.classList.toggle('off', +m.dataset.pair < v)); s.setAttribute('aria-valuetext', `${v} of ${last} pairs crossed off`); $('#lzsay').innerHTML = say(v); };
    s.oninput = draw; draw(); popup($);
  };
  return { halves, slider, shrink, newton, run };
})();
