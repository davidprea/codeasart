/* Python examples inside a page: a Code tab and a Result tab. Python and p5.js download only when someone first opens a Result.
   pyExample(code, name) gives the HTML; startPyExamples(element) makes the tabs work.
   Programs that import p5 draw their result. All the others show what they print.
   sketchbookLink(code, name) is the address that opens a copy of a program in Sketchbook. */
{
const FROM = window.PYTHON_FROM ?? {
  python: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js',
  p5: 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.min.js',
};
const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const paint = code => code.replace(/(#.*)|("[^"]*")|\b(import|def|for|in|if|else|elif|while|global|return|and|or|not)\b|\b(\d+(?:\.\d+)?)\b|[&<>]/g,
  (m, note, text, word, number) => note ? `<i class="c">${safe(note)}</i>` : text ? `<i class="s">${safe(text)}</i>` : word ? `<i class="k">${word}</i>` : number ? `<i class="n">${number}</i>` : safe(m));

// Links to it use target="sketchbook" and no rel="noopener", so they all share one tab.
// The same address the visitor is on, with or without www, because each one keeps its own saved sketches.
const SKETCHBOOK = location.hostname.endsWith('codeasart.com') ? '/sketchbook/' : 'https://codeasart.com/sketchbook/';
window.sketchbookLink = (code, name) => `${SKETCHBOOK}#code=${LZString.compressToEncodedURIComponent(JSON.stringify({ code: code.trim() + '\n', name }))}`;

const draws = code => /^import p5$/m.test(code);

let count = 0;
window.pyExample = (code, name) => {
  const id = 'py' + ++count, tab = (kind, label, on) => `<button type="button" role="tab" id="${id}-${kind}" aria-controls="${id}-${kind}-panel" aria-selected="${on}" tabindex="${on ? 0 : -1}">${label}</button>`;
  return `<div class="py${draws(code) ? '' : ' prints'}"><div class="py-top"><div class="py-tabs" role="tablist" aria-label="${safe(name)}">${tab('code', 'Code', true)}${tab('result', 'Result', false)}</div><a href="${sketchbookLink(code, name)}" target="sketchbook">Open in Sketchbook</a></div>
    <div class="py-panels"><pre role="tabpanel" tabindex="0" id="${id}-code-panel" aria-labelledby="${id}-code"><code>${paint(code.trim())}</code></pre>
    <div class="py-result" role="tabpanel" id="${id}-result-panel" aria-labelledby="${id}-result" hidden><p role="status"></p>${draws(code) ? '<div class="py-canvas"></div>' : '<pre class="py-printed" aria-live="polite"></pre>'}</div></div></div>`;
};

/* ---------- Python and p5 ---------- */
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('Could not load ' + src)); }; document.head.append(s); });
// "import p5" in Python: every name is looked up on whichever drawing is running at that moment.
const P5_MODULE = `
import sys, types, js
class P5(types.ModuleType):
    def __getattr__(self, name):
        if name.startswith('__'):
            raise AttributeError(name)
        return getattr(js.pySketch, name)
sys.modules['p5'] = P5('p5')
`;
let loading = null, loadingP5 = null, printTo = null;
const getP5 = () => loadingP5 ??= script(FROM.p5).catch(e => { loadingP5 = null; throw e; });
const python = () => loading ??= (async () => {
  if (!window.loadPyodide) await script(FROM.python);
  const py = await loadPyodide(await FROM.options?.() ?? {}); py.runPython(P5_MODULE);
  py.setStdout({ batched: line => printTo ? printTo.append(line + '\n') : console.log(line) }); return py;
})().catch(e => { loading = null; throw e; });

const running = new Map(); // each open result, and its drawing
const seen = new IntersectionObserver(all => { for (const e of all) { const s = running.get(e.target); if (s?.moving) e.isIntersecting ? s.loop() : s.noLoop(); } });
function stop(box) { const s = running.get(box); if (!s) return; running.delete(box); seen.unobserve(box); s.remove(); box.replaceChildren(); }
addEventListener('hashchange', () => { for (const box of [...running.keys()]) stop(box); });

async function start(panel, code) {
  const say = panel.querySelector('p'), box = panel.querySelector('.py-canvas, .py-printed'), wanted = () => !panel.hidden && panel.isConnected;
  stop(box); if (!draws(code)) box.replaceChildren(); say.textContent = loading && window.loadPyodide ? '' : 'Getting Python ready. The first time takes a few seconds…';
  let py; try { if (draws(code)) await getP5(); py = await python(); } catch (e) { console.error(e); say.textContent = 'Python couldn’t load. Check your internet connection, then press Result again.'; return; }
  if (!wanted()) return;
  stop(box); say.textContent = '';
  const broke = e => { console.error(e); say.textContent = 'This example stopped: ' + String(e.message ?? e).trim().split('\n').pop(); running.get(box)?.noLoop(); };
  printTo = draws(code) ? null : box;
  try {
    if (printTo) box.replaceChildren();
    const names = py.runPython('{"__name__": "__main__"}'); py.runPython(code, { globals: names });
    if (printTo) return;
    const setup = names.get('setup'), draw = names.get('draw');
    box.classList.toggle('touch', /p5\.mouse/.test(code)); // these follow a finger, so the page must not scroll under it
    const call = (s, f) => { window.pySketch = s; try { f(); } catch (e) { broke(e); } };
    new p5(s => {
      running.set(box, s); s.moving = !!draw;
      s.setup = () => { call(s, setup); box.querySelector('canvas')?.setAttribute('aria-label', 'What this example draws'); };
      if (draw) s.draw = () => call(s, draw);
    }, box);
    seen.observe(box);
  } catch (e) { broke(e); }
}

/* ---------- tabs ---------- */
window.startPyExamples = root => root.querySelectorAll('.py').forEach(el => {
  const tabs = [...el.querySelectorAll('[role=tab]')], panels = [...el.querySelectorAll('[role=tabpanel]')], code = panels[0].textContent;
  const open = i => {
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; panels[n].hidden = n !== i; });
    i ? start(panels[1], code) : stop(panels[1].querySelector('.py-canvas, .py-printed'));
  };
  tabs.forEach((t, i) => {
    t.onclick = () => open(i);
    t.onkeydown = e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); tabs[1 - i].focus(); open(1 - i); };
  });
});
}
