const header = document.querySelector('header');
function updateHeader() {
  header.classList.toggle('at-top', window.scrollY <= 0);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('pageshow', updateHeader);

const hero = document.querySelector('.hero');
const photos = hero.querySelectorAll('picture');
const stories = hero.querySelectorAll('.stories p');
const controls = hero.querySelector('.photos');
const [previous, next] = controls.querySelectorAll('button');
let current = 0;

function moveSlide(step) {
  current = (current + step + stories.length) % stories.length;
  stories.forEach((story, i) => {
    const hidden = String(i !== current);
    story.setAttribute('aria-hidden', hidden);
    photos[i].setAttribute('aria-hidden', hidden);
  });
}

previous.addEventListener('click', () => moveSlide(-1));
next.addEventListener('click', () => moveSlide(1));
controls.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveSlide(event.key === 'ArrowRight' ? 1 : -1);
});
controls.hidden = false;

document.querySelectorAll('.diptych button').forEach(button => {
  const flip = active => button.setAttribute('aria-pressed', String(active));
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') flip(true);
  });
  button.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') flip(false);
  });
  button.addEventListener('click', () => flip(button.getAttribute('aria-pressed') !== 'true'));
});
