/* The interactive map on the Courses page, adapted from David's 2020 spinning globe. Drawn with d3-geo. */
const mapDemo = {
  views: {
    geoOrthographic: ['Globe', 'Earth from far away. You only ever see half of it.'],
    geoMercator: ['Mercator', 'Good for finding your way, but it stretches everything far from the equator. Greenland looks about as big as Africa. Africa is really 14 times larger.'],
    geoEqualEarth: ['Equal Earth', 'Every country gets its true share of the area. Find Greenland now.'],
  },

  html() {
    return `<div class="toy deep map"><canvas id="map" tabindex="0" role="img" aria-label="A map of the world. Drag, or use the arrow keys, to turn it."></canvas>
      <p id="mapname" role="status"></p>
      <pre>projection = d3.<b id="mapcode"></b>()
path = d3.geoPath(projection)
for (c of countries) draw(path(c))</pre>
      <div class="row" role="group" aria-label="Map projection">${Object.entries(this.views).map(([k, v]) => `<button class="btn line" type="button" data-view="${k}">${v[0]}</button>`).join('')}</div>
      <p id="mapnote" role="status"></p></div>`;
  },

  /* $ and $$ are app.js's page lookups. Returns the size watcher, so app.js can stop it when the page changes. */
  run($, $$) {
    const canvas = $('#map'), g = canvas.getContext('2d'), colors = ['#8fe3cb', '#ffd84d', '#f26444', '#ffd0c2', '#35a898', '#c9ccc8'];
    const shapes = WORLD.objects.countries, countries = topojson.feature(WORLD, shapes).features, neighbors = topojson.neighbors(shapes.geometries);
    // Each country takes the first color that none of its neighbors has.
    const fill = [];
    countries.forEach((c, i) => { const taken = neighbors[i].map(n => fill[n]); fill[i] = colors.find(k => !taken.includes(k)); });

    let view = 'geoOrthographic', globe = [95, -25], flat = [0, 0], picked = null, last = null, projection, w, h;
    const draw = () => {
      const path = d3.geoPath(projection.rotate(view === 'geoOrthographic' ? globe : flat), g), dot = devicePixelRatio || 1;
      const shape = (what, color) => { g.beginPath(); path(what); g.fillStyle = color; g.fill(); };
      g.setTransform(dot, 0, 0, dot, 0, 0); g.clearRect(0, 0, w, h);
      shape({ type: 'Sphere' }, '#0b4a50');
      g.beginPath(); path(d3.geoGraticule10()); g.strokeStyle = '#8fe3cb40'; g.lineWidth = 1; g.stroke();
      g.strokeStyle = '#03262b'; g.lineWidth = .75;
      countries.forEach((c, i) => { shape(c, c === picked ? '#fff' : fill[i]); g.stroke(); });
      $('#mapname').textContent = picked ? picked.properties.name : 'Drag it, or point at a country.';
    };
    const size = () => {
      const dot = devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dot; canvas.height = h * dot;
      projection = d3[view]().fitExtent([[10, 10], [w - 10, h - 10]], { type: 'Sphere' }); draw();
    };
    const show = k => {
      view = k; $('#mapcode').textContent = k; $('#mapnote').textContent = mapDemo.views[k][1];
      $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === k)); size();
    };
    // Flat maps only turn sideways.
    const spin = (x, y) => { if (view === 'geoOrthographic') globe = [globe[0] + x, Math.max(-90, Math.min(90, globe[1] + y))]; else flat = [flat[0] + x, 0]; draw(); };
    const pick = e => {
      const box = canvas.getBoundingClientRect(), xy = [e.clientX - box.left, e.clientY - box.top], spot = projection.invert(xy), back = spot && projection(spot);
      // A point outside the map doesn't convert back to where it started.
      const c = back && Math.hypot(back[0] - xy[0], back[1] - xy[1]) < 1 ? countries.find(c => d3.geoContains(c, spot)) || null : null;
      if (c !== picked) { picked = c; draw(); }
    };

    canvas.onpointerdown = e => { last = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); pick(e); };
    canvas.onpointermove = e => {
      if (!last) return pick(e);
      const speed = view === 'geoOrthographic' ? 57.3 / projection.scale() : 360 / w;
      spin((e.clientX - last[0]) * speed, (last[1] - e.clientY) * speed); last = [e.clientX, e.clientY];
    };
    canvas.onpointerup = canvas.onpointercancel = () => { last = null; };
    canvas.onpointerleave = e => { if (e.pointerType === 'mouse' && picked) { picked = null; draw(); } };
    canvas.onkeydown = e => { const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (d) { e.preventDefault(); spin(...d); } };
    $$('[data-view]').forEach(b => b.onclick = () => show(b.dataset.view));
    show(view);
    const watch = new ResizeObserver(size); watch.observe(canvas);
    return watch;
  },
};
