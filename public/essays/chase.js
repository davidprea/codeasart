/* Chase the Mouse. In the text, `backticks` mark code, *asterisks* mark italics and [words](address) make a link. A blank line starts a new paragraph. */
{
const starter = `import p5

def setup():
    p5.createCanvas(400, 300)

def draw():
    p5.background("gold")
    p5.circle(p5.mouseX, p5.mouseY, 50)`;

const intro = `
Making a circle follow your mouse takes one line of code: draw the circle wherever the mouse is. ([Drawing with Python](#read-drawing) shows you how.)

It works, but it doesn’t move like anything real. Flick the mouse across the canvas and the circle is already there. One moment it’s standing still, the next it’s going as fast as your hand.

Nothing with mass can do that. A bowling ball, a bicycle and you all need a push to get moving, and time to get up to speed. Stopping takes a push, too. Isaac Newton worked out the rules more than 300 years ago, and there are only three. [NASA has a short explanation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/).

So let’s make the circle act as if it has mass, in three steps. You’ll see demos of the first two, but not the code. That part is yours.`;

const steps = [
  { title: '1. Give it a speed limit', demo: 'steady', text: `
Start with [the program where the circle jumps to the mouse]({{starter}}). Change it so the circle always heads for the mouse, but only moves 5 pixels each time \`draw\` runs. Your hand is faster than that. Try to get away from it.

The circle has to remember where it is, so you’ll need an \`x\` and a \`y\` that start at the top of the program.

Begin with left and right only. Is the mouse to the left of the circle, or to the right? Once that works, add up and down.

Now watch it go diagonally. Is it faster than it should be? Say the mouse is 30 pixels across from the circle and 40 pixels down. How far away is that in a straight line? If you can only go 5 pixels along that line, how many of them are across, and how many are down?

One more thing. Hold the mouse still and let the circle catch up. Why does it shiver when it gets there?` },
  { title: '2. Make it slow to start', demo: 'gradual', text: `
In step 1, the circle goes from 0 to 5 all at once. Now make it build up. It starts at 0, and each time \`draw\` runs, its speed goes up a tiny bit, until it reaches the same top speed as before. In the demo, the tiny bit is 0.05.

So the speed can’t be a number you type once anymore. It has to be a variable, and it has to change.

Two things are still easy for this circle. It can turn in any direction without slowing down. And when it reaches the mouse, it stops dead and its speed goes back to 0.

The shiver is gone, too. What could the circle check before it takes its last step?

Lead it around for a minute. The start looks right. What still looks wrong?` },
  { title: '3. Make it hard to stop', text: `
Stopping dead is just as impossible as starting at full speed. So now limit the brakes, too. The circle speeds up toward the mouse, and once it has gone past, it has to brake before it can turn around. Each time \`draw\` runs, its speed can only drop by a small amount.

Go back to left and right only for this one. Braking is much harder to think about in two directions at once. And your speed needs to know which way it’s going. What if moving left were a speed below 0?

Here’s how you’ll know you got it right. Hold the mouse still, and the circle misses. It should overshoot, swing back, miss by a little less, and finally settle down.

Yours never settles? You’re close. Look at how quickly it speeds up, and how quickly it brakes. What would have to change to make each swing smaller than the last?

When it works left and right, add up and down.` },
];

const link = sketchbookLink(starter, 'Chase the mouse');
const words = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, name, to) => to === '{{starter}}' ? `<a href="${link}" target="sketchbook">${name}</a>` : `<a href="${to}">${name}</a>`);
const blocks = t => t.trim().split(/\n\s*\n/).map(b => `<p>${words(b)}</p>`).join('');
const demo = s => `<div class="chase"><canvas data-chase="${s.demo}" tabindex="0" role="img" aria-label="Demo of step ${s.title[0]}: a circle that follows your mouse. The arrow keys work, too."></canvas></div>`;
const yours = `<div class="chase yours"><h3>No demo for this one</h3><p>The result is really cool. To see it, you’ll have to build it yourself.</p><a class="btn" href="${link}" target="sketchbook">Open Sketchbook</a></div>`;

/* The demos. Sizes and speeds are the same as in Sketchbook: a canvas 400 across and 300 down, moving 60 times a second. */
const WIDE = 400, HIGH = 300, TOP = 5, GAIN = 0.05;
const move = {
  // Always a whole step, even when the mouse is closer than that. That's the shiver.
  steady(c, across, down, far) { c.speed = TOP; c.x += across / far * TOP; c.y += down / far * TOP; },
  gradual(c, across, down, far) {
    c.speed = Math.min(TOP, c.speed + GAIN);
    if (far <= c.speed) { c.x += across; c.y += down; c.speed = 0; } else { c.x += across / far * c.speed; c.y += down / far * c.speed; }
  },
};
function chase(canvas) {
  const g = canvas.getContext('2d'), c = { x: 200.4, y: 150.3, speed: 0 }; let goal = null, seen = false, last = 0, owed = 0;
  const draw = () => {
    const k = canvas.clientWidth / WIDE * Math.min(devicePixelRatio || 1, 2), w = Math.round(WIDE * k), h = Math.round(HIGH * k);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#ffd84d'; g.fillRect(0, 0, WIDE, HIGH);
    g.beginPath(); g.arc(c.x, c.y, 25, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#10272b'; g.stroke();
    g.fillStyle = '#10272b'; g.font = '650 16px "Atkinson Hyperlegible Next", Verdana, sans-serif';
    g.textAlign = 'left'; g.fillText(`Speed: ${+c.speed.toFixed(1)}`, 14, 26);
    if (goal) { g.beginPath(); g.arc(goal.x, goal.y, 3.5, 0, 7); g.fillStyle = '#b03318'; g.fill(); }
    else { g.textAlign = 'center'; g.fillText(matchMedia('(hover: none)').matches ? 'Drag your finger around in here' : 'Move your mouse around in here', WIDE / 2, 220); }
  };
  const frame = now => {
    if (!canvas.isConnected) return watch.disconnect(); if (!seen) return;
    owed = Math.min(owed + (now - last) * 60 / 1000, 6); last = now; // the same speed on every screen, fast or slow
    for (; owed >= 1; owed--) if (goal) { const across = goal.x - c.x, down = goal.y - c.y, far = Math.hypot(across, down); if (far) move[canvas.dataset.chase](c, across, down, far); }
    draw(); requestAnimationFrame(frame);
  };
  const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; last = performance.now(); requestAnimationFrame(frame); } else if (!e.isIntersecting) seen = false; });
  const inside = (n, most) => Math.max(0, Math.min(most, n));
  canvas.onpointermove = canvas.onpointerdown = e => { const r = canvas.getBoundingClientRect(); goal = { x: inside((e.clientX - r.left) / r.width * WIDE, WIDE), y: inside((e.clientY - r.top) / r.height * HIGH, HIGH) }; };
  canvas.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); goal ??= { x: 200, y: 150 }; goal = { x: inside(goal.x + d[0] * 20, WIDE), y: inside(goal.y + d[1] * 20, HIGH) }; };
  draw(); watch.observe(canvas);
}

ESSAYS.chase = { wide: true, text: '{{page}}', parts: {
  page: () => `<div class="stack narrow">${blocks(intro)}</div>${steps.map(s => `<section class="cmd"><div class="stack"><h2>${s.title}</h2>${blocks(s.text)}</div>${s.demo ? demo(s) : yours}</section>`).join('')}`,
  run() { document.querySelectorAll('[data-chase]').forEach(chase); },
} };
}
