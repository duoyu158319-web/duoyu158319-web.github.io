const employment = document.querySelector('#employment');
for (const group of employment.querySelectorAll('.emp-options')) {
  const buttons = group.querySelectorAll('button');
  for (const choice of buttons) {
    choice.addEventListener('click', () => {
      for (const button of buttons) {
        const selected = button === choice;
        button.setAttribute('aria-pressed', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      }
    });
  }
}
