# Code as Art

The website at [codeasart.com](https://codeasart.com). It is plain HTML, CSS and JavaScript: open `public/index.html` in a browser to see it. Before each update, `build.mjs` gives every page its own address (see below).

- `public/content.js`: nearly all the words, including courses, library cards and the About page.
- `public/essays/`: one file per essay. Each also needs a card in `content.js` and a line in `index.html`.
- `public/app.js`: page layouts. `public/styles.css`: colors and type.
- `public/images/`: pictures. `public/demo/`: the map on the Courses page.
- `public/war/`: the visualization that goes with the essay The Game of War.
- `public/workbench/`: Workbench, where learners write and run Python. `licenses.txt` there holds the licenses it must keep. It was called Sketchbook until 2026-12-29, and `public/_redirects` forwards the old address. Keep that forwarding: browsers carry the `#code=` part along, so links learners shared still open. Saved sketches belong to codeasart.com, not to one page, so moving the page doesn't lose them. If it moves again, forward both old addresses.
- `wrangler.jsonc`: tells Cloudflare to run `build.mjs` and serve the `dist` folder it makes. `dist` is not in the repository.

## Addresses

`node build.mjs` copies `public` to `dist` and writes each page to its own address, such as `/library/four-tools/`, along with `sitemap.xml` and `robots.txt`. The words are in the page itself, so search engines can read them without running any code.

- In the words and templates, keep writing links as `#courses`, `#course-primes` or `#read-tools`. The build turns them into addresses, and they still work as they are in `public/index.html`.
- A course or library piece gets the address in its `slug` in `content.js`, or its `id` if it has no `slug`. Once a page is live, don't change its address: links to it would break.
- To add a page, add it to `pages` and `links` in `app.js`. Give it a `title`, and an `about` sentence for search results to show. The build finds it.
- Old links such as `codeasart.com/#read-puzzles` forward to the new address. Keep that.
- If the build fails, Cloudflare leaves the previous version of the website up. Run `node build.mjs` before pushing to check.

Cloudflare updates the site whenever the `main` branch changes.

The writing, drawings and portrait are © David, codeasart.com. The files in `public/demo/` and `public/war/js/` ending in `.min.js` are from [D3](https://d3js.org) (BSD license in `war`, ISC in `demo`), [TopoJSON](https://github.com/topojson) (ISC) and [lz-string](https://github.com/pieroxy/lz-string) (MIT). `public/licenses.txt` holds their full licenses, and the Credits page (`credits` in `content.js`) lists everything the site uses. When you add or remove a library, update both. The page in `public/workbench/` is adapted from [pyde](https://github.com/milesberry/pyde) by Miles Berry, under the MIT license.
