(() => {
  const menu = document.querySelector('#interfaces .ui-menu');
  const tabs = [...menu.children];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function select(i) {
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-pressed', String(index === i));
      panels[index].hidden = index !== i;
    });
  }

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  function showGroup() {
    select(Math.max(0, panels.findIndex(panel => '#' + panel.id === location.hash)));
  }
  showGroup();
  menu.hidden = false;
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#ui-')) showGroup();
  });
})();
