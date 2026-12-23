const flow = document.querySelector('#research-framework .nv-steps');
if (flow) {
  const stages = Array.from(flow.children);
  const controls = stages.map((stage, index) => {
    const title = stage.querySelector('h4');
    const panel = stage.querySelector('dl');
    const button = document.createElement('button');
    const label = document.createElement('span');
    label.textContent = title.textContent;
    button.type = 'button';
    button.id = 'nev-stage-' + (index + 1);
    panel.id = button.id + '-details';
    panel.setAttribute('aria-labelledby', button.id);
    button.setAttribute('aria-controls', panel.id);
    button.append(label);
    title.replaceChildren(button);
    return { button, panel };
  });

  function show(selected) {
    for (const {button, panel} of controls) {
      const active = button === selected;
      panel.hidden = !active;
      button.setAttribute('aria-expanded', String(active));
      button.setAttribute('aria-disabled', String(active && !compact.matches));
    }
  }

  const compact = matchMedia('(max-width: 860px)');
  compact.addEventListener('change', () => {
    show((controls.find(({panel}) => !panel.hidden) || controls[0]).button);
  });
  flow.dataset.ready = '';
  show(controls[0].button);
  for (const {button} of controls) {
    button.addEventListener('click', () => {
      const collapse = compact.matches && button.getAttribute('aria-expanded') === 'true';
      show(collapse ? null : button);
      if (compact.matches && !collapse && button.getBoundingClientRect().top < 82) {
        button.scrollIntoView({block: 'start'});
      }
    });
  }
}
