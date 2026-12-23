// Reuse embedded screenshots in PhotoSwipe without a second network request.
for (const image of document.querySelectorAll('.emp .study-figures a > img[src^="data:image/"]')) {
  image.parentElement.dataset.pswpSrc = image.src;
}

for (const group of document.querySelectorAll('.emp .emp-options')) {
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
