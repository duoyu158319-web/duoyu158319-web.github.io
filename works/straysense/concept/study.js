(() => {
 const section = document.querySelector('#design-concept');
 const tabs = [...section.querySelectorAll('.sc-choices button')];
 const refs = [...section.querySelectorAll('.sc-ref')];
 const dialog = section.querySelector('dialog');
 const viewer = dialog.querySelector('.sc-viewport');
 const zoom = dialog.querySelector('[data-do=zoom]');
 let gallery, index;
 function select(active) {
   for (const tab of tabs) {
     tab.setAttribute('aria-pressed', String(tab === active));
     document.getElementById(tab.getAttribute('aria-controls')).hidden = tab !== active;
   }
 }
 function magnify(on) {
   viewer.classList.toggle('zoom',on);
   viewer.scrollTo(0,0);
   zoom.textContent = on ? 'Zoom out' : 'Zoom in';
 }
 function show(which) {
   index = (which + gallery.length) % gallery.length;
   const source = gallery[index];
   const copy = source.querySelector('.sc-art').cloneNode(true);
   copy.querySelector('img').loading = 'eager';
   viewer.firstElementChild.replaceChildren(copy);
   dialog.querySelector('h3').textContent = gallery === tabs ? 'Luojia · '+source.querySelector('.sc-tab').textContent : source.getAttribute('aria-label').slice(8);
   magnify(false);
 }
 function open(list, i) {
   gallery = list;
   show(i);
   dialog.showModal();
 }
 tabs.forEach((tab,i) => tab.onclick = () => {
   if (tab.getAttribute('aria-pressed') === 'true') open(tabs,i);
   else select(tab);
 });
 section.querySelectorAll('.sc-open').forEach((button,i) => button.onclick = () => open(tabs,i));
 refs.forEach((ref,i) => ref.onclick = () => open(refs,i));
 dialog.querySelector('[data-do=close]').onclick = () => dialog.close();
 dialog.querySelector('[data-do=prev]').onclick = () => show(index-1);
 dialog.querySelector('[data-do=next]').onclick = () => show(index+1);
 zoom.onclick = () => magnify(!viewer.classList.contains('zoom'));
 dialog.addEventListener('keydown',e => {
   if (viewer.classList.contains('zoom')) return;
   if (e.key === 'ArrowRight') show(index+1);
   if (e.key === 'ArrowLeft') show(index-1);
 });
})();