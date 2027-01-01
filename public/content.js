/* All the words on the site live in this file. Edit here; app.js decides how they are laid out. */
const SITE = {
  name: 'Code as Art',
  tagline: 'Seeing in Patterns, Thinking in Code',
  email: 'hello@codeasart.com',
  what: 'Personal and small-group mentoring in coding and math', // shown on course pages and in the footer

  hero: {
    title: 'Don’t just follow instructions. Create them.',
    sub: 'Personal and small-group mentoring in coding and math. And life.',
    text: 'Each course is built around a question worth being curious about: fractals, primes, orbits, 3D worlds. You learn to program because you need it to see what happens next.',
  },

  /* Introduces David on the home page. "short" is used on the Library page. */
  teacher: {
    title: 'I’m David, and I’ll be your mentor',
    text: 'I’ve taught computer science and physics at Exeter and Andover, and in the physics and architecture departments at the University of Colorado. I have a master’s in education from Harvard.',
    short: 'I’m David. I offer personal and small-group mentoring in coding and math.',
  },

  /* Closes every library page, after the piece's own "end" below (a question in bold, then an invitation). The middle part is an email link. */
  ending: ['Other stories and ideas are welcome, too. I also mentor kids and adults in coding and math, one to one and in small groups. ', 'Write to me', '.'],
  byline: 'David, who mentors kids and adults in coding and math', // at the top of library pages, linked to About

  groups: 'Small groups start when a few learners are a good match. Interested?', // followed by a "Write to me" link

  how: {
    title: 'How it works',
    steps: [
      { title: 'Write to me', text: 'Tell me a little about the learner, and what they’re curious about.' },
      { title: 'Choose a course', text: 'Pick one from this site, or bring an idea of your own.' },
      { title: 'Meet online, one-to-one', text: 'The learner writes the code, and gets good questions and help when they’re stuck. Near Steamboat Springs? We can meet in person.' },
    ],
  },

  /* The "good fit" section on the home page. Theme pages link to it. */
  fit: {
    title: 'Is this a good fit for my child (or me)?',
    lead: 'Capable of math. Uninspired by math class.',
    caption: ['If your child (or you) would rather doodle in the margins than answer repetitive questions, ', 'we should talk', '.'], // the middle part is an email link
    listTitle: 'This might be your child if they:',
    list: ['are bored by most math lessons, but light up at a harder puzzle', 'will keep playing with a problem after finding the “right” answer, but only if they find the problem interesting'],
    note: 'They don’t have to be “good at math.” They may even think they’re bad at it.',
    try: ['Not sure? Leave ', 'a few of my favorite puzzles', ' lying around and see what happens.'], // the middle part links to the puzzles page
    notTitle: 'Probably not the right fit if you are just looking for:',
    notList: ['homework help', 'test prep', 'a certificate'],
  },

  courses: [
    { id: 'fractals', img: 'mandelbrot.png', title: 'Fractals', line: 'Shapes with endless detail, drawn by very short programs.',
      about: 'Repeat a tiny rule many times and something surprising appears. We start with a snowflake made of triangles and work up to the Mandelbrot set.',
      make: ['A Koch snowflake that grows a level at a time', 'Your own Mandelbrot explorer, with colors you choose', 'A gallery of Julia sets'],
      meet: ['Functions that call themselves', 'Complex numbers, from the beginning', 'What “infinite” means when a screen has only so many pixels'],
      read: ['mandelbrot'] },
    { id: 'primes', slug: 'number-theory', img: 'primes.svg', title: 'Number theory', line: 'Primes, the Fibonacci sequence and other patterns in whole numbers, turned into pictures.',
      about: 'Whole numbers are full of patterns, from the primes to the Fibonacci sequence. You write a program to find them, turn what it finds into graphics so you can see what’s going on, make a guess, and then try to break your own guess.',
      make: ['A prime finder, then a much faster one', 'A spiral that shows primes falling into lines', 'A drawing that grows from the Fibonacci sequence', 'An experiment of your own design'],
      meet: ['Loops and lists', 'Turning numbers into pictures', 'Why some programs are thousands of times faster than others', 'The difference between evidence and proof'],
      read: [] },
    { id: 'physics', slug: 'motion-and-physics', img: 'bounce.svg', title: 'Motion and physics', line: 'Bouncing balls, collisions and planets in orbit.',
      about: 'A simulation is a small world where you write the laws. We start with one falling ball and build toward a solar system.',
      make: ['A ball that bounces the way a real one does', 'A box of balls that collide with each other', 'Planets that stay in orbit, or fly off if you get it wrong'],
      meet: ['Position, velocity and acceleration', 'Breaking motion into small steps', 'How to tell whether a simulation can be trusted'],
      read: [] },
    { id: 'graphics', slug: 'math-behind-3d-and-ai', img: 'threed.svg', title: 'The Math Behind 3D and AI', level: 'Intermediate and up', line: 'The same math drives video games, animated films and artificial intelligence. Build it up yourself, from first principles.',
      about: `There’s a corner of school math that many people find abstract and boring, right up until they need it to move something on a screen. Then it’s useful, interesting, and a lot easier to understand.

You start with a cube. To turn it, you have to work out where every corner goes, and the math that does that is the math behind computer graphics. It’s also at the heart of artificial intelligence, which runs on the same kind of calculation at an enormous scale.

This one is for students who have already written some programs of their own. If you haven’t had algebra yet, the learning curve will be steeper…but you’ll come out of it knowing some algebra.`,
      make: ['A wireframe cube you can spin', 'Solid shapes with light and shadow', 'A small scene to move through'],
      meet: ['Coordinates in three dimensions', 'Trigonometry, when you have a reason to want it*', 'Matrices: one tool for turning, stretching and moving anything', 'Organizing a program as it gets bigger'],
      note: '* Don’t be intimidated by the word “trigonometry”. I didn’t do well in trig in school, and quickly forgot it, but learned to love it through 3D graphics programming.',
      read: [] },
    { id: 'puzzles', slug: 'beyond-brute-force', img: 'euler.svg', title: 'Beyond Brute Force', line: 'Puzzles where trying everything would take the computer a thousand years, but a clever algorithm takes a second.',
      about: 'How many ways can you make change for a dollar? What’s the shortest route through a maze? Can you break a secret code? Some of the puzzles are about numbers, and others are about paths, games or arranging things. They’re easy to describe, and when they’re small, you can solve them with brute force: have the computer try every possibility. Make them bigger, and that could take longer than a lifetime. To get an answer in a reasonable time, you have to spot a pattern or find a clever algorithm.',
      make: ['Solutions you can explain to someone else', 'A journal of what you tried and why', 'A toolkit of your own functions to reuse'],
      meet: ['Breaking a problem into parts', 'When brute force works and when it fails', 'Being stuck, and what to do next'],
      read: [] },
  ],

  /* Shown at the bottom of the Courses page. When one opens, move it up into "courses". */
  futureCourses: [
    { demo: 'map', title: 'Making maps with D3', text: 'Turn geographic data into interactive maps, using a JavaScript library called d3.js. This one isn’t for beginners: you’ll need some programming experience first.', try: 'Try it: press a button to change one word of the code, and the whole world changes shape.' },
  ],

  /* Shown on the home page. Each visit starts on a random one, and it changes once a minute. */
  quotes: [
    { text: 'A mathematician, like a painter or poet, is a maker of patterns.', by: 'G. H. Hardy', from: 'A Mathematician’s Apology' },
    { text: 'We have to try to cure our faults by attention and not by will.', by: 'Simone Weil', from: 'Gravity and Grace' },
    { text: 'The Analytical Engine weaves algebraical patterns just as the Jacquard⁠-⁠loom weaves flowers and leaves.', by: 'Ada Lovelace', from: 'Notes on the Analytical Engine, 1843' },
    { text: 'For the mind does not require filling like a bottle, but rather, like wood, it only requires kindling.', by: 'Plutarch', from: 'On Listening to Lectures' },
    { text: 'It is impossible to be a mathematician without being a poet in soul.', by: 'Sofia Kovalevskaya', from: 'from a letter' },
    { text: 'The intelligence only grows and bears fruit in joy.', by: 'Simone Weil', from: 'Reflections on the Right Use of School Studies' },
    { text: 'We can only see a short distance ahead, but we can see plenty there that needs to be done.', by: 'Alan Turing', from: 'Computing Machinery and Intelligence, 1950' },
    { text: 'The most beautiful experience we can have is the mysterious. It is the fundamental emotion that stands at the cradle of true art and true science.', by: 'Albert Einstein', from: 'The World As I See It' },
    { text: 'The traditional manner for handling very difficult problems is to give them to students and tell them they are easy.', by: 'Alan Kay (paraphrased)', from: 'Foreword to Watch What I Do, 1993' },
    { text: 'A good problem is something you don’t know how to solve. That’s what makes it a good puzzle, and a good opportunity.', by: 'Paul Lockhart', from: 'A Mathematician’s Lament' },
  ],

  approach: {
    title: 'What do you do when you don’t know what to do?',
    intro: 'School is good at teaching what to know and how to do things. But what do you do when both run out? That is where creativity, persistence and judgment come from, and it’s what you’ll practice here.',
    ideas: [
      { img: 'climbers.webp', title: 'You get an ally, not a judge', text: 'It is hard to take risks in front of someone who is grading you. You won’t get grades, but you will learn to do difficult things.' },
      { img: 'airplanes.webp', title: 'The process matters more than the product', text: 'Coaches watch, give feedback and watch again. We work the same way, and you keep a journal of drafts, wrong turns and fixes. That record shows what you learned.' },
      { img: 'map.webp', title: 'Real questions come without an answer key', text: 'You will make guesses, test them and sometimes be wrong. Slow, careful thinking and second tries count for more here than quick right answers.', read: 'maths' },
      { img: 'dovetail.webp', title: 'You learn by making things', text: 'Every course ends in something you built and can show to people. If you don’t care about the thing you are making, we change the thing.' },
      { img: 'flashlight.webp', title: 'A good task keeps you playing', text: 'What do you do after your program works? If you keep playing with it because it gives you pleasure, it was a good task. If you confirm that it works and then ignore it, it wasn’t a good choice, and you deserve a better one. With prime factors, students almost always start typing in bigger and bigger numbers.', link: ['#course-primes', 'See the number theory course'] },
      { img: 'lantern.webp', title: 'AI changes what is worth learning', text: 'AI can write a lot of code. Deciding what to build, noticing when it’s wrong and understanding why it works are still up to you.' },
    ],
    // "groups" adds the small-groups line and its contact link. "planned" marks something that isn't on offer yet.
    together: {
      title: 'Learning with other people',
      items: [
        { title: 'Learning with peers', text: 'Peers are critical for learning. In a group, you help each other solve problems, without needing a teacher.', groups: true },
        { title: 'Showing your work to an audience', text: '<a href="https://hthgse.edu/podcasts/s03e22-ron-berger-on-presentations-of-learning/">Public performance matters in learning.</a> You’ll present what you’re working on to other learners. Later, there will be a showcase of student projects, each introduced and explained by its author, with no real names.', planned: true },
      ],
    },
  },

  /* type: 'learn' or 'essay'. Essays also need a file in essays/. */
  /* The Services and pricing page. */
  pricing: {
    title: 'Services and pricing',
    about: 'One-to-one online sessions in coding and math. Start with 4 sessions for $400.', // shown in search results
    intro: 'Live, one-to-one sessions in coding and math, online. Take any course, or bring an idea of your own.',
    offer: { name: 'Starter package', price: '4 sessions for $400', text: 'Each session is one hour, one-to-one, at $100 an hour.' },
    listTitle: 'What you get',
    list: [
      { text: 'A mentor’s full attention, on something the learner is curious about' },
      { text: 'Sessions paced to the learner, who writes all the code' },
      { text: 'A journal of drafts, wrong turns and fixes that shows what they learned' },
      { text: 'Help between sessions: send one question or program, and get a written answer within two weekdays' },
    ],
    groups: { title: 'Small groups', text: 'In a group, learners help each other solve problems.' },
    free: { title: 'Free for everyone', text: 'Read anything in the <a href="#library">Library</a>, and write and run Python in <a href="workbench/">Workbench</a>. You don’t need an account for either.' },
    questionsTitle: 'Common questions',
    questions: [
      { q: 'How do we start?', a: 'Write and say a little about the learner, and what they’re curious about. Then pick a course together.' },
      { q: 'How long is a session?', a: 'One hour.' },
      { q: 'How do I pay?', a: 'Begin with the starter package: 4 sessions for $400. After that, continue in packages of four at the same rate.' },
      { q: 'What if we need to change a session?', a: 'Give 24 hours’ notice and it moves to another time.' },
      { q: 'How old should a learner be?', a: 'Usually about 13 and up. What matters more is reading comfortably, typing a little, and enjoying a hard puzzle. Not sure? <a href="mailto:hello@codeasart.com?subject=Is%20this%20a%20good%20fit%3F">Write to me</a>.' },
      { q: 'Do you help with homework or test prep?', a: 'No, and there are no grades or certificates. <a href="#fit">See who this is a good fit for</a>.' },
    ],
  },

  /* The Credits page, linked at the bottom of every page. Licenses require some of these lines, so don't remove one while the site still uses it. Full texts: licenses.txt and workbench/licenses.txt. */
  credits: {
    title: 'Credits',
    intro: 'This site is built with work that other people have shared with everybody. Thank you to all of them.',
    items: [
      { name: 'p5.js 1.9.4', url: 'https://github.com/processing/p5.js/tree/v1.9.4', by: 'the Processing Foundation and contributors', use: 'Draws the pictures in Workbench and in the Python examples.', license: 'GNU LGPL 2.1', text: 'workbench/licenses.txt' },
      { name: 'Pyodide 0.26.2', url: 'https://github.com/pyodide/pyodide/tree/0.26.2', by: 'the Pyodide contributors', use: 'Runs Python inside your browser. It includes Python itself, from the Python Software Foundation.', license: 'Mozilla Public License 2.0, and the Python license', text: 'workbench/licenses.txt' },
      { name: 'pyde', url: 'https://github.com/milesberry/pyde', by: 'Miles Berry', use: 'Workbench is adapted from it, and the Python examples connect to p5.js in a similar way.', license: 'MIT License', text: 'workbench/licenses.txt' },
      { name: 'lz-string 1.5.0', url: 'https://github.com/pieroxy/lz-string', by: 'pieroxy', use: 'Packs a whole program into a link.', license: 'MIT License', text: 'licenses.txt' },
      { name: 'D3', url: 'https://d3js.org', by: 'Mike Bostock', use: 'Draws the Game of War graph and the map on the Courses page. It includes work by Charles Karney and Robert Penner.', license: 'BSD and ISC licenses', text: 'licenses.txt' },
      { name: 'TopoJSON and World Atlas', url: 'https://github.com/topojson', by: 'Mike Bostock', use: 'The country outlines in the map, made from public domain data by <a href="https://www.naturalearthdata.com">Natural Earth</a>.', license: 'ISC License', text: 'licenses.txt' },
      { name: 'Atkinson Hyperlegible', url: 'https://github.com/googlefonts/atkinson-hyperlegible-next', by: 'the Atkinson Hyperlegible project authors', use: 'The typeface you’re reading, designed for people with low vision.', license: 'SIL Open Font License', text: 'workbench/licenses.txt' },
      { name: 'Tangerine', url: 'https://fonts.google.com/specimen/Tangerine', by: 'Toshi Omagari', use: 'The script typeface for Newton’s Latin.', license: 'SIL Open Font License', text: 'licenses.txt' },
    ],
    note: 'Workbench uses a few more, listed there under More, then About and credits.',
  },

  about: {
    title: 'About David',
    photo: 'images/david.webp',
    alt: 'Black and white portrait of David, drawn in ink dots',
    text: `
I’m a teacher, a programmer, and a maker of things. I’ve taught computer science and physics at Exeter and Andover, and in the physics and architecture departments at the University of Colorado. I have a master’s in education from Harvard. I’ve also founded software startups, painted houses, sold bicycles, interned to a former National Security Advisor, been the CTO of an educational technology company, and spent seven years as the global technology advisor in a private equity firm.

I don’t have a degree in mathematics. Or computer science. Or physics. But I love to teach all three, especially at the same time.

I’m passionate about what happens when a student doesn’t know what to do next. That’s where the real learning is, and I want students to get comfortable there: notice what’s wrong, wonder why, try something else. I love the moment when math stops being something to memorize and becomes something you use to accomplish something you care about.

And it’s not really about the math, or even the coding. It’s about learning the skills of perseverance, curiosity, problem-solving, [asking questions](#read-blacksmith), and knowing *what to do when you don’t know what to do* that will be useful in any career.

I live in Steamboat Springs, Colorado, where I raise boys and ride mountain bikes more slowly than I used to. I geek out on hand-cut dovetails, forged knives, and smoked brisket. I’ve written for Climbing magazine and co-authored a game about Beowulf. I once finished a 24-hour mountain bike race without a working headlight. Decades before ChatGPT I wrote a program that evolves poetry, largely to impress an opera singer. (It got me interviewed by NPR and the BBC, but the opera singer remained insufficiently impressed.)
`,
  },

  /* The search box on the Library page. It looks at each piece's title, text and "tags" below. Visitors never see the tags: use them for words people might type that the piece itself doesn't use. */
  search: {
    label: 'Search the library',
    none: 'Nothing on that yet.',
    ask: 'Want me to write about it? Tell me at', // followed by an email link
    close: 'Nothing matches all of that, but these come close.', // the ask line follows this one, too
  },

  /* The order of the Learning Resources on the Library page, easiest first. Add each new one's id here; any that are missing go last.
     Essays keep the order they have in the list below. When everything is showing, the two take turns, starting with an essay. */
  /* What each Learning Resource builds on goes beside its card below, as a list of ids:
       buildsOn: the reader needs these first. The page says so at the top.
       codeUses: only needed to write the code; the page makes sense without them.
     "Where to go next" at the end works itself out: first the pieces that build on this one, then the ones after it in learnOrder. */
  learnOrder: ['puzzles', 'tools', 'drawing', 'python', 'loops', 'voronoi', 'chase', 'mandelbrot', 'trig'],

  library: [
    { id: 'ceiling', slug: 'staring-at-the-ceiling', type: 'essay', img: 'ceiling.webp', alt: 'A person sitting cross-legged on a hill, in silhouette, looking up at a sky full of stars', title: 'Staring at the Ceiling', text: 'Being good at programming has less to do with intelligence than with attention. And attention isn’t what we tell kids it is.',
      tags: 'attention, focus, concentration, persistence, puzzles, problem solving, infinite series, calculus, proof, beauty, math, history of math, parents',
      end: ['What has held your attention lately, or your child’s, without anybody asking it to?', 'I’d love to know what it was.'] },
    { id: 'pool', slug: 'school-in-a-pool', type: 'essay', img: 'pool.webp', alt: 'A boy in swim goggles loosening a drain cover at the bottom of a pool with a screwdriver, while another boy’s feet dangle in the water', title: 'School in a Pool', text: 'Two boys, one screwdriver and about a hundred dives. Everything I want school to be happened at the bottom of a swimming pool.',
      tags: 'authentic work, real-world learning, hands-on, projects, failure, grades, motivation, confidence, teamwork, siblings, school, homeschooling, parents',
      end: ['Have you, or your kids, ever pulled off something you were told couldn’t be done?', 'I want to hear that story.'] },
    { id: 'puzzles', type: 'learn', img: 'bear.svg', alt: 'The face of a bear, made of a patchwork of triangles in ten different colors', title: 'What Color Is the Bear?', text: 'A few of my favorite puzzles. If they get under your skin, or your child’s, programming might, too. (There are no answers here.)',
      tags: 'puzzles, riddles, brain teasers, logic, logic puzzles, problem solving, games, math, cipher, code breaking, cryptogram, cryptography, secret codes, coins, balance scale, counterfeit, Tower of Hanoi, magic square, sums, lockers, doors, bridge, manhole, census, gifted, family, kids, parents, homeschooling, beginners, persistence',
      end: ['Which one are you still thinking about?', 'Write and tell me what you’ve tried. I won’t give you the answer, but I might ask you a good question.'] },
    { id: 'tools', slug: 'four-tools', type: 'learn', img: 'tools.webp', alt: 'An old photograph of a wooden tool chest holding a hammer, a tipped balance, a box labeled n with a card reading 91, and a forked branch', title: 'Four Tools', text: 'Arithmetic, true-or-false questions, variables and branches. With those four, you can write just about any program there is, in any language.', course: 'puzzles',
      tags: 'beginners, basics, booleans, if statements, conditionals, while loops, recursion, algorithms, learning to code, BASIC, Python, C, assembly, Smalltalk, Scheme, Lisp, programming languages, Turing machine, prime numbers, factors',
      end: ['What’s the biggest number you tried, and what did your program do with it?', 'Write and tell me. If you found a way to get all the prime factors, I’d love to hear how you got there.'] },
    { id: 'drawing', slug: 'drawing-with-python', type: 'learn', img: 'drawing.webp', alt: 'A sailboat with a white sail and a red sail on a zigzag teal sea, under a gold sky', title: 'Drawing with Python', text: 'You only need 22 words to draw almost anything, make it move and have it follow your mouse. Here’s each one, with an example you can run.',
      tags: 'art, computer art, creative coding, graphics, animation, games, geometry, coordinates, beginners, Python, p5',
      end: ['What’s the first thing you drew that wasn’t on this page?', 'Send me a picture, or the code. I’d love to see it.'] },
    { id: 'python', slug: 'just-enough-python', type: 'learn', img: 'python.webp', alt: 'A tangled path of dots wandering across a dark blue background, turning from pink to orange to yellow', title: 'Just Enough Python', text: 'Four tools do almost all the work in any program. Here they are, along with a few conveniences, and examples you can run.',
      tags: 'programming basics, beginners, reference, cheat sheet, syntax, arithmetic, math, comparisons, booleans, variables, if statements, conditionals, loops, lists, arrays, functions, random numbers, modulo, remainder, import, coding, Workbench',
      end: ['Which of Python’s own functions did you build for yourself?', 'Send me your version. I’d like to see how you did it.'] },
    { id: 'loops', slug: 'how-to-write-a-loop', type: 'learn', img: 'loops.webp', alt: 'Five lines of code on notebook paper with the numbers that change circled in red, and an arrow to a sticky note with five rectangles drawn one inside another', title: 'How to Write a Loop', text: 'Stuck on a loop? Don’t start with the loop. Write it out the long way first, and turn it into one in five steps.',
      buildsOn: ['drawing', 'python'],
      tags: 'loops, while loops, for loops, iteration, repetition, repeat, patterns, variables, refactoring, debugging, infinite loop, beginners, stuck, help, rectangles, nested, art, computer art, Python, p5, Workbench',
      end: ['What loop were you stuck on, and which step got you unstuck?', 'Write and tell me. If you’re still stuck, tell me that, too.'] },
    { id: 'chase', slug: 'chase-the-mouse', type: 'learn', img: 'chase.svg', alt: 'A trail of circles curving toward a mouse pointer, close together at first and then farther and farther apart', title: 'Chase the Mouse', text: 'It’s easy to make a circle follow your mouse. Can you make it move as if it had mass: slow to start, and hard to stop?', course: 'physics',
      buildsOn: ['drawing'],
      tags: 'physics, Newton, laws of motion, mass, inertia, acceleration, braking, velocity, speed, animation, games, simulation, distance, Pythagorean theorem, Python, p5, Workbench',
      end: ['What did your circle do that you didn’t expect?', 'Send me a link to it. I’d love to play with it.'] },
    { id: 'mandelbrot', slug: 'mandelbrot-set', type: 'learn', img: 'mandelbrot.png', alt: 'The Mandelbrot set, a black shape with a glowing, endlessly detailed edge', title: 'To Infinity and Beyond with Imaginary Numbers', text: 'Square a number, add a constant, repeat. However far you zoom in on the Mandelbrot set, its edge is never smooth, though your computer may eventually run out of room to process it.', lead: 'Square a number, add a constant, repeat. That one short rule draws the Mandelbrot set.', course: 'fractals',
      codeUses: ['drawing'],
      tags: 'fractals, complex numbers, geometry, art, computer art, graphics, infinity, chaos, math',
      end: ['Why do you think I put “infinity” in the title?', 'There’s more than one good answer. Write and tell me yours.'] },
    { id: 'trig', slug: 'trig-from-the-ground-up', type: 'learn', img: 'trig.webp', alt: 'A circle of green crops seen from the air, surrounded by golden grass, with a long irrigation arm reaching from its center to its edge', title: 'Trig from the Ground Up', text: 'You can find the sine of any angle with nothing but arithmetic. Want to help me figure out why?',
      codeUses: ['drawing'],
      tags: 'trigonometry, geometry, triangles, angles, circles, sine, cosine, calculus, Taylor series, algorithms, math',
      end: ['If you can explain to me why the signs flip, please do.', 'I’d really like to know.'] },
    { id: 'voronoi', type: 'learn', img: 'voronoi.svg', alt: 'A picture divided into about ninety colorful shapes with straight sides, each with one dot inside', title: 'The Closest Point Wins', text: 'Scatter some points at random, give every spot to the point it’s closest to, and you get a Voronoi tessellation.',
      tags: 'Voronoi, tessellation, tiling, geometry, maps, distance, nearest neighbor, algorithms, computer art, art, puzzles, math',
      end: ['What would you try first?', 'Tell me your idea, even if you’re not sure it works.'] },
    { id: 'sourdough', slug: 'source-code-and-sourdough', type: 'essay', img: 'sourdough.webp', alt: 'A round sourdough loaf with a pair of curly braces cut into its crust', title: 'Source Code and Sourdough', text: 'With all the advances in AI-generated code, why should anybody learn to code? For the same reason people still bake bread.',
      tags: 'AI, artificial intelligence, ChatGPT, jobs, careers, hobbies, crafts, baking, why learn to code',
      end: ['Is there something you like to do that machines can do better and faster, but you like to do anyway? Why?', 'I’d love to hear about it.'] },
    { id: 'chatgpt', slug: 'chatgpt-blessing-in-disguise', type: 'essay', img: 'chatgpt.webp', alt: 'A notebook page of handwritten code, with two attempts crossed out, notes about what went wrong, and a third attempt that works', title: 'ChatGPT May Be a Blessing in Disguise for Education', text: 'ChatGPT can do the homework. Maybe that will push us to stop grading finished products, and start paying attention to how students get there.',
      tags: 'AI, artificial intelligence, cheating, plagiarism, homework, grades, assessment, journaling, metacognition, reflection, process over product, debugging, prime numbers, computer science, teaching, teachers, school, homeschooling, parents, why learn to code',
      end: ['Have you ever solved a problem just by explaining it to somebody?', 'I’d like to hear what it was, and who was listening.'] },
    { id: 'why', slug: 'why-am-i-doing-this', type: 'essay', img: 'why.webp', alt: 'Two laughing girls at a dinner table, counting on their fingers', title: 'Why am I doing this?', text: 'One evening I taught a friend’s two daughters to count in binary. Nobody got a grade for it.',
      tags: 'binary, counting, grades, failure, teaching, mentoring, school, homeschooling, parents, about David',
      end: ['Is there an idea somebody once showed you, outside of school, that you’ve never forgotten?', 'I’d like to hear it, and who showed you.'] },
    { id: 'patterns', slug: 'seeing-in-patterns', type: 'essay', img: 'chess.webp', alt: 'A calm young man moving a chess piece while the Devil, across the board, clutches his head', title: 'Seeing in Patterns, Thinking in Code', text: 'Math (and Programming!) is like playing chess with the Devil, if you could take back as many moves as you like.',
      tags: 'programming, math, prime numbers, trigonometry, algorithms, persistence, beauty, poetry, why learn to code',
      end: ['What’s something you thought you understood, until you had to explain it?', 'Tell me what tripped you up.'] },
    { id: 'war', slug: 'the-game-of-war', type: 'essay', img: 'war.webp', alt: 'Thousands of orange and purple dots, crowded together at the left and thinning out to the right', title: 'The Game of War', text: 'When my younger son was 8, he asked how long a card game takes. We wrote some code to find out, and ran into a mystery.',
      tags: 'card games, probability, statistics, averages, data, randomness, simulation, debugging, projects, homeschooling, parents',
      end: ['What has a kid asked you that you couldn’t answer?', 'Send it to me. I collect those.'] },
    { id: 'blacksmith', slug: 'learn-to-program-from-a-blacksmith', type: 'essay', img: 'blacksmith.webp', alt: 'A blacksmith leaning on an anvil, frowning at a bent piece of glowing steel', title: 'Why You Should Learn to Program. From a Blacksmith.', text: 'A blacksmith who doesn’t code noticed something about the programmers in his beginner classes.',
      tags: 'why learn to code, problem solving, debugging, experiments, logic, failure, crafts, hands-on, jobs, careers',
      end: ['What have you figured out by getting it wrong a few times first?', 'I’d like to hear about the wrong tries, too.'] },
    { id: 'maths', slug: 'school-math-vs-real-math', type: 'essay', img: 'maths.webp', alt: 'Chalk drawing: neat rows of identical rectangles break loose and turn into a colorful spiral', title: 'School Math vs. Real Math', text: 'I was bored in math class. The extra credit problem was the real math, and it was years before I understood that.',
      tags: 'prime numbers, factors, square roots, number theory, geometry, algorithms, proof, boredom, gifted, math class, homeschooling, parents',
      end: ['Was there ever a math problem you actually enjoyed?', 'Send it to me. I’d like to try it myself, and share it with others.'] },
  ],


};
