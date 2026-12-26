/* Edit the text between the backticks. A blank line starts a new paragraph; *word* is italic; **word** is bold; - starts a bullet; ## is a heading. */
ESSAYS.maths = { text: `
I was bored in math class.

It was the same steps over and over, and I was constantly being told to show my work. (It was faster to do it in my head, and if accuracy wasn’t that great, why did it matter?) But one of my teachers ended every test with an extra credit problem that had nothing to do with whatever we’d been studying. It didn’t take any formulas, just logic and an eye for patterns. Those got my attention.

It was years before I understood that the extra credit problem was the real math. The rest of the test was…well, school math.

Maybe you have a child like this. Not necessarily “good at math,” and maybe not getting the best grades, but bored most of the time, and then suddenly very interested when the teacher hands out a harder puzzle.

That’s the child I want to help.

## One problem, or all of them

School math teaches you to find the correct answer to a specific problem of a given type. What are the prime factors of 20? You learn the steps, you practice them, and you check your answer against the key.

Real mathematicians, to oversimplify, look for what’s true about *all* the problems of a given type. That takes experimenting, puzzle solving, and a lot of being wrong. It’s much more fun. It’s also harder to learn, and harder to teach.

Paul Lockhart makes the case for teaching real math better than I can, in an essay called “A Mathematician’s Lament.” You should go read it. My only worry is the size of the leap. If you’ve only ever been taught that math is about following the correct steps to get the correct number, thinking about every possible problem at once is a long way to jump. As the saying goes in my home state of Maine, “You can’t get there from here.”

But I think you can, if you take a journey through coding. In between *one* problem and *all* problems there’s a very useful stop called *lots* of problems, and lots is what computers are good at. You can try thousands of numbers, look for a pattern, and then start wondering why it’s there.

## Teaching math to a computer

Most coding…whether in school or at a job…isn’t like this. But when you write this kind of code, you are teaching math to the computer, and you can’t teach what you don’t understand.

One of my favorite assignments is to write a program that finds the prime factors of any number you give it. Buried inside that is a smaller question: does anything divide evenly into this number? Students often go down the same path to answer it.

(If your kid might write this program someday, please don’t read them this next part. It’s much better for them to find it themselves.)

Let’s say the number is 10,007.

**First they try everything.** Does 2 go into it? Does 3? Does 4? All the way up to 10,006. That’s about ten thousand tries, and nothing works, so 10,007 is prime.

**Then they realize they can stop halfway.** Factors come in pairs, and the smallest partner you can have is 2. So nothing bigger than half the number can work, other than the number itself. Now it’s about five thousand tries.

**Eventually they realize they don’t even have to go that far.** If you start searching for factors at 2 and go up from there, then in the last example by the time you get to half you would have already found the two. Which means…you never had to check half at all.

The same thing happens with 3. Its partner would be a third of the number, and by the time you get to a third you would have already found the 3. Every time you rule out a small number, you rule out its big partner, too. As you work your way up, the place where you can stop keeps moving down.

So where do they meet?

Try it with a smaller number. Here are the pairs that make 36:

- 2 x 18
- 3 x 12
- 4 x 9
- 6 x 6
- 9 x 4
- 12 x 3
- 18 x 2

After 6 x 6, there’s nothing new. It’s the same pairs, backwards. And it has to be that way, because if both numbers were bigger than 6, they’d multiply to more than 36. So every pair has at least one number that’s 6 or smaller. If you get as far as 6 and haven’t found anything, there’s nothing to find.

Some people think better visually, so let’s try looking at it this way…

![Seven rectangles with an area of 36, stacked in the same corner. Every one has a side that is 6 or less.](images/rectangles.svg)
*All the rectangles with an area of 36, stacked in the same corner*

Every pair of factors makes a rectangle with an area of 36. Some are tall and skinny, some are short and wide, and one is a perfect square. But every one of them has a side that’s 6 or less. If you stretch one side past 6, the other side has to shrink below 6 to keep the area the same.

At least, those are the numbers that work out for *this* example. What’s the rule that covers *all* examples?

Six is the square root of 36. That’s where they meet, and that’s where you can stop. The same is true of any number, because if both partners were bigger than its square root, they’d multiply to more than the number itself. So that’s the rule: you can stop at the square root. It works for 10,007, and for every other number there is.

The square root of 10,007 is just over 100. Now it’s 99 tries, instead of ten thousand.

And the bigger the number, the more you save. For a number around 100, stopping at the square root saves you about 90% of the work. For a number around 10,000, it’s 99%. For a number like 1,000,000,000,039, which is just over a trillion, it’s 99.9999%. That’s a million tries, instead of a trillion.

Figuring that out, *seeing the pattern and why it has to be there*, is a big moment for learners. And a worksheet would have missed it. All three versions of the program give the same answer, so the first one would have gotten full credit, and everybody would have moved on to the next problem. But on the computer, that first version is only fast for small numbers. Really big numbers take minutes. Or hours. That raises questions and leads to the insight about square roots. I wish I had a nickel for every time a student saw their program go from taking ten minutes to running in under a second and grinned with delight.

The best math learning came *after* they found a correct answer.

It also stopped being about 10,007. The student started with one number, tried lots of numbers, and ended up with an argument about all of them. That’s what mathematicians do.

## The long way around

Kids who learn math this way often find they can solve problems that nobody has taught them how to solve. Their methods can be unusual, and wildly inefficient.

I’ve done plenty of this myself. My freshman year of college I accidentally signed up for the wrong astronomy class, one where I was supposed to know more calculus than I did. Oops. But I did know how to program. So, with the professor’s permission, I wrote code that got the answers by brute force.

That’s not how you’re supposed to do it. But isn’t it actually a better outcome? You understand the problem, because you had to explain it to a computer. Then, when you learn the standard approach, you can appreciate how elegant and useful it is. When I eventually got around to learning more calculus, my experience with the astronomy program helped me understand what the math was doing.

The same thing happened with 3D graphics. I worked out my first 3D program the hard way, with the shadow made by a cardboard cube using a desk lamp, which helped me recall some half-remembered trigonometry. Later on I learned a shortcut, called the dot product, for one of the calculations I needed. In a math class it would have been one more thing to memorize. By then it solved a problem that I had, and understood, and it was a revelation.

## Will it help in math class?

Will it raise test scores? I don’t know. Maybe not directly. What I do believe is that once you understand math, and have some reason to like it, the material on the tests is a lot easier to learn. And when you forget one of the recipes, the incantations, taught in math class, you may be able to solve problems anyway, with your own methods.

But that’s not really why I teach it. In math class, the good problem was the last one on the test, and it was optional.

I’d like to start with that one.
` };
