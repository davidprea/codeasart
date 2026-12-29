/* Edit the text between the last pair of backticks. A blank line starts a new paragraph; *word* is italic; ## is a heading; {{example}}, {{one}} and {{sketch}} are the pictures and the link just below. */
ESSAYS.voronoi = { parts: {
  example: () => `<figure><svg class="voronoi" viewBox="0 0 680 420" role="img" aria-label="Fourteen points scattered at random. Straight lines divide the picture into fourteen regions, with one point in each."><g stroke="#2f4246" stroke-width="2.5" stroke-linejoin="round"><path d="M506.5 209.9L516.1 265.9L376.1 420.0L335.4 420.0L309.9 335.0L480.0 198.8Z" fill="#fff3c4"/><path d="M680.0 411.5L680.0 420.0L498.6 420.0L528.3 281.3Z" fill="#fff3c4"/><path d="M498.6 420.0L376.1 420.0L516.1 265.9L528.3 281.3Z" fill="#fbdcd3"/><path d="M175.4 135.9L197.0 209.7L119.9 282.5L0.0 268.8L0.0 155.0Z" fill="#fff3c4"/><path d="M680.0 155.9L680.0 411.5L528.3 281.3L516.1 265.9L506.5 209.9L556.7 178.9L575.0 170.0Z" fill="#d3e6ea"/><path d="M550.3 0.0L680.0 0.0L680.0 155.9L575.0 170.0Z" fill="#fbdcd3"/><path d="M180.6 0.0L322.9 0.0L397.1 156.0L224.5 223.0L197.0 209.7L175.4 135.9Z" fill="#fbdcd3"/><path d="M480.0 198.8L309.9 335.0L224.5 223.0L397.1 156.0L448.9 170.5Z" fill="#f1ece0"/><path d="M0.0 0.0L180.6 0.0L175.4 135.9L0.0 155.0Z" fill="#f1ece0"/><path d="M309.9 335.0L335.4 420.0L106.8 420.0L119.9 282.5L197.0 209.7L224.5 223.0Z" fill="#dff3ec"/><path d="M471.2 0.0L486.8 0.0L556.7 178.9L506.5 209.9L480.0 198.8L448.9 170.5Z" fill="#dff3ec"/><path d="M486.8 0.0L550.3 0.0L575.0 170.0L556.7 178.9Z" fill="#fff3c4"/><path d="M322.9 0.0L471.2 0.0L448.9 170.5L397.1 156.0Z" fill="#d3e6ea"/><path d="M106.8 420.0L0.0 420.0L0.0 268.8L119.9 282.5Z" fill="#d3e6ea"/></g><g fill="#10272b"><circle cx="417.7" cy="299.9" r="6"/><circle cx="526.6" cy="374.6" r="6"/><circle cx="491.6" cy="367.1" r="6"/><circle cx="42.3" cy="197.2" r="6"/><circle cx="620.2" cy="265.4" r="6"/><circle cx="593.4" cy="66.1" r="6"/><circle cx="320.5" cy="115.7" r="6"/><circle cx="367.7" cy="237.5" r="6"/><circle cx="32.3" cy="104.6" r="6"/><circle cx="200.6" cy="364.9" r="6"/><circle cx="507.9" cy="83.4" r="6"/><circle cx="527.8" cy="75.6" r="6"/><circle cx="414.2" cy="71.1" r="6"/><circle cx="25.1" cy="348.2" r="6"/></g></svg><figcaption>Fourteen random points, and the region that belongs to each one.</figcaption></figure>`,
  one: () => `<figure><svg class="voronoi" viewBox="0 0 680 420" role="img" aria-label="Eleven points. One of them is red, and a boundary made of straight lines is drawn around it. The other ten have no boundaries."><g fill="#fbdcd3" stroke="#b03318" stroke-width="4" stroke-linejoin="round"><path d="M520.7 104.2L530.0 196.4L372.8 296.8L260.0 319.3L325.5 120.1Z"/></g><g fill="#10272b"><circle cx="641.7" cy="161.1" r="6"/><circle cx="216.7" cy="119.4" r="6"/><circle cx="453.6" cy="385.3" r="6"/><circle cx="623.8" cy="291.3" r="6"/><circle cx="526.4" cy="375.5" r="6"/><circle cx="413.5" cy="184.1" r="10" fill="#b03318"/><circle cx="55.8" cy="234.8" r="6"/><circle cx="103.9" cy="58.6" r="6"/><circle cx="402.0" cy="42.7" r="6"/><circle cx="492.2" cy="307.3" r="6"/><circle cx="103.3" cy="143.6" r="6"/></g></svg><figcaption>Anywhere inside the boundary, the red point is the closest one.</figcaption></figure>`,
  sketch: () => '<p>Want to test an idea? <a href="/sketchbook/" target="sketchbook">Try it in Sketchbook</a>.</p>',
  run() {},
}, text: `
Scatter some points on a piece of paper, anywhere you like. Now pick any other spot on the paper and ask: which of my points is closest?

Every spot has an answer. (Some spots are tied. We’ll get to those.) Put together all the spots that are closest to the same point, and you get a region. Every point has one.

{{example}}

That’s a *Voronoi tessellation*. A tessellation is a set of shapes that cover a surface with no gaps and no overlaps, like tiles on a floor. The Voronoi part is for Georgy Voronoy, a mathematician who studied these more than a hundred years ago.

If the points were pizza shops, and everybody went to the closest one, each region would be all the people who eat at the same shop.

And the ties? Those are the lines. If you’re standing on a line, you’re exactly as far from one point as from another.

Nobody drew those shapes on purpose. All anybody chose was where to put the points. The rule did the rest.

## Now look at just one

Here are some new points. Only the red one has its boundary drawn.

{{one}}

Assume you know where all the points are (i.e. you know the *x* and *y* coordinates for each). How could you find that boundary?

{{sketch}}
` };
