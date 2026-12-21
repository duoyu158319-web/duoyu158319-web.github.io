(() => {
  const root = document.querySelector('#wireframes');
  const tabs = root.querySelector('.wf-tabs');
  const panels = [...root.querySelectorAll('.wf-panel')];
  const dialog = root.querySelector('dialog');
  const control = name => dialog.querySelector('[data-wf="' + name + '"]');
  const frame = dialog.querySelector('.wf-frame');
  const preview = frame.querySelector('img');
  let section, slides, current;
  function select(index) {
    section = panels[index];
    slides = [...section.querySelectorAll('figure')];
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
    panel.querySelectorAll('figure a').forEach((a, i) => {
      a.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show(i);
        dialog.showModal();
      });
    });
  });
  select(0);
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