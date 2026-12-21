const tabs = document.querySelector('.cc-choices');
const choices = [...tabs.querySelectorAll('button')];
const panels = choices.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectService(index) {
  choices.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  });
}

tabs.setAttribute('role', 'tablist');
choices.forEach((tab, i) => {
  tab.setAttribute('role', 'tab');
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', tab.id);
  panels[i].tabIndex = 0;
  tab.addEventListener('click', () => selectService(i));
  tab.addEventListener('keydown', event => {
    const step = matchMedia('(max-width: 650px)').matches ? 2 : 1;
    const next = {
      Home: 0, End: choices.length - 1, ArrowLeft: i - 1, ArrowRight: i + 1,
      ArrowUp: i - step, ArrowDown: i + step
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + choices.length) % choices.length;
    selectService(index);
    choices[index].focus();
  });
});
selectService(0);
