/* Edit the text between the backticks. A blank line starts a new paragraph; *word* is italic; ## is a heading. */
ESSAYS.war = { date: '2025-06-14', url: 'https://codeasart.medium.com/the-game-of-war-8eb701b0eaad', text: `
When my younger son was 8, he was in a phase where he liked playing the card game War. I remember enjoying it as a kid, too, but as an adult it…well, let’s just say it falls short on the “cognitively interesting” scale. The game isn’t quite completely deterministic because there is a random element (which, it turns out, seems to be a necessary element, as I will explain below) but there is absolutely no strategy, decision-making, or skill.

Which means it doesn’t really qualify as a ‘game’ by many definitions. As a player you are merely along for the ride, dutifully flipping cards but not otherwise participating.

However, the excitement of playing, especially when a ‘war’ occurs within the game, seems to work for a lot of kids.

Anyway, my younger son and I were playing War, and I suppose it’s possible I was grumbling about how the game seems to go on forever, when he asked “How long do games take?”

Well, now, that’s an interesting question.

I briefly explained about random distributions, bell curves, and…although I did not actually use the phrase ‘standard deviation’…the shape of the curve.

And then I proposed that we write some code to find the answer. Deterministic games might not be very interesting to play, but the absence of decision-making makes them easy to code.

He was all in.

We got to work using Google Colaboratory, which is my go-to for programming projects like this. I did the typing, but as I coded we talked about how it would work.

Even though I’m a huge proponent of computer science education, I don’t generally advocate trying to teach 8-year-olds how to code. I think it’s more important for them to un-learn the game of school, and learn how to ask and solve and answer questions on their own, and how to keep interesting problems in the back of their mind as they do other things. When parents ask me how to get their young children programming, I say (somewhat tongue-in-cheek…but not really) “move to a farm”. The mindset of doing authentic work while figuring out solutions to problems is ideal preparation for real programming, and although my sample set is admittedly small, I’ve seen real evidence that farm life teaches these skills better than any in-school curriculum.

In the case of the Game of War, my son’s genuine interest in the answer created the perfect conditions for learning. I didn’t expect him to learn how to code, per se, but to see the process of breaking down a complex problem, making and correcting lots of mistakes, and iteratively improving your solution.

Here’s the rough outline of how we broke down the problem:

1. Create a full deck of cards

1. Randomly divide the deck into two hands

1. Play a turn: compare the first card of each hand, and give both cards to whoever has the higher card. (Sub-task: handle a tie, which causes a ‘war’ within the game.)

1. Play a game: keep playing turns until one side or the other had all the cards, counting how many turns it takes.

1. Play lots of games, and find the average number of turns it takes.

We did change one little thing from how the game is played. Usually you put your winnings into a separate pile, and when your hand is empty you pick up the discard pile and keep playing. To simplify the coding, though, I just added winnings to the back of the current hand.

Turns out this changed the game in a critical way…

## A Mystery

We worked our way through our to-do list and, after fixing various bugs, successfully played a game, then another, and another.

And then on one of the games it froze.

We started investigating, and eventually learned that some games, around 10% of them, just kept going and going and going. We kept increasing the upper limit, from 25,000 turns to 50,000, and then to 100,000. It seemed like once a game crossed a threshold of about 2,000 turns it went off into infinity, like a point in the Mandelbrot set crossing over a radius of 2.

I won’t go into everything we looked at, but after convincing ourselves that all our code was working properly, the only thing we could think of was that little change, where we added winnings directly to our hand.

What we realized is that when you put the cards that you win into a pile, the pile is in the reverse order that you won them. Then when you pick them up, you play them in that reverse order. In programming that’s called “LIFO”: Last In, First Out.

But when you add the cards that you win directly to the bottom of your hand you are preserving the order that you won them, and you play them in that order. That’s called “FIFO”: First In, First Out.

Turns out that made all the difference. When I went back and created a separate winnings pile that converts to an active hand, when the active hand is empty, the percentage of games that went on indefinitely went from 10% to 0%.

## The Answer

With our code debugged, we ran 5,000 games and found the average number of turns per game: 238.

Then, just because we could, we graphed the data. And put it on the web:

[https://codeasart.com/war/](https://codeasart.com/war/)
` };
