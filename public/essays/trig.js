/* Edit the text between the last pair of backticks. A blank line starts a new paragraph; *word* is italic; - starts a bullet; ## is a heading; {{triangles}}, {{circle}}, {{formulas}}, {{example}} and {{sketch}} are the pieces just below. */
{
const power = n => n === 1 ? '<mi>x</mi>' : `<msup><mi>x</mi><mn>${n}</mn></msup>`;
const formula = (name, start, terms) => `<math display="block"><mi>${name}</mi><mspace width=".2em"/><mi>x</mi><mo>=</mo>${start}${terms.map(([n, under], i) => `<mo>${i % 2 ? '+' : '−'}</mo><mfrac>${power(n)}<mn>${under}</mn></mfrac>`).join('')}<mo>+</mo><mo>⋯</mo></math>`;

// A 3:4:5 right triangle, its lower left corner at x, drawn `size` times as big. Each side keeps its color at both sizes.
const triangle = (x, size) => {
  const unit = 42 * size, floor = 292, right = x + 4 * unit, roof = floor - 3 * unit, corner = 18;
  const side = (x1, y1, x2, y2, color) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}"/>`;
  const label = (tx, ty, n, color, anchor = 'middle') => `<text x="${tx}" y="${ty}" fill="${color}" text-anchor="${anchor}">${n * size}</text>`;
  return `<path d="M${x} ${floor}H${right}V${roof}Z" fill="#dff3ec"/><path d="M${right - corner} ${floor}v-${corner}h${corner}" fill="none" stroke="#2f4246" stroke-width="2"/>`
    + side(x, floor, right, floor, '#0b6b6a') + side(right, floor, right, roof, '#b03318') + side(x, floor, right, roof, '#10272b')
    + label(x + 2 * unit, floor + 36, 4, '#0b6b6a') + label(right + 14, floor - 1.5 * unit + 10, 3, '#b03318', 'start') + label(x + 2 * unit - 14, floor - 1.5 * unit - 12, 5, '#10272b', 'end');
};

ESSAYS.trig = { parts: {
  triangles: () => `<svg class="triangles" viewBox="0 0 680 340" role="img" aria-label="Two right triangles with the same shape. The small one has sides 3, 4 and 5. The big one is twice the size, with sides 6, 8 and 10.">${triangle(16, 1)}${triangle(286, 2)}</svg>`,
  circle: () => `<div class="sweep"><svg id="sweep" viewBox="0 0 680 440" role="img" aria-label="A circle of radius 1 on a pair of axes. A line from the center to the edge makes a right triangle. Its height is the sine and its base is the cosine."></svg>
    <div class="row"><label for="angle">Angle <output id="degrees" for="angle"></output></label><input id="angle" type="range" min="0" max="360" value="37"><button class="btn line" id="around" type="button">Sweep around</button></div></div>`,
  formulas: () => `<div class="formulas" tabindex="0" role="group" aria-label="The Taylor series for sine and cosine">${formula('sin', power(1), [[3, 6], [5, 120], [7, 5040]])}${formula('cos', '<mn>1</mn>', [[2, 2], [4, 24], [6, 720]])}</div>`,
  example: () => `<table class="sums"><thead><tr><th scope="col">Add this</th><th scope="col">It equals</th><th scope="col">Total so far</th></tr></thead><tbody>
    <tr><td><i>x</i></td><td>0.5236</td><td>0.5236</td></tr>
    <tr><td>− <i>x</i>³/6</td><td>−0.0239</td><td>0.4997</td></tr>
    <tr><td>+ <i>x</i>⁵/120</td><td>0.0003</td><td>0.5000</td></tr></tbody></table>`,
  // A starting point, not the answer: the reader adds the terms.
  sketch: () => `<p><a class="btn" href="${sketchbookLink(`import math
import p5

def my_sine(x):
    total = x
    # That's the first term. Add the rest here.
    return total

def setup():
    p5.createCanvas(400, 300)
    p5.background("white")
    p5.strokeWeight(4)
    for across in range(400):
        x = (across - 200) / 40

        # Python's sine is gold. Yours is red.
        p5.stroke("gold")
        p5.point(across, 150 - 100 * math.sin(x))
        p5.stroke("tomato")
        p5.point(across, 150 - 100 * my_sine(x))
`, 'My own sine')}" target="_blank" rel="noopener">Try it in Sketchbook</a></p>`,
  // Draws the circle for {{circle}}. The colors match the triangles: height, base and long side.
  run($) {
    const svg = $('#sweep'), slider = $('#angle'), button = $('#around'), cx = 340, cy = 220, R = 170;
    const number = v => v.toFixed(2).replace(/^-(0\.00)$/, '$1').replace('-', '−');
    let frame = 0, held = false;
    const draw = () => {
      const a = slider.value * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), x = cx + R * cos, y = cy - R * sin;
      const right = cos >= 0 ? 1 : -1, up = sin >= 0 ? 1 : -1, corner = Math.min(16, R * Math.abs(cos), R * Math.abs(sin));
      const wedge = `M${cx} ${cy}H${cx + 44}A44 44 0 ${a > Math.PI ? 1 : 0} 0 ${cx + 44 * cos} ${cy - 44 * sin}Z`;
      svg.innerHTML = `<path d="M${cx - 215} ${cy}H${cx + 215}M${cx} ${cy - 210}V${cy + 210}" stroke="#a9b5b3" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2f4246" stroke-width="2.5"/>
        <path d="M${cx} ${cy}H${x}V${y}Z" fill="#dff3ec"/>
        ${+slider.value === 360 ? `<circle cx="${cx}" cy="${cy}" r="44" fill="#ffd84d"/>` : `<path d="${wedge}" fill="#ffd84d"/>`}
        <path d="M${x - right * corner} ${cy}v${-up * corner}h${right * corner}" fill="none" stroke="#2f4246" stroke-width="2"/>
        <line x1="${cx}" y1="${cy}" x2="${x}" y2="${cy}" stroke="#0b6b6a"/><line x1="${x}" y1="${cy}" x2="${x}" y2="${y}" stroke="#b03318"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#10272b"/>
        <text x="${(cx + x) / 2 - right * Math.abs(sin) * 18}" y="${(cy + y) / 2 - up * Math.abs(cos) * 18 + 10}" fill="#10272b" text-anchor="middle">1</text>
        <text x="${(cx + x) / 2}" y="${cy + (up > 0 ? 34 : -14)}" fill="#0b6b6a" text-anchor="middle">cosine ${number(cos)}</text>
        <text x="${x + right * 14}" y="${(cy + y) / 2 + 10}" fill="#b03318" text-anchor="${right > 0 ? 'start' : 'end'}">sine ${number(sin)}</text>
        <circle cx="${x}" cy="${y}" r="9" fill="#10272b"/><circle class="grip" cx="${x}" cy="${y}" r="34" fill="transparent"/>`;
      $('#degrees').textContent = `${Math.round(slider.value)}°`;
    };
    const stop = () => cancelAnimationFrame(frame);
    slider.oninput = () => { stop(); draw(); };
    svg.onpointerdown = e => { if (!e.target.matches('.grip')) return; stop(); held = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); };
    svg.onpointermove = e => {
      if (!held) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      slider.value = (Math.atan2(cy - p.y, p.x - cx) * 180 / Math.PI + 360) % 360; draw();
    };
    svg.onpointerup = svg.onpointercancel = () => { held = false; };
    button.hidden = matchMedia('(prefers-reduced-motion: reduce)').matches;
    button.onclick = () => {
      stop(); const from = +slider.value, began = performance.now();
      const step = now => {
        if (!svg.isConnected) return;
        const p = Math.min(1, Math.max(0, (now - began) / 9000));
        slider.value = (from + 360 * p) % 360; draw(); if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    draw();
  },
}, text: `
Press the *cos* button on a calculator and out comes a number. But where does it come from?

## Same shape, any size

Take a triangle and make it twice as big. Every side doubles, but the angles stay the same, and so do the proportions. If one side was half as long as another, it still is. So once you know the proportions of one triangle, you know them for every triangle with the same angles.

{{triangles}}

Right triangles are super useful, because they can turn the sweep of the radius inside a circle into the vertical and horizontal lines of a Cartesian plane. Draw a circle with a radius of 1, and a line from the center out to the edge. Now drop straight down from there. You’ve made a right triangle. Its height is the *sine* of the angle at the center, and its base is the *cosine*.

{{circle}}

Solve that one triangle and you’ve solved every right triangle with that angle.

## How to solve it

You could draw it and measure. Or you could use the Taylor series, which needs only arithmetic:

{{formulas}}

Here *x* isn’t in degrees. It’s how far you’d walk along the edge of that circle to get to your angle. All the way around is 2π, so 30° is π/6, or about 0.5236.

The sine of 30° should be exactly one half. Three terms get you there, to four decimal places:

{{example}}

## That’s a lot of work

Now do it for 31°. And 32°. You can see why people looked up the answers in printed tables, or used slide rules, and later calculators.

But you have a computer, so you can teach it to do all that work for you. Try it. Write a program that finds the sine of any *x*, using as many terms as you like, and check it against the *sin* that comes with your language. Then try an *x* of 10. How many terms does it take before the answer settles down?

{{sketch}}

## What I haven’t figured out

So that’s *how* to do it. But *why* does it work?

I believe the way to understand something deeply is to build it yourself, from the ground up. Only recently did I realize that I’d never done that for trigonometry. And now that I’ve started looking into it…I don’t totally get it.

I’ve been trying to think of a good way to visualize why the Taylor series works, and I can’t, because I don’t fully understand it myself.

This is what I’d love to be able to *see*:

- Why do the signs go plus, minus, plus, minus?
- Where do 2, 6, 24 and 120 come from?
- Why does sine get the odd powers and cosine get the even ones?
- What does each new term *fix*?

A graph that gets closer and closer to the right curve shows *that* it works. I’m after *why*.

## Want to play with it?

I’d love to work on this with a few students who think it sounds interesting. Maybe I’ll learn something, too. You don’t need calculus. You do need to like messing around with a problem when nobody’s handing you the steps, including me.

What we make could be a drawing, an animation, or something built out of string. We’ll know we have it when we can show it to someone who’s never seen the problem, not say a word, and they can tell *us* why the signs flip.
` };
}
