(() => {
  const tabs = [...document.querySelectorAll('#game-logic .sg-tabs button')];
  const dialog = document.querySelector('.sg-dialog');
  const stage = dialog.querySelector('.sg-stage');
  const control = action => dialog.querySelector('[data-act="' + action + '"]');
  let gallery, current;
  function select(tab) {
    tabs.forEach(item => {
      item.setAttribute('aria-pressed', String(tab === item));
      document.getElementById(item.getAttribute('aria-controls')).hidden = tab !== item;
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => select(tab)));
  select(tabs[0]);
  tabs[0].parentElement.hidden = false;

  function zoom(enabled) {
    stage.classList.toggle('sg-zoom', enabled);
    control('zoom').textContent = enabled ? 'Zoom out' : 'Zoom in';
    stage.scrollTo(0,0);
  }
  function show(index) {
    current = (index + gallery.length) % gallery.length;
    const original = gallery[current];
    const copy = original.querySelector('.sg-art').cloneNode(true);
    copy.querySelectorAll('img').forEach(img => img.loading = 'eager');
    stage.replaceChildren(copy);
    dialog.querySelector('h3').textContent = original.getAttribute('aria-label');
    zoom(false);
  }
  document.querySelectorAll('.sg [data-gallery]').forEach(group => {
    const views = [...group.querySelectorAll('.sg-view')];
    views.forEach((view,i) => view.addEventListener('click', () => {
      gallery = views;
      show(i);
      dialog.showModal();
    }));
  });
  control('close').onclick = () => dialog.close();
  control('zoom').onclick = () => zoom(!stage.classList.contains('sg-zoom'));
  control('prev').onclick = () => show(current-1);
  control('next').onclick = () => show(current+1);
  dialog.addEventListener('keydown', e => {
    if (stage.classList.contains('sg-zoom')) return;
    if (e.key === 'ArrowLeft') show(current-1);
    if (e.key === 'ArrowRight') show(current+1);
  });
})();
