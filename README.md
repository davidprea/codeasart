# Code as Art

The website at [codeasart.com](https://codeasart.com). It is plain HTML, CSS and JavaScript with no build step: open `public/index.html` in a browser to see it.

- `public/content.js`: nearly all the words, including courses, library cards and the About page.
- `public/essays/`: one file per essay. Each also needs a card in `content.js` and a line in `index.html`.
- `public/app.js`: page layouts. `public/styles.css`: colors and type.
- `public/images/`: pictures. `public/demo/`: the map on the Courses page.
- `public/war/`: the visualization that goes with the essay The Game of War.
- `public/workbench/`: Workbench, where learners write and run Python. `licenses.txt` there holds the licenses it must keep. It was called Sketchbook until 2026-12-29, and `public/_redirects` forwards the old address. Keep that forwarding: browsers carry the `#code=` part along, so links learners shared still open. Saved sketches belong to codeasart.com, not to one page, so moving the page doesn't lose them. If it moves again, forward both old addresses.
- `wrangler.jsonc`: tells Cloudflare to serve the `public` folder. Only that folder is on the website.

Cloudflare updates the site whenever the `main` branch changes.

The writing, drawings and portrait are © David, codeasart.com. The files in `public/demo/` and `public/war/js/` ending in `.min.js` are from [D3](https://d3js.org) (BSD license in `war`, ISC in `demo`), [TopoJSON](https://github.com/topojson) (ISC) and [lz-string](https://github.com/pieroxy/lz-string) (MIT). `public/licenses.txt` holds their full licenses, and the Credits page (`credits` in `content.js`) lists everything the site uses. When you add or remove a library, update both. The page in `public/workbench/` is adapted from [pyde](https://github.com/milesberry/pyde) by Miles Berry, under the MIT license.
