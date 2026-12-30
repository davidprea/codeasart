/* How to Write a Loop. In the text, `backticks` mark code, *asterisks* mark italics, **double** marks bold and [words](address) make a link.
   A blank line starts a new paragraph, "- " a bulleted list, "1. " a numbered one and "> " a paragraph in a box. */
{
/* ---------- the programs, in the order they appear ---------- */
const top = `import p5

def setup():
    p5.createCanvas(400, 300)
    p5.background("midnightblue")
    p5.stroke("gold")
    p5.strokeWeight(2)
    p5.noFill()
`;
const byHand = `${top}
    p5.rect(160, 120, 80, 60)
    p5.rect(150, 110, 100, 80)
    p5.rect(140, 100, 120, 100)
    p5.rect(130, 90, 140, 120)
    p5.rect(120, 80, 160, 140)`;

const first = `
    left = 160
    top = 120
    wide = 80
    tall = 60
`;
const group = `
    p5.rect(left, top, wide, tall)
    left = left - 10
    top = top - 10
    wide = wide + 20
    tall = tall + 20
`;
const named = top + first + group.repeat(5);

const looped = `${top}${first}
    count = 0
    while count < 5:
        p5.rect(left, top, wide, tall)
        left = left - 10
        top = top - 10
        wide = wide + 20
        tall = tall + 20
        count = count + 1`;

const loop = `
    count = 0
    while count < how_many:
        p5.rect(left, top, wide, tall)
        left = left - spacing
        top = top - spacing
        wide = wide + 2 * spacing
        tall = tall + 2 * spacing
        count = count + 1`;
const spaced = `${top}
    spacing = 10
    how_many = 5
${first}${loop}`;

const start = `
    left = (how_many - 1) * spacing
    top = (how_many - 1) * spacing
    wide = p5.width - 2 * left
    tall = p5.height - 2 * top
`;
const filled = `${top}
    spacing = 10
    how_many = p5.height // (2 * spacing)
${start}${loop}`;
const flipped = `${top}
    how_many = 15
    spacing = p5.height / (2 * how_many)
${start}${loop}`;

/* ---------- the words ---------- */
const intro = `
Are loops giving you trouble? Here’s why they’re hard: a loop asks you to imagine every trip around, all at once, before you’ve written even one of them.

So don’t start with the loop. Start with the long, boring version that has no loop in it, and turn it into one a little at a time. When you’re stuck, try breaking your task down with these five steps:

1. Write out all the lines by hand.
2. Find what repeats and what changes.
3. Replace the numbers that change with variables.
4. Find the lines that are now exactly the same.
5. Add a \`while\`, and delete the extra lines.

Let’s try it on a picture: a bunch of concentric rectangles, which means they’re one inside another and all share the same center.`;

const partOne = [
  { title: '1. Write it all out by hand', show: () => pyExample(byHand, 'Rectangles by hand'), text: `
Five rectangles should be plenty. That’s enough to see a pattern, and just enough to make you wish there was a more efficient way.

Remember that \`rect\` wants the left edge, the top edge, the width and the height, in that order. The first rectangle goes in the middle of the canvas. Each one after that starts a little farther left and a little higher up, and it’s a little bigger. Work out the numbers on paper if that helps.

There’s nothing clever here, and that’s the point. If you can’t write the long version yet, then the loop isn’t your problem. Figure this part out first.` },
  { title: '2. Find what repeats and what changes', show: () => marked(byHand.split('\n').slice(-5).map(l => { let i = 0; return plain(l.trim()).replace(/\b\d+\b(?=[,)])/g, n => `<mark class="m${i++}">${n}</mark>`); }).join('\n')), text: `
Look down the five lines. What’s the same in every one? What’s different? Decide before you read on.

The \`p5.rect\` part never changes. The numbers do, and each one changes in its own steady way:

- the left edge goes *down* by 10
- the top edge goes *down* by 10
- the width goes *up* by 20
- the height goes *up* by 20

> Why 20, and not 10? Because the left side moves out by 10, and the right side has to move out by 10, too.

> That’s because \`rect\` asks for *dimensions*: how wide, and how tall. If it asked for *positions* instead, where the right edge is and where the bottom edge is, those numbers would change by 10, too.

If you can say how to get from each line to the next one, you’re most of the way to a loop. If you can’t, write out a few more lines.` },
  { title: '3. Replace the numbers with variables', show: () => pyExample(named, 'Rectangles with variables'), text: `
Give each of those four numbers a name, and start it at its value from the first line. Then, instead of typing the numbers for the next rectangle, *change the variables* to get there: \`left = left - 10\`.

Do it for one number at a time, and run the program after each one. The picture should stay exactly the same. If it doesn’t, you’ll know which change broke it.

Yes, the program just got a lot longer. That’s all right. It’s about to get a lot shorter.

(Why change the numbers after the *last* rectangle, when there’s nothing left to draw? See the next step.)` },
  { title: '4. Find what’s exactly the same', show: () => marked(`<span class="same">${plain(group.trim().replace(/^ +/gm, ''))}</span><span class="same">${plain(group.trim().replace(/^ +/gm, ''))}</span><span class="more">…and three more, just like these</span>`), text: `
Look at the groups of lines you just made. They aren’t only similar. They’re *exactly* the same, every character.

Back in step 1, no two lines were the same. The variables took all of the differences and hid them inside four names. That’s what makes a loop possible: a loop can only repeat something that stays the same.

It’s also why we changed the numbers after the last rectangle. Now the last group matches the others.

This group is what you want to loop over. The four lines that set the starting numbers aren’t part of it. They only happen once.

If your groups don’t match, don’t go on yet. Something that changes is still a plain number, and it needs a name.` },
  { title: '5. Add a while, and delete the rest', show: () => pyExample(looped, 'Rectangles with a loop'), text: `
Keep one group and delete the other four. Put a \`while\` above it, and indent the whole group so Python knows it’s inside the loop.

The loop has to know when to stop, so it needs one more variable, to count the rectangles. It starts at 0, because you haven’t drawn any yet.

Run it. It’s the same picture you drew by hand.

If something goes wrong, check these first:

- Did you forget \`count = count + 1\`? Then the count stays at 0, the loop never ends, and the page freezes. Close the tab and try again.
- Is everything in the group indented? A line that isn’t indented isn’t in the loop.

Now change the 5 to a 12. How long would that have taken by hand?` },
];

const partTwoIntro = `
Loops save you typing, but there’s a better reason to use them: they make a program easy to *change*.

Say you want the rectangles farther apart. In the version you wrote by hand, you’d have to work out 16 new numbers and type every one. In the loop, you’d only have to change four. Let’s get it down to one.`;

const partTwo = [
  { title: '1. Give the spacing a name', show: () => pyExample(spaced, 'Rectangles with spacing'), text: `
The loop has a 10, another 10, a 20 and another 20 in it. They look like four numbers, but they’re really one. It’s the space between the rectangles, and 20 is just two of them.

So make a variable called \`spacing\`, and use it in all four places. Let’s name the number of rectangles, too.

Now change \`spacing\` to 20 and run it. You changed one number, and the whole picture spread out. Try 3. Try 30.

Then try 40. What happened?` },
  { title: '2. Fill the canvas', show: () => pyExample(filled, 'Rectangles that fill the canvas'), text: `
When the spacing is 3, the rectangles huddle in the middle. When it’s 40, the last one runs off the canvas. You could fix that by changing the other numbers yourself, every time. Or you could have the program work them out from two things it already knows: the spacing, and the size of the canvas.

**How many rectangles fit?** Each one needs one space above it and one below it, so it uses up \`2 * spacing\` of the canvas’s height. Divide the height by that. We use \`//\`, which rounds down, because you can’t draw part of a rectangle.

**Where does the first one start?** We want the *last* one to land right on the edge of the canvas, where \`left\` and \`top\` are both 0. Drawing 15 rectangles takes 14 steps outward, and each step is one \`spacing\`. So the first one starts 14 spaces in from the edge.

**How big is it?** Take \`left\` away from both sides of the canvas. Whatever remains is the width. The height works the same way.

The loop itself didn’t change at all. Try a spacing of 25, and then 4. Then make the canvas 600 across. The rectangles fill it every time.

(That’s true as long as the canvas is at least as wide as it is tall. What goes wrong if it isn’t? How would you fix it?)` },
  { title: '3. Flip it', show: () => pyExample(flipped, 'Rectangles, flipped'), text: `
Until now, you’ve chosen the spacing, and the program has worked out how many rectangles fit. Let’s turn that around. You choose how many rectangles you want, and the program works out the spacing.

If 15 rectangles have to fill the canvas, and each one uses up two spaces, then the height has to be divided into 30 equal spaces. 300 / 30 is 10, so the spacing is 10.

This time we use \`/\` instead of \`//\`. You can’t have part of a rectangle, but part of a pixel of spacing is fine.

Run it, and you get the same picture as before. Now change \`how_many\` to 7. Try 40. Try 1.` },
];

const recap = `
## What did we just do?

This is the most important part, so let’s go over it again, slowly.`;
const sides = [
  { title: 'Before: you choose the spacing', code: `spacing = <mark class="m1">10</mark>
how_many = p5.height // (2 * spacing)`, text: 'You type in the *spacing*. The program works out *how many rectangles*. You say 10, and it says 15.' },
  { title: 'After: you choose how many', code: `how_many = <mark class="m1">15</mark>
spacing = p5.height / (2 * how_many)`, text: 'You type in *how many rectangles*. The program works out the *spacing*. You say 15, and it says 10.' },
];
const recapEnd = `
It’s the same two variables both times. What changed is which one you choose, and which one gets worked out from it. Before, the number of rectangles depended on the spacing. After, the spacing depends on the number of rectangles.

We only changed those two lines. Every line below them is the same in both programs: the starting numbers, the \`while\`, all of it. The loop doesn’t care where \`spacing\` and \`how_many\` came from. It only needs them to have values.

Neither way is the right one. If you care how far apart the rectangles are, choose the spacing. If you need exactly 12 rectangles, choose the number. The question to ask is: *which number do I want to decide, and which ones can the program figure out for me?*

Now imagine doing that to the program you wrote by hand.

## Your turn

Draw a staircase. Or a row of fence posts, or a ladder, or a target. Pick something with a lot of pieces that are almost the same, and write out the first five by hand.

Once you’re comfortable with \`while\`, look at \`for\` in [Just Enough Python](#read-python). It does the counting for you. The five steps don’t change.`;

/* ---------- turning the words into a page ---------- */
const plain = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const words = t => t.split(/(`[^`]+`)/).map(s => s[0] === '`' ? `<code>${plain(s.slice(1, -1))}</code>` : plain(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')).join('');
const items = (b, mark) => b.split('\n').map(x => `<li>${words(x.replace(mark, ''))}</li>`).join('');
const blocks = t => t.trim().split(/\n\s*\n/).map(b => b.startsWith('## ') ? `<h2>${words(b.slice(3))}</h2>` : b.startsWith('- ') ? `<ul>${items(b, /^- /)}</ul>` : /^1\. /.test(b) ? `<ol>${items(b, /^\d+\. /)}</ol>` : b.startsWith('> ') ? `<aside class="box"><p>${words(b.slice(2))}</p></aside>` : `<p>${words(b)}</p>`).join('').replaceAll('</aside><aside class="box">', '');
const marked = html => `<pre class="listing marked" tabindex="0"><code>${html}</code></pre>`;
const steps = all => all.map(s => `<div class="cmd"><div class="stack"><h3>${s.title}</h3>${blocks(s.text)}</div>${s.show()}</div>`).join('');

ESSAYS.loops = { wide: true, text: '{{page}}', parts: {
  page: () => `<div class="stack narrow">${blocks(intro)}</div>
    <section class="cmds whole"><h2>Part 1: Write the loop</h2>${steps(partOne)}</section>
    <section class="cmds whole"><div class="stack narrow"><h2>Part 2: Change it</h2>${blocks(partTwoIntro)}</div>${steps(partTwo)}</section>
    <div class="stack narrow">${blocks(recap)}</div>
    <div class="sides">${sides.map(s => `<div class="stack"><h3>${s.title}</h3>${marked(s.code)}<p>${words(s.text)}</p></div>`).join('')}</div>
    <div class="stack narrow">${blocks(recapEnd)}</div>`,
  run() { startPyExamples(document.querySelector('.essay-text')); },
} };
}
