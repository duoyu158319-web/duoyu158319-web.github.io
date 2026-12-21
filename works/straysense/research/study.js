(() => {
  const root = document.querySelector('#research');
  const tabs = root.querySelector('.ss-tabs');
  function show(selected) {
    for (const button of tabs.children) {
      button.setAttribute('aria-pressed', String(button === selected));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
    }
  }
  for (const button of tabs.children) button.addEventListener('click', () => show(button));
  show(tabs.firstElementChild);
  tabs.hidden = false;

  const scenes = [...root.querySelectorAll('.ss-scene')];
  const dialog = root.querySelector('.ss-view');
  let index = 0;
  function display(i) {
    index = (i + scenes.length) % scenes.length;
    const scene = scenes[index];
    const art = scene.querySelector('.ss-art').cloneNode(true);
    for (const image of art.querySelectorAll('img')) image.loading = 'eager';
    dialog.querySelector('.ss-large').replaceChildren(art);
    dialog.querySelector('h3').textContent = scene.querySelector('h3').textContent;
    dialog.querySelector('p').textContent = scene.querySelector('p').textContent;
    dialog.querySelector('[aria-live]').textContent = (index + 1) + ' / ' + scenes.length;
  }
  scenes.forEach((scene, i) => scene.querySelector('button').onclick = () => {
    display(i);
    dialog.showModal();
  });
  dialog.querySelector('[data-action="prev"]').onclick = () => display(index - 1);
  dialog.querySelector('[data-action="next"]').onclick = () => display(index + 1);
  dialog.querySelector('[data-action="close"]').onclick = () => dialog.close();
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') display(index + 1);
    if (e.key === 'ArrowLeft') display(index - 1);
  });
})();