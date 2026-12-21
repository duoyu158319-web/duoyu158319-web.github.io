(() => {
  const menu = document.querySelector('#scenarios .sp-tabs');
  const buttons = [...menu.children];
  function select(active) {
    for (const button of buttons) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(button === active));
      panel.hidden = button !== active;
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  select(buttons[0]);
  menu.hidden = false;
})();
