/* Four Tools. Edit the text at the bottom of this file. `backticks` mark code, *asterisks* mark italics, **double** marks bold and [words](address) make a link. A blank line starts a new paragraph.
   Code goes between two lines of three backticks. {{follow}}, {{turing}} and {{python}} are the step-through, the box about Alan Turing and the live example. */
{
const basic = ['10 LET N = 91', '20 LET D = 2', '30 IF N = INT(N / D) * D THEN GOTO 60', '40 LET D = D + 1', '50 GOTO 30', '60 PRINT D'];

const python = `n = 91
d = 2
while n != n // d * d:
    d = d + 1
print(d)`;

const turing = `
## An aside: Alan Turing’s machine

In 1936, before there were computers like ours, a mathematician named Alan Turing asked what a person is really doing when they calculate on paper. He imagined a machine that could make only a few tiny moves: look at a symbol, write a symbol, shift over one space, and remember which step it’s on.

He argued that those moves are enough to carry out any calculation that can be spelled out step by step. We call it a *Turing machine*. His moves aren’t the same as our four tools, but given enough memory you can build either set out of the other.

[Read more in Quanta Magazine: The Most Important Machine That Was Never Built](https://www.quantamagazine.org/alan-turings-most-important-machine-was-never-built-20230503/)`;

/* ---------- the step-through ---------- */
// Everything the program does, one line at a time: which line, what N and D hold afterwards, and what just happened.
function trace(n) {
  const all = [{ at: -1, say: 'Press Next to run line 10.' }]; let d = 2;
  all.push({ at: 0, n, set: 'n', say: `N is now ${n}.` }, { at: 1, n, d, set: 'd', say: 'D is now 2.' });
  for (;;) {
    const chopped = Math.floor(n / d), back = chopped * d, exact = n % d === 0;
    const answer = +(n / d).toFixed(2);
    all.push({ at: 2, n, d, say: `${n} / ${d} is ${n * 100 % d ? 'about ' : ''}${answer}. ${exact ? 'There’s nothing to chop off.' : `Chop it to ${chopped}.`} Multiply back by ${d} and you get ${back}. Is that ${n}? <strong>${exact ? 'Yes. Go to line 60.' : 'No. Go on to the next line.'}</strong>` });
    if (exact) break;
    d++; all.push({ at: 3, n, d, set: 'd', say: `D is now ${d}.` }, { at: 4, n, d, say: '<strong>Go back to line 30.</strong>' });
  }
  all.push({ at: 5, n, d, out: d, say: `It prints ${d}. There are no more lines, so the program is done.` }); return all;
}
const follow = () => `<div class="follow" role="group" aria-label="Step through the program"><ol>${basic.map(l => `<li><code>${plain(l)}</code></li>`).join('')}</ol>
  <div class="follow-side"><dl><div><dt>N</dt><dd></dd></div><div><dt>D</dt><dd></dd></div><div><dt>Printed</dt><dd></dd></div></dl></div>
  <p role="status"></p><div class="row"><button class="btn" type="button">Next</button><button class="btn line" type="button">Back</button><button class="btn line" type="button">Start over</button></div></div>`;
function stepper(box) {
  const steps = trace(91), lines = box.querySelectorAll('li'), slots = box.querySelectorAll('dd'), [next, back, again] = box.querySelectorAll('button'); let i = 0;
  const show = () => {
    const s = steps[i];
    lines.forEach((l, k) => { l.classList.toggle('on', k === s.at); k === s.at ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); });
    [s.n, s.d, s.out].forEach((v, k) => { slots[k].textContent = v ?? '–'; slots[k].classList.toggle('new', 'nd'[k] === s.set || (k === 2 && v !== undefined)); });
    box.querySelector('[role=status]').innerHTML = s.say;
    // aria-disabled, not disabled, so the keyboard focus isn't lost at either end
    next.setAttribute('aria-disabled', i === steps.length - 1); back.setAttribute('aria-disabled', !i); again.setAttribute('aria-disabled', !i);
  };
  const go = to => { i = Math.max(0, Math.min(steps.length - 1, to)); show(); };
  next.onclick = () => go(i + 1); back.onclick = () => go(i - 1); again.onclick = () => go(0); show();
}

/* ---------- turning the text into a page ---------- */
const plain = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const words = t => t.split(/(`[^`]+`)/).map(s => s[0] === '`' ? `<code>${plain(s.slice(1, -1))}</code>` : plain(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')).join('');
const parts = { follow, turing: () => `<aside class="box">${page(turing)}</aside>`, python: () => pyExample(python, 'The hunt') };
const page = text => text.trim().split(/(```\n[\s\S]*?\n```)|\n\s*\n/).filter(b => b?.trim()).map(b => {
  const part = /^\{\{(\w+)\}\}$/.exec(b.trim()), items = mark => b.trim().split('\n').map(x => `<li>${words(x.replace(mark, ''))}</li>`).join('');
  return part ? parts[part[1]]() : b.startsWith('```') ? `<pre class="listing" tabindex="0"><code>${plain(b.slice(4, -4))}</code></pre>`
    : /^#+ /.test(b.trim()) ? b.trim().replace(/^(#+) (.*)$/, (m, h, t) => `<h${h.length}>${words(t)}</h${h.length}>`)
    : b.trim().startsWith('- ') ? `<ul>${items(/^- /)}</ul>` : /^1\. /.test(b.trim()) ? `<ol>${items(/^\d+\. /)}</ol>` : `<p>${words(b.trim())}</p>`;
}).join('\n');

ESSAYS.tools = { text: '{{page}}', parts: {
  page: () => page(text),
  run() { document.querySelectorAll('.follow').forEach(stepper); startPyExamples(document.querySelector('.essay-text')); },
} };

const text = `
Is 91 prime?

Try it before you read on. Pencil and paper are fine.

If you’re like most people, you started testing numbers. 2 doesn’t work, because 91 is odd. 3 doesn’t work. 5 doesn’t work. Then you tried 7, and 7 x 13 = 91. Not prime.

When I was fifteen, my math teacher, Mr. Parris, asked us to write a program that did this kind of hunting. We wrote in a language called BASIC, on the school’s PDP-11, and the assignment was to find *all* the prime factors of a number. I lost myself in it. I must have run that program dozens of times before it worked, and I still remember the satisfaction when it did.

What I didn’t notice until much later was how little I had used to build it.

## Teaching the computer to hunt

Let’s write a smaller program than the one Mr. Parris asked for. It will find the first number, starting from 2, that divides evenly into 91.

We’ll use BASIC again. Every line has a number, and the computer follows them in order unless a line tells it to go somewhere else. You can put your finger on the page and follow along.

The computer has to keep track of two things: the number we’re working on, and the number we’re trying. Let’s call them N and D. (Do you know why I chose N and D, as opposed to, say, A and B, or X and Y?)

\`\`\`
10 LET N = 91
20 LET D = 2
\`\`\`

Now it has to test whether D divides evenly into N. You probably just know that 2 doesn’t go into 91 because you learned in school that even numbers all end in 0, 2, 4, 6, or 8. The computer doesn’t just know things like this, so we need to teach it. One approach would be to isolate the last digit and check whether it is a 0, 2, 4, 6, or 8.

But there’s a neat math trick that will be simple for a computer. Divide 91 by 2 and you get 45.5. Chop off the decimal and you have 45. Multiply back, 45 x 2, and you get 90. That isn’t 91, so something was lost, so 2 doesn’t divide evenly. In BASIC, INT does the chopping.

\`\`\`
30 IF N = INT(N / D) * D THEN GOTO 60
\`\`\`

If we got N back, we’ve found our number and can skip ahead to line 60. If not, we add 1 to D and go back to try again.

\`\`\`
40 LET D = D + 1
50 GOTO 30
60 PRINT D
\`\`\`

Here’s the whole thing. Run it yourself, one line at a time, and watch what happens to N and D.

{{follow}}

(Why number the lines by tens? So there’s room to squeeze in more lines when you realize you forgot something. You will.)

## Now break it

That’s the whole program. Six lines. To see what’s holding it up, let’s take things away.

**Erase line 50.** The program tries 2, adds 1 to D, falls through to line 60, and announces 3. Which is wrong, but it says so with complete confidence. Without a way to go back, a program runs from top to bottom once and quits. What makes computers powerful isn’t that they can follow a million instructions. It’s that they can follow one instruction a million times.

**Erase the question in line 30.** Now the program can divide and multiply all day, but it can’t notice that anything happened. It has no reason to go one way instead of the other.

**Erase the names.** With no N and no D, you’d have to write out every test yourself: one line for 91 and 2, another for 91 and 3, another for 91 and 4. Then do it all over again for the next number.

**Erase the math.** D starts at 2 and stays there.

Each time, a different thing goes missing, and nothing left in the program can replace it. So here’s what we were using:

1. **Arithmetic.** Add, subtract, multiply, divide.
2. **Comparisons.** Questions with a true or false answer. Is this equal to that? Is it bigger? Smaller? (The technical term for a true or false value is *Boolean*.)
3. **Variables.** Names for values that can change.
4. **Branches.** Go one way or another, depending on the answer.

Those are the four tools. With them you can write just about any program there is.

## Everything else is convenience

That sounds like an exaggeration. What about INT? It wasn’t on the list, and we needed it.

Or did we? Suppose you had no INT, and no division either. You could start with 91 and keep subtracting 7. If you land exactly on zero, 7 divides evenly. If you skip past zero, it doesn’t. So take out line 30, and use all that room we left:

\`\`\`
30 LET R = N
32 LET R = R - D
34 IF R > 0 THEN GOTO 32
36 IF R = 0 THEN GOTO 60
\`\`\`

Same answer, same four tools. It’s slower and clumsier, and that’s the point. INT is a convenience. Somebody built it so that you don’t have to.

The same is true of the long list of features in any modern language. They save typing, prevent mistakes, and help you find your way around a big program. Those are good reasons to use them. But every one can be built from simpler parts.

There are two things I left out. A program needs some way to talk to the outside world, which is why we have PRINT. And sooner or later you’ll want arrays. Say you’d like to save every factor you find. How many variables will you need? You don’t know until the program runs. An array lets the program make up new names as it goes: F(1), F(2), F(3), as many as it needs. It’s still variables. You’ve just handed over the job of naming them.

## The same hunt in other languages

Our examples are in BASIC, but the idea is bigger than any one language. Whatever language you use, you need these four tools. They may look different, and they may go by other names, but they’re in there.

I like BASIC for this because its loop has nothing hidden in it. It’s only an IF, and a line that sends you back. Most languages wrap that up for you.

{{turing}}

Here’s the same program in five more languages. In each one, see if you can find the four tools before you read what I have to say about it.

### Python

{{python}}

There are no line numbers, so there’s nowhere to GOTO. Instead, \`while\` asks the question *and* does the going back. How does Python know which lines to repeat? They’re the ones that are indented. In BASIC, spaces like that would only be decoration. Here they’re part of the program.

(\`!=\` means “is not equal to”, and \`//\` divides and chops in one step.)

If you want to write your own programs in Python, [Just Enough Python](#read-python) shows you each of the four tools, with examples you can run.

### C

\`\`\`
#include <stdio.h>

int main(void) {
    int n = 91;
    int d = 2;
    while (n / d * d != n) {
        d = d + 1;
    }
    printf("%d\\n", d);
}
\`\`\`

C is more than fifty years old, and a lot of newer languages, including Java and JavaScript, borrowed its looks. The curly braces do the job that indenting does in Python. And what happened to the chopping? In C, a whole number divided by a whole number is always a whole number. The decimal never shows up.

### Assembly language

\`\`\`
        mov   edi, 91       ; n
        mov   ecx, 2        ; d
again:  mov   eax, edi      ; start with a copy of n
        cdq                 ; get ready to divide
        idiv  ecx           ; divide by d (this chops)
        imul  eax, ecx      ; multiply back
        cmp   eax, edi      ; is it the same as n?
        je    found         ; if so, jump to found
        add   ecx, 1        ; add 1 to d
        jmp   again         ; jump back
found:                      ; the answer is in ecx
\`\`\`

This is about as close as you can get to what the computer really does. Each line is a single instruction for the processor, in this case the kind found in many laptops. (It’s only the hunt. Printing the answer takes more work.) The variables are \`edi\`, \`ecx\` and \`eax\`, a few of the storage spaces built into the chip.

Now look for \`while\`. There isn’t one. There’s a question, a jump if the answer is yes, and a jump back. It’s an IF and a GOTO. It looks more like our BASIC program than like Python.

### Smalltalk

\`\`\`
| n d |
n := 91.
d := 2.
[n // d * d = n] whileFalse: [d := d + 1].
Transcript show: d printString; cr.
\`\`\`

I love Smalltalk. Nearly everything in it is an object, and nearly everything that happens is one object sending a message to another. Even \`d + 1\` is a message: “Hey, d, here’s a 1. Add it to yourself and tell me what you get.”

So where’s the branch? The question is in square brackets, which makes it an object, too. We send it the message \`whileFalse:\`, along with something to do. In other words: “As long as your answer is false, keep doing this.” There’s no special IF, either. You ask a question, get back the object \`true\` or the object \`false\`, and send *that* a message called \`ifTrue:\`. Smalltalk took the branch and made it out of messages.

### Scheme

\`\`\`
(define (hunt n d)
  (if (= n (* (quotient n d) d))
      d
      (hunt n (+ d 1))))

(display (hunt 91 2))
\`\`\`

Scheme is a kind of Lisp. In my first job out of college, the man who hired me handed me a book on Lisp and told me to teach myself to program, and I loved it. The parentheses take some getting used to. So does putting the \`+\` in front: \`(+ d 1)\` means d + 1.

Look for the loop. There’s no \`while\` and no GOTO. We’ve made something called \`hunt\`. If d divides evenly, the answer is d. If it doesn’t, the answer is whatever you get when you \`hunt\` again, with a d that’s 1 bigger. It goes back by starting itself over. That’s called *recursion*.

And here’s something sneaky. Nothing in this program ever changes d. Each new hunt gets a fresh d of its own.

### So what’s the same?

Five languages, and at first glance they hardly look related. But every one of them does arithmetic, asks a question that’s true or false, gives names to values, and goes one way or another depending on the answer. Learn the four tools once and you can recognize them anywhere.

You already had them, by the way. When you tested 91 at the beginning, you did the arithmetic, asked whether it came out even, remembered where you were, and decided whether to keep going. Now they have names.

## Your turn

Our program stops at the first number it finds. Mr. Parris wanted all of them. For 84, that’s 2, 2, 3, and 7.

You don’t need any new tools. I won’t show you how, because you only get one chance per lifetime to solve a puzzle for the first time, and this is a good one.

If you’d like to warm up first, open the Python version in Workbench and change the 91:

- Try 97. What does the answer tell you about 97?
- Try 994009. Would you have wanted to do that by hand?
- Our program never checks whether the number it finds is prime. Try a lot of numbers. Is it always prime? Why?
- Try 62773913. Then try the biggest number you can think of. If it seems to be stuck…is it? (If the page freezes, close the tab. Your program will still be there when you come back.)
`;
}
