/* The page is built from the list below. demo/python.js turns it into a page: `backticks` mark code, *asterisks* mark italics and [words](#read-id) make a link.
   Each entry is [its heading, the explanation, the example program, null, what the copy is called in Sketchbook].
   Left out on purpose, for learners to build: max, min, sum, sorted, abs and randint. Don't let an example give one of them away. */
{
const intro = `
Python can do thousands of things. You don’t need most of them.

[Four tools](#read-tools) do almost all the work: *arithmetic*, *comparisons*, *variables* and *branches*. A list is a way to have as many variables as you want. Almost everything else is a convenience. It saves typing, but it doesn’t let you do anything new.

Read each program first and guess what it prints. Then press *Result*. If you guessed wrong, good. You just found something worth figuring out. To change the program and see what happens, press *Open in Sketchbook*. You’ll get your own copy.

A few of the examples draw a picture. The drawing commands are explained in [Drawing with Python](#read-drawing).`;

const sections = [
  { id: 'print', title: 'Print', intro: 'This one comes first because it’s how a program tells you anything.', commands: [
    ['print(something)', 'Shows you a value. Text goes inside quotation marks, and numbers don’t. Put commas between things to print them on the same line.\n\nWhen a program surprises you, `print` is how you find out why.', `
print("Hello")
print(7)
print("7 times 6 is", 7 * 6)
print("7 * 6")`, null, 'print'],
    ['# a note', 'Python ignores everything after a `#`. Notes are for people, including you, next month.', `
# Python skips this line.
print("But not this one.")  # It skips this part.`, null, 'Notes'],
  ] },
  { id: 'arithmetic', title: 'Arithmetic', intro: '', commands: [
    ['+  -  *  /', 'Add, subtract, multiply and divide. Multiplying and dividing happen before adding and subtracting, as in math class. Use parentheses when you want a different order.\n\nDividing always gives you a decimal, even when it comes out even.', `
print(2 + 3 * 4)
print((2 + 3) * 4)
print(7 / 2)
print(6 / 2)`, null, 'Arithmetic'],
    ['a // b', 'Divides and rounds *down* to a whole number. If 5 kids share 17 cookies, how many whole cookies does each one get?', `
print(17 // 5)
print(20 // 5)
print(3 // 5)
print(3.99 // 1)`, null, 'Dividing and rounding down'],
    ['a % b', 'The *remainder*: what’s left over after you divide. Those 5 kids shared 17 cookies. How many are still on the plate? It has nothing to do with percents.\n\nIt’s more useful than it looks. A clock is a remainder: five hours after 10 o’clock isn’t 15 o’clock.\n\nWhat do you get when you divide an even number by 2 and keep the remainder? What about an odd number?', `
print(17 % 5)
print(20 % 5)
print(3 % 5)
print("Five hours after 10 is", (10 + 5) % 12)`, null, 'Remainders'],
  ] },
  { id: 'comparisons', title: 'Comparisons', intro: 'A comparison is a question with only two possible answers: `True` or `False`. They’re called *Booleans*, and they’re values, the same way numbers are. They need their capital letters.', commands: [
    ['a < b,  a > b', 'Less than, and greater than. For “less than or equal to”, type `<=`. For “greater than or equal to”, type `>=`.', `
print(3 < 5)
print(3 > 5)
print(5 < 5)
print(5 <= 5)`, null, 'Less than and greater than'],
    ['a == b,  a != b', 'Are they the same? Are they different? Asking takes *two* equals signs, because one equals sign already has another job. (See Variables.)\n\nThe last line of this program surprises almost everybody. Computers round off decimals, and sometimes it shows. So be careful with `==` when there are decimals around.', `
print(2 + 2 == 4)
print(2 + 2 != 4)
print("cat" == "Cat")
print(0.1 + 0.2 == 0.3)`, null, 'Same and different'],
    ['and,  or,  not', 'Put questions together.\n- `and` is true if *both* sides are true\n- `or` is true if *at least one* side is true\n- `not` flips the answer', `
height = 125
with_adult = False

print(height > 120 and with_adult)
print(height > 120 or with_adult)
print(not with_adult)`, null, 'and, or, not'],
  ] },
  { id: 'variables', title: 'Variables', intro: '', commands: [
    ['name = value', 'Gives a value a name, so you can use it again. Pick a name that says what it’s for. Names can’t have spaces, so people use `_` instead.\n\nThis isn’t the equals sign from math class. It’s an instruction: work out what’s on the right, then put it in the name on the left.', `
price = 4
how_many = 3
total = price * how_many
print("That will be", total)

price = 5
print("Now the total is", total)`, null, 'Naming a value'],
    ['x = x + 1', 'In math class this would be impossible. Here it’s one of the most useful lines there is. Python does the right side first: take the old `x` and add 1. That becomes the new `x`.', `
x = 10
x = x + 1
print(x)
x = x * 2
print(x)`, null, 'Changing a variable'],
    ['global x', 'You’ll need this one when you make things move. The commands inside `draw` get a workspace of their own. They can look at a variable from outside, but to *change* it, they have to say so first. That’s what `global` does.\n\nOpen this in Sketchbook and delete the `global` line. What does Python say?', `
import p5

size = 0

def setup():
    p5.createCanvas(400, 300)

def draw():
    global size
    p5.background("gold")
    p5.circle(200, 150, size)
    size = size + 1`, null, 'global'],
  ] },
  { id: 'branches', title: 'Branches', intro: 'So far, every program does the same thing every time, from top to bottom. A branch lets it decide.\n\nTwo things to watch for. The line that asks the question ends with a colon. The lines that depend on the answer are *indented*: they start four spaces in. That’s how Python knows where the branch stops.', commands: [
    ['if question:', 'If the answer is `True`, Python runs the indented lines. If it’s `False`, it skips them.', `
temperature = 20

if temperature < 32:
    print("It's freezing.")
    print("Wear a hat.")

print("Have a nice day.")`, null, 'if'],
    ['elif question:,  else:', '`else` means “otherwise”. `elif` is short for “else, if”: otherwise, ask another question. Use as many as you need. Python runs the first one that’s true, and skips the rest.\n\nChange `guess` until you’ve seen all three answers.', `
secret = 37
guess = 40

if guess < secret:
    print("Too low")
elif guess > secret:
    print("Too high")
else:
    print("You got it")`, null, 'elif and else'],
    ['while question:', 'Like `if`, except that when it gets to the end of the indented lines, it goes back and asks again. It keeps going until the answer is `False`.\n\nA sheet of paper is about a tenth of a millimeter thick. Fold it in half and it’s twice as thick. How many folds would it take to reach the moon? Guess before you look.\n\nIf the answer never becomes `False`, the program never stops, and the page freezes. Everybody does this sooner or later. If it happens to you, close the tab.', `
paper = 0.1            # millimeters
moon = 384400000000    # millimeters
folds = 0

while paper < moon:
    paper = paper * 2
    folds = folds + 1

print(folds, "folds")`, null, 'Folding paper to the moon'],
  ] },
  { id: 'lists', title: 'Lists', intro: 'What if you need a hundred variables? Or you don’t know how many you’ll need until the program is running? Use a list. It’s one name for a whole row of values.', commands: [
    ['[a, b, c]', 'Square brackets make a list. To get one thing out, say which one. Python starts counting at *0*, so the first thing is number 0. You’ll forget this, and then you’ll remember it.\n\nYou can change one thing in a list, too, as if it were a variable. It is one.', `
pets = ["cat", "dog", "fish"]
print(pets[0])
print(pets[2])

pets[2] = "shark"
print(pets)`, null, 'Lists'],
    ['things.append(value)', 'Adds one more thing to the end of a list. You can start with an empty list, `[]`, and let the program fill it.', `
doubles = []
n = 1

while n < 100:
    doubles.append(n)
    n = n * 2

print(doubles)`, null, 'append'],
    ['len(things)', 'How many things are in the list. It’s short for “length”.\n\nIf there are 4 things, and the first one is number 0, what number is the last one?', `
planets = ["Mercury", "Venus", "Earth", "Mars"]
print(len(planets))

i = 0
while i < len(planets):
    print(i, planets[i])
    i = i + 1`, null, 'len'],
  ] },
  { id: 'conveniences', title: 'Conveniences', intro: 'You could live without these. You’d just type a lot more.', commands: [
    ['for i in range(n):', 'Counting with `while` takes three lines: start at 0, ask if you’re done, add 1. This does all of that in one. `range(5)` counts five numbers starting at 0, so it stops at 4.\n\nYou can also tell it where to start, where to stop, and how big a step to take. It stops *before* it gets to the second number.', `
for i in range(5):
    print(i)

print("By threes:")
for i in range(10, 20, 3):
    print(i)`, null, 'for and range'],
    ['for thing in things:', 'Goes through a list, one thing at a time. Compare it to the program with the planets, above.', `
planets = ["Mercury", "Venus", "Earth", "Mars"]

for planet in planets:
    print("Hello,", planet)`, null, 'for with a list'],
    ['def name(value):', 'Teaches Python a new word. The indented lines say what it means. Nothing happens until you use the word, and then you can use it as often as you like.\n\nNow you know what `def setup():` and `def draw():` were doing in the drawing programs.', `
def cheer(team):
    print("Go,", team)
    print("Go, go, go!")

cheer("Otters")
cheer("Badgers")`, null, 'def'],
    ['return value', '`print` shows an answer to *you*. `return` hands it back to the *program*, so you can do something else with it. It also ends the function, right there.', `
def square(n):
    return n * n

print(square(5))
print(square(3) + square(4))
print(square(square(2)))`, null, 'return'],
  ] },
  { id: 'borrowed', title: 'Borrowed', intro: 'Other people have already written a lot of Python. `import` lets you use it. After that, you say whose it is, then a dot, then what you want: `random.random()`. It’s the same thing `import p5` does.', commands: [
    ['random.random()', 'A number you can’t predict. It can be 0, or anything from there up to 1, but never 1 itself. Press *Result* again and you’ll get new ones.\n\nThat may not sound like much, but every kind of chance is hiding in it. How would you roll a die, and get 1, 2, 3, 4, 5 or 6? (If it says 4.0, that counts as 4.) How would you pick a random color? Everything you need is on this page.', `
import random

print(random.random())
print(random.random())
print(random.random())`, null, 'random'],
    ['math.sqrt(x)', 'The square root of `x`: what number, times itself, makes `x`? The last line should give back exactly 2. Does it?', `
import math

print(math.sqrt(49))
print(math.sqrt(2))
print(math.sqrt(2) * math.sqrt(2))`, null, 'Square roots'],
    ['math.sin(x),  math.cos(x)', 'As `x` gets bigger, both of these go smoothly up and down between -1 and 1, forever. That makes them good for waves, circles and anything that swings.\n\n`x` is an angle, but not in degrees. A whole turn is `2 * math.pi`, which is a little more than 6.28.\n\nWhere do the numbers come from? You can work them out yourself. See [Trig from the Ground Up](#read-trig).', `
import p5
import math

def setup():
    p5.createCanvas(400, 300)
    p5.background("white")
    p5.strokeWeight(8)
    for x in range(0, 401, 10):
        p5.stroke("tomato")
        p5.point(x, 150 + 100 * math.sin(x / 40))
        p5.stroke("teal")
        p5.point(x, 150 + 100 * math.cos(x / 40))`, null, 'Sine and cosine'],
  ] },
  { id: 'together', title: 'All Together', intro: '', commands: [
    ['A wandering dot', 'At every step, the dot flips a coin to decide between left and right. Then it flips another to decide between up and down. It leaves a trail wherever it goes.\n\nRun it a few times. Left and right are equally likely, so you’d think it would stay near the middle. Why doesn’t it?\n\nWhat happens if you change one of the 3s to a 4?', `
import p5
import random

x = 200
y = 150
steps = 0

def nudge():
    if random.random() < 0.5:
        return 3
    else:
        return -3

def setup():
    p5.createCanvas(400, 300)
    p5.background("midnightblue")
    p5.noStroke()

def draw():
    global x, y, steps
    for i in range(10):
        x = x + nudge()
        y = y + nudge()
        steps = steps + 1
        p5.fill(255, steps // 10 % 256, 100)
        p5.circle(x, y, 5)`],
  ] },
];

const outro = `
## What’s missing, on purpose

Python has \`max\`, \`min\`, \`sum\`, \`sorted\` and \`abs\`. They find the biggest number in a list, find the smallest, add them all up, put them in order, and turn a negative number positive. They all work, and you can use them whenever you like.

They aren’t on this page because you can build every one of them out of what is. Once you’ve written your own, you’ll know what Python’s is doing. You’ll also be able to build the ones Python doesn’t have.

Start with this one. Here’s a list: \`[31, 4, 159, 26, 53]\`. You can see right away that 159 is the biggest. How would you find it if you could only look at one number at a time?

These examples run on Pyodide, which is Python inside your browser, and on p5.js. [See the credits](#credits).`;

// Headings are code, except for ideas, which start with a capital letter.
ESSAYS.python = pyGuide({ intro, sections, outro, heading: (name, words) => /^[A-Z]/.test(name) ? words(name) : name.split(',  ').map(n => `<code>${n.replace(/</g, '&lt;')}</code>`).join(', ') });
}
