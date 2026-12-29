/* The page is built from the list below. In the explanations, `backticks` mark code, *asterisks* mark italics and [words](#read-id) make a link.
   Each command is [its name as you would type it, the explanation, the example program, and sometimes a labeled picture]. */
{
const setup = lines => `import p5

def setup():
    p5.createCanvas(400, 300)
${lines.trim().split('\n').map(l => l && '    ' + l).join('\n')}`;
const moving = lines => `import p5

def setup():
    p5.createCanvas(400, 300)

def draw():
${lines.trim().split('\n').map(l => l && '    ' + l).join('\n')}`;

// A small picture with each (x, y) pair labeled at its own corner. A corner is [across, down, where its label goes]. The pairs in the heading get the same colors.
const pairColors = ['#b03318', '#0b6b6a', '#1d4fa3', '#8a5a00'];
const labeled = (name, corners) => `<svg class="pairs" viewBox="0 0 320 190" role="img" aria-label="${name}: ${corners.map((c, i) => `corner ${i + 1} is x${i + 1}, y${i + 1}`).join('; ')}">
  <polygon points="${corners.map(c => c.slice(0, 2)).join(' ')}"/>
  ${corners.map(([x, y, side], i) => `<g fill="${pairColors[i]}"><circle cx="${x}" cy="${y}" r="6"/><text x="${x}" y="${y + (side === 'above' ? -15 : 28)}" text-anchor="middle">(x${i + 1}, y${i + 1})</text></g>`).join('')}</svg>`;

const intro = `
You don’t need many words to draw with Python. There are 22 on this page, and they’re enough for a game, a cartoon or the Mandelbrot set.

They come from a library called *p5*. A library is code somebody else wrote so you can use it. That’s why each program starts with \`import p5\`, and why each word has \`p5.\` in front of it.

Every example is a whole program. Read the code first and guess what it draws. Then press *Result*. To change it and see what happens, press *Open in Sketchbook*. You’ll get your own copy.`;

const sections = [
  { id: 'canvas', title: 'Canvas', intro: 'Before you can draw, you need something to draw on. The canvas is a grid of tiny dots, called pixels. You say where things go with two numbers: how far across, then how far *down*. The top left corner is 0, 0. If you’re used to graphs in math class, it’s upside down.\n\nEverything inside `setup` runs once, when the program starts.', commands: [
    ['createCanvas(width, height)', 'Makes the canvas, so many pixels wide and so many tall. It goes first in `setup`, and you only need it once.', setup(`p5.background("gold")`)],
    ['background(color)', 'Paints the whole canvas one color, including anything you already drew. This program draws two circles. Why do you only see one?', setup(`
p5.circle(200, 150, 250)
p5.background("midnightblue")
p5.circle(200, 150, 80)`)],
    ['width, p5.height', 'The size of your canvas. These are numbers, not commands, so they don’t get parentheses. Use them and your drawing still fits when you change the size of the canvas.', setup(`
p5.background("white")
p5.line(0, 0, p5.width, p5.height)
p5.line(p5.width, 0, 0, p5.height)
p5.circle(p5.width / 2, p5.height / 2, 100)`)],
  ] },
  { id: 'drawing', title: 'Drawing', intro: 'Seven shapes. Whatever you draw last goes on top.', commands: [
    ['point(x, y)', 'One dot. It’s tiny, so this example makes it fatter with `strokeWeight`. With enough dots you can draw anything at all, including the [Mandelbrot set](#read-mandelbrot).', setup(`
p5.background("white")
p5.strokeWeight(8)
for x in range(20, 400, 20):
    p5.point(x, 280 - x * x / 600)`)],
    ['line(x1, y1, x2, y2)', 'A straight line from one place to another. The numbers come in pairs. The first pair is where the line starts, and the second is where it ends.', setup(`
p5.background("white")
for x in range(0, 401, 20):
    p5.line(200, 20, x, 280)`), labeled('A line', [[70, 60, 'above'], [250, 130, 'below']])],
    ['circle(x, y, size)', 'The first two numbers are the *center*. The third is how wide the circle is, all the way across. (That’s the diameter, not the radius.) Why does this program draw the big ones first?', setup(`
p5.background("white")
for size in range(280, 0, -40):
    p5.circle(200, 150, size)`)],
    ['ellipse(x, y, width, height)', 'A squashed circle. It works like `circle`, but the width and the height can be different.', setup(`
p5.background("gold")
p5.ellipse(130, 150, 120, 180)
p5.ellipse(270, 150, 120, 180)
p5.fill("black")
p5.circle(150, 170, 50)
p5.circle(290, 170, 50)`)],
    ['rect(x, y, width, height)', 'A rectangle. Watch out: `x` and `y` are the *top left corner*, not the center. Make the width and height the same and you have a square.', setup(`
p5.background("white")
for i in range(6):
    p5.rect(20 + i * 60, 230 - i * 40, 60, 40)`)],
    ['triangle(x1, y1, x2, y2, x3, y3)', 'The numbers come in pairs, one pair for each corner: how far across, then how far down. You can start at any corner.', setup(`
p5.background("white")
p5.triangle(200, 40, 60, 260, 340, 260)`), labeled('A triangle', [[160, 38, 'above'], [70, 150, 'below'], [250, 150, 'below']])],
    ['quad(x1, y1, x2, y2, x3, y3, x4, y4)', 'Four corners, so four pairs. Here the order matters: go around the edge, as if you were drawing it with a pencil. If you jump across the middle, you get a bow tie, like the second one in the example.', setup(`
p5.background("white")
p5.quad(50, 60, 180, 60, 150, 240, 20, 240)
p5.quad(250, 60, 380, 240, 380, 60, 250, 240)`), labeled('A four-sided shape', [[90, 40, 'above'], [250, 40, 'above'], [220, 150, 'below'], [60, 150, 'below']])],
  ] },
  { id: 'shapes', title: 'Shapes', intro: 'When you need more than four corners, make your own shape. These three always work together.', commands: [
    ['beginShape()', 'Says “I’m about to list some corners.” Nothing appears yet.', setup(`
p5.background("skyblue")
p5.beginShape()
p5.vertex(200, 40)
p5.vertex(320, 130)
p5.vertex(320, 260)
p5.vertex(80, 260)
p5.vertex(80, 130)
p5.endShape(p5.CLOSE)`)],
    ['vertex(x, y)', 'One corner. Use as many as you want, going around the edge. You can also put `vertex` in a loop, so a shape can have a thousand corners and you only type one.', setup(`
p5.background("white")
p5.noFill()
p5.beginShape()
for i in range(11):
    p5.vertex(i * 40, 100 + (i % 2) * 100)
p5.endShape()`)],
    ['endShape()', 'Finishes the shape and draws it. Leave the parentheses empty and the outline stays open. Put `p5.CLOSE` inside and it draws one more line, back to the first corner.', setup(`
p5.background("white")
p5.beginShape()
p5.vertex(40, 60)
p5.vertex(160, 60)
p5.vertex(160, 240)
p5.endShape()

p5.beginShape()
p5.vertex(240, 60)
p5.vertex(360, 60)
p5.vertex(360, 240)
p5.endShape(p5.CLOSE)`)],
  ] },
  { id: 'color', title: 'Color and Line', intro: 'These don’t draw anything. They’re like picking up a different marker: everything you draw *afterward* uses it, until you pick up another one.', commands: [
    ['fill(color)', 'The color inside a shape. You can say it a few ways:\n- A name or a web color: `"tomato"` or `"#0b6b6a"`\n- One number, for gray: 0 is black and 255 is white\n- Three numbers: how much red, green and blue, each from 0 to 255\n- A fourth number makes it see-through. 0 is invisible and 255 is solid.', setup(`
p5.background("white")
p5.fill("tomato")
p5.circle(110, 110, 140)
p5.fill(180)
p5.circle(290, 110, 140)
p5.fill(0, 100, 255, 120)
p5.circle(200, 180, 180)`)],
    ['noFill()', 'Leaves shapes empty, so you can see what’s behind them.', setup(`
p5.background("white")
p5.noFill()
for x in range(100, 301, 50):
    p5.circle(x, 150, 150)`)],
    ['stroke(color)', 'The color of points, lines and outlines. It takes the same kinds of colors as `fill`. In this example the amount of red goes up a little with every line.', setup(`
p5.background("white")
p5.strokeWeight(10)
for x in range(20, 400, 20):
    p5.stroke(x * 0.6, 80, 200)
    p5.line(x, 40, x, 260)`)],
    ['noStroke()', 'No outlines. Shapes of the same color melt together, which is how you get one cloud out of four circles.', setup(`
p5.background("skyblue")
p5.noStroke()
p5.fill("white")
p5.circle(130, 170, 90)
p5.circle(180, 140, 120)
p5.circle(240, 150, 100)
p5.circle(285, 175, 70)`)],
    ['strokeWeight(size)', 'How thick your points, lines and outlines are, in pixels. It starts at 1.', setup(`
p5.background("white")
for i in range(1, 10):
    p5.strokeWeight(i * 2)
    p5.line(40, i * 30, 360, i * 30)`)],
  ] },
  { id: 'mouse', title: 'Mouse', intro: 'These are numbers and answers, not commands, so they don’t get parentheses. *p5* keeps them up to date for you.\n\nTo keep checking them, the program needs a second part, called `draw`. Everything inside `draw` runs again and again. (There’s more about that in the next section.) On a phone or tablet, use your finger.', commands: [
    ['mouseX', 'How far across the mouse is. At the left edge it’s 0.', moving(`
p5.background("white")
p5.line(p5.mouseX, 0, p5.mouseX, p5.height)`)],
    ['mouseY', 'How far *down* the mouse is. It doesn’t have to be a position. It’s only a number, so you can use it for anything. Here it’s the size of a circle.', moving(`
p5.background("white")
p5.circle(200, 150, p5.mouseY)`)],
    ['mouseIsPressed', 'Either `True` or `False`: is somebody holding the button down right now? That makes it perfect for an `if`.', moving(`
p5.background("white")
if p5.mouseIsPressed:
    p5.fill("tomato")
else:
    p5.fill("gold")
p5.circle(p5.mouseX, p5.mouseY, 80)`)],
  ] },
  { id: 'motion', title: 'Making Things Move', intro: 'There’s no command for this. There are three ideas.', commands: [
    ['*draw* runs over and over', 'You never call `draw` yourself. *p5* does it for you, about 60 times a second, until you stop the program. This one draws a single circle in a random place. One circle, 60 times a second.', `import p5
import random

def setup():
    p5.createCanvas(400, 300)
    p5.background("white")

def draw():
    x = random.randint(0, 400)
    y = random.randint(0, 300)
    p5.circle(x, y, 20)`],
    ['Nothing really moves', 'You cover up the old picture with `background`, then draw a new one somewhere slightly different. Do that fast enough and it looks like motion. Movies work the same way.', moving(`
p5.background("gold")
p5.circle(p5.mouseX, p5.mouseY, 50)`)],
    ['Forget to erase, and you get a trail', 'This is the same program with one line moved. Now `background` is in `setup`, so it only runs once and the old circles stay. It’s a mistake worth making on purpose.', `import p5

def setup():
    p5.createCanvas(400, 300)
    p5.background("gold")

def draw():
    p5.circle(p5.mouseX, p5.mouseY, 50)`],
    ['Remember where you were', 'To move by itself, a ball has to remember where it is. So `x` starts out at the top, outside `draw`. If you put `x = 0` inside `draw`, the ball would go back to the beginning 60 times a second.\n\nThe line `global x` is the ugly part. It tells Python that you want to change the `x` at the top, not make a new one.\n\nThis ball sails off the edge and never comes back. How would you get it to turn around?', `import p5

x = 0

def setup():
    p5.createCanvas(400, 300)

def draw():
    global x
    p5.background("white")
    p5.circle(x, 150, 60)
    x = x + 2`],
  ] },
  { id: 'together', title: 'All Together', intro: '', commands: [
    ['A boat', 'Everything here is on this page. Move the mouse to sail, and hold the button down to make it night.\n\nCan you find the line that makes the waves move? What happens to them when `drift` gets to 80, and why don’t you see it?', `import p5

drift = 0

def setup():
    p5.createCanvas(400, 300)

def draw():
    global drift
    if p5.mouseIsPressed:
        p5.background("midnightblue")
    else:
        p5.background("gold")

    # The sun, or the moon
    p5.noStroke()
    p5.fill("white")
    p5.circle(320, 70, 70)

    # The boat goes wherever the mouse is
    x = p5.mouseX
    p5.fill("firebrick")
    p5.quad(x - 75, 185, x + 75, 185, x + 45, 240, x - 45, 240)
    p5.fill("white")
    p5.triangle(x + 6, 50, x + 6, 172, x + 68, 172)
    p5.fill("tomato")
    p5.triangle(x - 6, 75, x - 6, 172, x - 52, 172)
    p5.stroke("black")
    p5.strokeWeight(4)
    p5.line(x, 40, x, 185)

    # The sea is one big shape with a zigzag top
    p5.noStroke()
    p5.fill("teal")
    p5.beginShape()
    p5.vertex(-80, 300)
    for i in range(14):
        p5.vertex(i * 40 - 80 + drift, 215 + (i % 2) * 15)
    p5.vertex(520, 300)
    p5.endShape(p5.CLOSE)

    drift = drift + 1
    if drift == 80:
        drift = 0`],
  ] },
];

const outro = `
## What’s missing, on purpose

*p5* can do a lot more than this. It has commands that turn things, stretch them and measure the distance between them: \`rotate\`, \`translate\`, \`scale\`, \`dist\`, \`lerp\` and \`map\`. They aren’t on this page because each one is only a few lines of math, and you can work it out yourself.

Start with this one. How far is the mouse from the middle of the canvas?

These examples run on Pyodide, which is Python inside your browser, and on p5.js.. [See the credits](#credits).`;

const words = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\((#[\w-]+)\)/g, '<a href="$2">$1</a>');
const blocks = t => t.trim().split('\n\n').map(b => { const [first, ...items] = b.split('\n- '); return b.startsWith('## ') ? `<h2>${words(b.slice(3))}</h2>` : `<p>${words(first)}</p>${items.length ? `<ul>${items.map(i => `<li>${words(i)}</li>`).join('')}</ul>` : ''}`; }).join('');
// What the copy is called in Sketchbook: "circle", "A boat"
const title = t => t.replace(/[*`]/g, '').replace(/\(.*/, '').replace(', p5.', ' and ');
// Code names get "p5." in front. Headings that are ideas, not commands, have a capital letter or an asterisk.
const heading = n => /^[a-z]/.test(n) ? `<code>${words(`p5.${n}`).replace(/([,(.])/g, '$1<wbr>')}</code>` : words(n);
const inPairs = html => html.replace(/x(\d), ?(?:<wbr>)? ?y\1/g, (m, n) => `<span style="color:${pairColors[n - 1]}">${m}</span>`);
const command = ([name, text, code, picture]) => `<div class="cmd"><div class="stack"><h3>${picture ? inPairs(heading(name)) : heading(name)}</h3>${blocks(text)}${picture ?? ''}</div>${pyExample(code, title(name))}</div>`;

ESSAYS.drawing = { wide: true, sections, text: '{{page}}', parts: {
  page: () => `<div class="stack narrow">${blocks(intro)}</div>
    <div class="row jump" role="group" aria-label="Jump to a section">${sections.map(s => `<button class="btn line" type="button" data-to="${s.id}">${s.title}</button>`).join('')}</div>
    ${sections.map(s => `<section class="cmds" id="part-${s.id}"><div class="stack narrow"><h2 tabindex="-1">${s.title}</h2>${s.intro && blocks(s.intro)}</div>${s.commands.map(command).join('')}</section>`).join('')}
    <div class="stack narrow">${blocks(outro)}</div>`,
  run($) {
    const page = $('.essay-text'); startPyExamples(page);
    page.querySelectorAll('[data-to]').forEach(b => b.onclick = () => { const h = $(`#part-${b.dataset.to} h2`); h.focus({ preventScroll: true }); h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  },
} };
}
