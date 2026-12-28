/* Edit the text between the backticks. A blank line starts a new paragraph; *word* is italic; ## is a heading; {{halves}}, {{slider}}, {{shrink}} and {{newton}} are the graphics in demo/leibniz.js. */
ESSAYS.ceiling = { parts: leibniz, text: `
In 8th grade my math teacher, Mr. Ervin, noticed that I liked solving puzzles, so he gave me one (that I later learned is a famous problem):

You have twelve gold coins. One is counterfeit, and it weighs slightly more or slightly less than the others, but you don’t know which. You have a balance scale, and you can use it three times. Find the fake.

I spent three days on it. I filled page after page of my notebook. On the third day I woke up early one morning with the problem already on my mind, and the solution came to me while I was lying in bed, staring at the ceiling.

Years later I told that story to one of my programming classes. This is how you solve problems, I said, by thinking about them outside of class and homework time. “If anything like it ever happens to you, I want to hear about it.”

One student came in all excited to tell me that it had happened to him. Until then he’d been a cheerful and willing worker, but not somebody you’d necessarily call “gifted.” From that point on, however, he started seeing a lot more success.

I don’t think he got smarter that week. I think he found out what his mind could do if he didn’t put the problem down.

People assume that being good at programming is about intelligence. In my experience it has a lot more to do with attention. You learn by struggling with hard problems, and you can’t struggle with a problem that you are relieved to set aside when the bell rings. The breakthroughs come when you’re running, or eating, or in the shower, because some part of your brain is still playing with it.

## “Pay attention!”

So is the answer to tell kids to pay attention? We’ve all heard that one. It usually means sit still, face front, and try harder.

I recently came across Ezra Klein’s [interview with the writer Meghan O’Gieblyn](https://www.nytimes.com/2026/12/22/opinion/ezra-klein-podcast-meghan-ogieblyn.html), where they talk about a very different idea of attention, one that comes from the philosophers Simone Weil and Iris Murdoch. O’Gieblyn said that we tend to think of attention “solely as focus, like the ability to zero in on one thing and ignore everything else.” For Weil, she said, it was a “state of open receptivity,” a “posture of patience and waiting.”

That’s a pretty good description of staring at the ceiling.

They talked about learning math, or a language like Russian, as a way to practice it. Neither one cares how you feel about it. It is what it is, and you have to meet it on its own terms. As O’Gieblyn put it, “you are giving your mind to this mystery that you don’t understand.”

Programming works the same way. The computer isn’t impressed by you, and it isn’t disappointed in you, either. It does exactly what you told it to do, which is often not what you *thought* you told it to do, and the only way forward is to look again.

But why would a kid want to?

## Something beautiful

Here is my favorite answer.

If you’ve ever set up bowling pins or racked pool balls, you’ve met the triangular numbers. One ball, then a row of two, then a row of three: 1, 3, 6, 10, 15, and so on. In 1672 Christiaan Huygens, one of the great scientists in Europe, gave a problem to a 26-year-old named Gottfried Leibniz, who had trained as a lawyer and was in Paris on a diplomatic mission. Turn all those numbers into fractions and add them up, forever:

1 + 1/3 + 1/6 + 1/10 + 1/15 + …

What do you get?

You could just start adding. (Or have a computer do it. This makes a nice little program.) After 10 fractions you’re at about 1.818. After 100, about 1.980. After 1,000, about 1.998. It sure looks like it’s heading for 2. But looking like it isn’t the same as knowing, and it doesn’t tell you *why*.

Here’s how Leibniz saw it. First, cut every fraction in half, and look at the bottoms:

{{halves}}

Each of those halves turns out to be the *difference* between two simpler fractions. So instead of adding up the halves, add up the differences. Drag the slider and watch what happens:

{{slider}}

Whatever one row takes away, the next row puts right back. However many rows you add, all that’s left is the 1 at the very top and one fraction at the very bottom. And here’s the important part:

{{shrink}}

It never quite gets to zero. But name any gap you like, however small, and if you add enough rows the total will be closer to 1 than that. That idea is the whole basis of calculus. Isaac Newton made it the very first lemma of his *Principia*:

{{newton}}

In plainer words: if you can get closer than any gap anybody can name, you’ve arrived.

So the halves add up to 1. And since we cut everything in half at the start, the answer to the original problem is 2.

Infinitely many fractions, and they fold up like a telescope.

Leibniz wasn’t the first to find that sum. An Italian mathematician named Pietro Mengoli had beaten him to it by about twenty years. But Leibniz kept looking at it after he had the answer. He saw that adding things up and taking differences are opposites: each one undoes the other. A few years later he carried that idea over to curves, with differences that were infinitely small, and it became part of how he discovered calculus. (So did Isaac Newton, separately. They did not share the credit gracefully.)

He got the right answer, and then he *kept paying attention*.

## It just is

I call that proof beautiful, and I mean it literally.

In the interview Klein asked O’Gieblyn what beauty is, if it’s something deeper than being pretty. She was talking about good people and great novels, not fractions, but her answer has stuck with me. She said it has to do with being aligned with reality. A great novel is beautiful because “it contains some sort of truth about reality.”

(That’s what I see in those canceling fractions. Nobody decided that they should fold up that way. It was true before Leibniz noticed, and once you’ve seen it you can’t unsee it.)

She also said, “You don’t have to question why something beautiful is worthwhile. It just is.”

I’ve watched that happen. When beginners get their first really interesting program working, one that finds the prime factors of any number, they almost never check off the box and move on. They play with it. They try bigger numbers, and then *much* bigger numbers, and they start wondering why some take so long. The assignment is over, and nobody is grading this part.

Nobody has to tell them to pay attention.

## What this means for your child

Maybe you’ve been told that your child has trouble paying attention. There can be real reasons for that, and I’m not the person to sort those out. But I’d also ask what they’ve been given to pay attention *to*.

Is there anything they keep going back to when nobody is making them? Something they bring up at dinner, out of nowhere, two days later? If so, they already know how to do the most important part.

Mr. Ervin didn’t tell me to concentrate. He noticed what I liked and handed me a good problem.

That’s what I would like to do for your child.
` };
