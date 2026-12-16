const photos = [
  ['bosco', 'Fogliame rosso tra i tronchi di un bosco in autunno'],
  ['lago', 'Montagne riflesse nelle acque di un lago alpino'],
  ['dolomiti', 'Cime delle Dolomiti sopra un pendio innevato']
];
const controls = document.querySelector('.photos');
const image = document.querySelector('.hero img');
const small = document.querySelector('.hero source');
let current = 0;

controls.hidden = false;
controls.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => {
    current = (current + (index ? 1 : -1) + photos.length) % photos.length;
    const [file, description] = photos[current];
    small.srcset = current ? '' : 'images/home/bosco-small.webp';
    image.src = 'images/home/' + file + '.webp';
    image.alt = description;
    controls.querySelector('span').textContent = '0' + (current + 1) + ' / 03';
  });
});
