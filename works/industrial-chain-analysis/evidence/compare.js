// Keep the regional comparison, Ningbo maps and platform views independent.
for (const compare of document.querySelectorAll('.nv-compare')) {
  const switcher = compare.querySelector('.nv-switch');
  const pairs = [...compare.querySelectorAll(':scope > .nv-pair')];
  const buttons = pairs.map(pair => {
    const heading = pair.querySelector('h4');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = heading.textContent;
    button.setAttribute('aria-controls', pair.id);
    pair.setAttribute('aria-label', heading.textContent);
    heading.hidden = true;
    button.addEventListener('click', () => selectPair(pair));
    switcher.append(button);
    return button;
  });

  function selectPair(selected) {
    pairs.forEach((pair, index) => {
      pair.hidden = pair !== selected;
      buttons[index].setAttribute('aria-pressed', String(pair === selected));
    });
  }

  selectPair(pairs[0]);
  switcher.hidden = false;
}
