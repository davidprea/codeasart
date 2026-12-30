/* Edit the text between the backticks. A blank line starts a new paragraph; *word* is italic; ## is a heading.
   {{program}}, {{worthy}} and {{resources}} are the program and the two boxes, written at the top. */
{
const program = `def prime_factors(n):
    i = 2
    factors = []
    while i * i <= n:
        if n % i:
            i += 1
        else:
            n //= i
            factors.append(i)
    if n > 1:
        factors.append(n)

    return factors`;

const worthy = `
## Worthy Programming Assignments

What do students do once they have successfully completed a task? Do they move on to the next thing, or do they spend some time playing with their program? If they spend time playing with it, trying out different inputs just to see what happens, or changing the code to see how it affects the output, it was probably a worthy assignment.

I’ve never seen a student get Prime Factors working and *not* start typing in bigger and bigger numbers to see what happens. Inevitably if they happen to type in a very large prime, and nothing happens, they think their program is somehow bugged.
`;

const resources = `
## Resources

For any teachers interested in trying this methodology, there are two amazing (and free!) resources I use when teaching this way:

[projecteuler.net](https://projecteuler.net/) has hundreds of mathematical programming challenges, ranging from easy warm-ups to savagely hard.

Google [Colaboratory](https://colab.research.google.com/) is a Google Drive add-on, based on Jupyter notebooks (which is what I originally used), allowing students to both interleave code with formatted text and graphics, and to share their work directly with the teacher. The teacher can then comment directly in the notebook, and the student can make revisions, without multiple versions being emailed around.
`;

const words = t => t.replace(/&/g, '&amp;').replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const box = text => `<aside class="box">${text.trim().split(/\n\s*\n/).map(b => b.startsWith('## ') ? `<h2>${words(b.slice(3))}</h2>` : `<p>${words(b)}</p>`).join('')}</aside>`;
ESSAYS.chatgpt = { date: '2023-01-19', url: 'https://codeasart.medium.com/chatgpt-may-be-a-blessing-in-disguise-for-computer-science-teachers-d39444bb9e0b', parts: {
  program: () => `<pre class="listing" tabindex="0"><code>${program.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`,
  worthy: () => box(worthy),
  resources: () => box(resources),
  run() {},
}, text: `
“Write a python function that takes a positive integer and returns an array of that integer’s prime factors.”

{{program}}

ChatGPT wrote that program. Note that when searching for factors the program stops at the square root of N, rather than at N itself. Impressive.

To some, this is an open invitation to plagiarize, and a catastrophe for computer science education (and education in general). The only solution seems to be to require students to do their work in class, where we can keep a watchful, distrustful eye on them. We might as well require them to write their code with pencil and paper, and make all programming classes as wretched and joyless as the AP.

To find joy in programming, you need to be able to take breaks, go for a run, play with your dog, eat with friends, think about other things. And then, when the answer comes to you just as you are falling asleep, you need to be able to jump out of bed and write code. If we’re not going to allow that we might as well abandon the idea of teaching programming as a graded, for-credit course. (Which has merit for multiple reasons.)

Fortunately, we don’t have to. There is another way to teach programming, a *better* way to teach programming, that isn’t subject to plagiarism. ChatGPT may, ironically, lead to better computer science instruction because it pushes instructors to consider different approaches.

The programming task above, to find the prime factors of a positive integer, is the first program I remember writing. It was an assignment from Mr. Parris, my 10th grade math teacher. I wrote it in BASIC, on my high school’s PDP-11. And I loved it. I can’t tell you how long I sat at the terminal because I was absorbed…in Csikszentmihalyi’s timeless state of “flow”…as I worked through the logic. I’m sure I edited and ran the program dozens of times before it worked.

Despite the impact that assignment made on me, I didn’t program much again until after college. But eventually I returned to my school to teach computer science (in that same computer lab, with PDP-11 terminals replaced by Macs), and one of my first assignments was the prime factors program. Most programming courses I have seen don’t jump right into that. They make students write “Hello, World!” and other one-line exercises in syntax, doing things like adding numbers, capitalizing words, inserting and removing numbers from arrays, and other decontextualized tasks that could be done faster with pencil and paper.

I don’t believe in that. The purpose of programming computers is to do things that aren’t practical to do without them, and it’s just boring to write programs that do trivial things. From day one, the goal should be to make the processor do some real work.

{{worthy}}

But it turns out that not every student finds solving these sorts of puzzles as deeply engaging as I did, and still do. Not every student knows how to work through problems for which they don’t have step-by-step instructions, and/or they don’t find any joy in working that way.

With “not every student” I’m being generous. Most students, in my experience, struggle with the programming mindset. The students I have taught at private boarding schools are amazing, high-flying kids who realistically aspire to Harvard and Princeton and Stanford. In their drive to succeed at life they will do just about anything a teacher asks, jump through any hoop put in front of them.

But they do so in the context of a Game of School that they have practiced and mastered since preschool: the adults tell you what to do, they tell you how to do it, and then they reward you for doing what they asked.

Programming is different. Programming isn’t about following instructions, it’s about *writing* instructions. It’s about “knowing what to do when you don’t know what to do”. And in my experience most students, maybe especially the ones who have most mastered the Game, struggle with that.

Not all of them, of course. I had students who took to programming like I did, and did amazing things. But those kids were probably going to teach themselves to code anyway; all I did was give them the first nudge. The kids I wanted to help were the ones who didn’t take to it naturally, who struggled every step of the way. I want to give the gift of coding to those kids.

There’s a belief, an accepted truth, among programmers, whether teachers or working software engineers, that only some people are destined to be programmers. That only some people have the kind of mind that it takes. And certainly it appears to be true that only some people, some students, “get it” easily. Or ever. And probably only some people should think about making a career out of it.

But that belief has an insidious side-effect, which is that we tend to give up on the others. I had a colleague who used hard logic puzzles on the first day of class to weed out the unfit. If the goal is to start students on the path toward doctorates in computer science then maybe there’s an argument to be made for saving the others a lot of misery. But I don’t think that’s why we should teach programming, or why people should learn to code.

The art of programming isn’t just about learning the syntax of a particular language. It’s a mindset of experimentation, detective work, and a willingness to forge ahead even when we’re not sure of the path. It’s a mindset of not just getting a correct answer and moving on, but of a restless drive for improvement even after we have an answer.

![Two-panel cartoon of a programmer at a computer, head in hands. First: “It doesn’t work…why?!?!?” Then: “It works…why!?!?!”](images/it-works-why.webp)

The things programmers do…notice when something is wrong, wonder about the causes, experiment with solutions…are useful in any field. It’s true that one can get by and even succeed by following instructions: businesses pour enormous resources into making it possible for the organization to keep running even if most of its people are just following instructions. But whether you are an Amazon box packer, a Wall Street financier, a sculptor, a soldier, or anything else, if you develop the practice of asking why, and believing you can find an answer, and knowing what to do even when you don’t know what to do, you stand a greater chance at not just excelling at your work but at finding greater satisfaction in it.

That’s why I believe everybody should learn to program.

However, in the meantime we are still stuck at the problem that for a lot of people, programming is just…*hard*. Really hard. It requires a kind of thinking and problem solving that we hardly ever do, from which school and work environments have been designed to protect us, probably so that we don’t experience failure. Starting in elementary school we teach them that the primary indication of excellence is getting the right answer on the first try. That doesn’t work in programming.

The first real clue I had about a better way to teach programming, although it was twenty years before I even realized it was such an important clue, came from a student named Megan. One day in class Megan asked for help, and before I could even sit down she said firmly, “I am going to describe the problem, and I want you to be quiet and not say anything. Then I will ask you one question, and I want you to answer that question and nothing else.”

*Um….okaaaaaay….*

I sat down, and she launched into her explanation. Suddenly she interrupted herself, “Oh, wait! I’ve got it! Go away! Go away!”, literally shooing me away with her hands.

I told this story for years because Megan was awesome. I was proud of her tenacity, and her desire to solve things herself with as little help as possible. “You only get one chance per lifetime per puzzle, so don’t squander it by asking for the answer” I used to tell my students.

But two decades later, with more evidence to parse, I understood the deeper implication of that exchange, which was that Megan *found her own solution simply by explaining the problem clearly*. I was very slow on the uptake to see this pattern…ironic for somebody who prides himself on pattern recognition…but when I finally did notice it, I subtly changed my teaching. Previously when a student asked for help, my approach was to figure out for myself what was wrong with their code, then ask leading questions until they could also see it. Sometimes my hints became so pointed that the student didn’t really ever find it themselves, and a learning opportunity was lost.

My new approach was to ask them to explain what was going on, but insist on absolute, unambiguous clarity. No pronouns, especially with ambiguous antecedents, no using the word “thing”, no hand-wavy explanations that I accept because I know what they think they are saying. They have to actually say it.

Doing this, I observed two things:

1. Clear verbal expression is a kind of halfway point, or a bridge, between ideas and code. If struggling novices can first turn their thoughts into English (or presumably any spoken language) it is then much easier for them to convert those ideas into computer code.

1. For a lot of learners, even that first step is really, really hard.

It seems that what a lot of these students need is not more explanations of syntax, but rather simple practice organizing their thoughts into concise, clear language.

Realizing that, I changed how I taught again. Instead of focusing on the final version of their code, I started emphasizing the process. My students started keeping detailed journals of their attempts to solve problems, including every iteration of their code, commentary in between each iteration, supporting diagrams/flowcharts, references or links to any help they received, and anything else they felt like including. And instead of grading the final program I graded how much care they put into explaining their thought process.

{{resources}}

I made it clear that my assessments would be based entirely on how well they documented their struggles, not whether or not they solved their chosen problem. Which meant they also needed to choose a problem that was hard enough to challenge them. If they solved something too easily they were supposed to go find something harder and try again.

It took a few iterations to sort all this out, and it helped them understand the goal when I started compiling a library of excellent work to show them. But the results were even more encouraging than I had hoped. Students across the board were more successful, and wrote more sophisticated code. For the students who easily took to programming it encouraged them to tackle, and learn from, much harder problems, because they stopped worrying about grades. But the effect on learning was most noticeable among the students who had most struggled to “get” programming, and who suddenly were solving the introductory problems that previously had stumped so many.

The very first time we tried this, I received a submission from a student who had been struggling, and was clearly already telling herself a story that she “wasn’t good at this.” Her journal started off with something like:

*I have no idea what I’m doing and I’m totally lost, but Mr. Rea says that all I have to do is make mistakes and write about them to get a good grade and I can at least do that.*

She then made a half-hearted attempt to write a loop, and wrote:

*Well that doesn’t work at all. I thought all I had to do was add 1 to x each time but it says x is undefined. Hmm. Maybe I was supposed to say what x was…*

And then she just kept going, repeatedly making disparaging comments about her understanding and ability, but then saying, “Oh, wait, maybe…” and making a tiny bit of progress. Step-by-painful-step she eventually got to the end. Her program worked; she solved the problem.

Clearly we were onto something.

Research shows that students who deliberately practice “metacognitive reflection” (that is, thinking about their own thinking) can learn more. A lot more. The first time I tried to implement metacognitive reflection I had students write answers to daily prompts about their experiences in class. That flopped. From their point of view it was just unnecessary work, and they answered the questions as briefly, and thus as shallowly, as possible.

However, in my computer science classes the commentary in student journals was essentially metacognitive reflection, but in a more organic, less artificial form. It was both more timely, being written while they were working instead of later in the day, and more intrinsic to their work.

The overall results were so encouraging that I started teaching all my classes this way, primarily because of the effect on learning. But it came with another benefit: plagiarism no longer worked.

Unless my students were more devious than I ever realized, even before I started using the journal approach I rarely had a problem with plagiarism, but it did happen now and then. (Maybe the most discouraging part of pursuing the rare plagiarism cases was skepticism from my non-technical colleagues, who had a misperception that programming was like the math classes they took, in which there was always a single right answer, and therefore a ‘right’ way to find it. But identical code is less like identical arithmetic, and more like identical poetry.)

When I started using the journaling approach, one colleague (a big fan of the AP) said that you can’t use problems from projecteuler.net because solutions to those problems are all over the internet and students could just Google the answers. I tried (and failed, I think) to explain that even if somebody looks up the answer to a problem, that doesn’t give them a narrative of their journey. And if somebody wanted to go through all the trouble of *pretending* to solve a problem, inventing mistakes and writing about them, with plausible detail, well that’s probably still a good learning experience.

Every now and then I did receive a notebook that made me suspicious: the code would take a huge leap, even a total transformation, with no explanation. I always thought of the classic Sidney Harris comic where step two of a proof is “Then a miracle occurs.”

But there was no need to argue with the student about whether or not they ‘cheated’. The failure to document their thinking, the great unexplained leap, resulted in a lower grade, and depending on what else was in their journal it might be a very low or failing grade. It happened rarely, and never twice from the same student.

Which brings us back around to the challenge of ChatGPT, and why I believe it is not a problem but an opportunity. There is a better way to teach programming…and really *all* subjects…than asking students to turn in polished final products, and because that way is largely immune to plagiarism, perhaps the crisis brought to a head by ChatGPT will inspire more teachers to try it.

Update (12/15/25): In the ~3 years since I wrote this I’ve seen more and more calls to focus on “Process over Product.” Just recently I came across this piece, which has ideas for a broad range of assessments that teachers might adopt because they are ChatGPT-proof, but really they are just much better ways of assessing:
[https://www.theaugmentededucator.com/p/fourteen-ai-proof-assessment-methods](https://www.theaugmentededucator.com/p/fourteen-ai-proof-assessment-methods)
` };
}
