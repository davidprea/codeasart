# Code as Art

The website at [codeasart.com](https://codeasart.com). It is plain HTML, CSS and JavaScript with no build step: open `public/index.html` in a browser to see it.

- `public/content.js`: nearly all the words, including courses, library cards and the About page.
- `public/essays/`: one file per essay. Each also needs a card in `content.js` and a line in `index.html`.
- `public/app.js`: page layouts. `public/styles.css`: colors and type.
- `public/images/`: pictures. `public/demo/`: the map on the Courses page.
- `public/war/`: the visualization that goes with the essay The Game of War.
- `wrangler.jsonc`: tells Cloudflare to serve the `public` folder. Only that folder is on the website.

Cloudflare updates the site whenever the `main` branch changes.

The writing, drawings and portrait are © David, codeasart.com. The files in `public/demo/` and `public/war/js/` ending in `.min.js` are from [D3](https://d3js.org) and [TopoJSON](https://github.com/topojson), under the ISC license.
