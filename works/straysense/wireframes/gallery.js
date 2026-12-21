(() => {
  const root = document.querySelector('#wireframes');
  const tabs = root.querySelector('.wf-tabs');
  const panels = [...root.querySelectorAll('.wf-panel')];
  const dialog = root.querySelector('dialog');
  const control = name => dialog.querySelector('[data-wf="' + name + '"]');
  const frame = dialog.querySelector('.wf-frame');
  const preview = frame.querySelector('img');
  // Each connection in StraySense 04 runs horizontally between two screens.
  // [source index, destination index, start x %, end x %, y %]
  const flows = [
    { rows: [[0,1,2],[0,3,4,5]], links: [ // Home
      [0,1,18,1,20.5], [0,2,56.5,1,24.3], [0,3,83,1,27.1], [0,5,96,1,31.3],
      [0,5,99,5,5.5], [3,4,95,1,38], [3,4,99,11,8.9]
    ] },
    { rows: [[0,1,2],[0,3,4]], links: [ // Cat guide
      [0,1,54,4,8.9], [1,2,100,0,20.4], [1,2,97.5,5,4.6],
      [0,3,85,9,22.6], [0,4,54,2.5,48.4], [0,4,99,2.5,5.9]
    ] },
    { rows: [[0,1,2,3],[0,2,4,5],[0,6,7]], links: [ // Map & play
      [0,1,83,3,76.1], [0,2,83,6,82.2], [0,4,83,5,87.7], [0,5,20,4,91.4],
      [0,6,20,5,77.9], [0,6,99,4,5.4], [0,7,37,2,95.9], [0,7,97,81,89.9],
      [1,2,62,3,11], [2,3,86,10,98], [2,3,90,9,2.3], [2,4,87,5,11]
    ] },
    { links: [ // Community — post, inbox and author
      [0,1,84.7,14.7,21.4], [0,2,97.3,6.5,6.35], [0,2,68.3,6.5,59.1]
    ] },
    { links: [ // Me
      [0,1,28.3,48.5,8.25], [0,2,99,14,5], [1,2,81.7,14,9.9]
    ] }
  ];

  function connect(board, figures, flow) {
    const narrow = matchMedia('(max-width: ' + figures.length * 102 + 'px)');
    function render() {
      // Keep every destination beside its source on small screens. Repeated
      // starting points open the original slide and never change the slide count.
      const layout = narrow.matches && flow.rows ? flow.rows : [figures.map((_, n) => n)];
      board.style.setProperty('--capacity', Math.max(...layout.map(ids => ids.length)));
      const seen = new Set();
      const pending = new Set(flow.links);
      board.querySelectorAll('.wf-line').forEach(line => line.remove());
      const rows = layout.map(ids => {
        const row = document.createElement('div');
        row.className = 'wf-row';
        row.style.setProperty('--columns', ids.length);
        for (const id of ids) {
          const item = seen.has(id) ? figures[id].cloneNode(true) : figures[id];
          if (seen.has(id)) {
            item.classList.add('wf-repeat');
            item.querySelectorAll('.wf-line').forEach(line => line.remove());
          }
          seen.add(id);
          row.append(item);
        }
        for (const link of pending) {
          const [a,b,x1,x2,y] = link;
          if (!ids.includes(a) || !ids.includes(b)) continue;
          pending.delete(link);
          const start = ids.indexOf(a);
          const end = ids.indexOf(b);
          const line = document.createElement('span');
          line.className = 'wf-line';
          line.setAttribute('aria-hidden','true');
          if (flow.rows && end - start > 1) line.classList.add('wf-long');
          line.dataset.to = b;
          line.style.left = x1 + '%';
          line.style.top = y + '%';
          line.style.width = 'calc(' + (100 * (end - start) + x2 - x1) + '% + ' + (end - start) + ' * var(--space))';
          row.children[start].querySelector('a').append(line);
        }
        return row;
      });
      board.replaceChildren(...rows);
    }
    board.classList.add('wf-connected');
    if (flow.rows) board.closest('.wf-panel').classList.add('wf-wide');
    render();
    if (flow.rows) narrow.addEventListener('change', render);
  }

  let section, slides, current;
  function select(index) {
    section = panels[index];
    slides = [...section.querySelectorAll('figure:not(.wf-repeat)')];
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      tabs.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  function zoom(on) {
    frame.classList.toggle('wf-zoom', on);
    control('zoom').textContent = on ? 'Zoom out' : 'Zoom in';
    frame.scrollTo(0, 0);
  }
  function show(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    dialog.querySelector('.wf-head span').textContent =
      section.getAttribute('aria-label') + '   /   ' + (current + 1) + ' of ' + slides.length;
    dialog.querySelector('h3').textContent = slide.querySelector('figcaption').textContent;
    dialog.querySelector('p').textContent = slide.querySelector('p').textContent;
    preview.src = slide.querySelector('img').src;
    preview.alt = slide.querySelector('img').alt;
    zoom(false);
  }
  panels.forEach((panel, index) => {
    tabs.children[index].addEventListener('click', () => select(index));
    const board = panel.querySelector('.wf-figures');
    const figures = [...board.querySelectorAll('figure')];
    figures.forEach((figure, i) => {
      figure.dataset.slide = i;
      const destinations = [...new Set(flows[index].links.filter(([from]) => from === i).map(([,to]) =>
        figures[to].querySelector('figcaption').textContent))];
      if (destinations.length) figure.querySelector('a').setAttribute('aria-description', 'Connects to ' + destinations.join(', '));
    });
    connect(board, figures, flows[index]);
    function highlight(e) {
      const figure = e.target.closest('figure');
      if (!figure) return;
      figure.closest('.wf-row').querySelectorAll('.wf-line').forEach(line => {
        line.classList.toggle('wf-active', line.dataset.to === figure.dataset.slide || figure.contains(line));
      });
    }
    board.addEventListener('pointerover', highlight);
    board.addEventListener('focusin', highlight);
    board.addEventListener('click', e => {
      const anchor = e.target.closest('a');
      if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(Number(anchor.closest('figure').dataset.slide));
      dialog.showModal();
    });
  });
  const initial = new URLSearchParams(location.search).get('flow');
  select(Math.max(0, panels.findIndex(panel => panel.getAttribute('aria-label').toLowerCase() === initial)));
  tabs.hidden = false;
  control('close').onclick = () => dialog.close();
  control('previous').onclick = () => show(current - 1);
  control('next').onclick = () => show(current + 1);
  control('zoom').onclick = () => zoom(!frame.classList.contains('wf-zoom'));
  dialog.addEventListener('keydown', e => {
    if (frame.classList.contains('wf-zoom')) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();