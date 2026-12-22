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

function updateTable(select) {
  const filter = select.dataset.filter;
  if (filter) {
    for (const row of select.closest('.emp-tools').nextElementSibling.tBodies[0].rows) {
      row.hidden = Boolean(select.value && row.dataset[filter] !== select.value);
    }
  } else {
    select.closest('tr').lastElementChild.textContent = select.value === 'Yes' ? 'Approved' : 'Declined';
  }
}

for (const select of employment.querySelectorAll('select')) {
  updateTable(select);
  select.addEventListener('change', () => updateTable(select));
}
