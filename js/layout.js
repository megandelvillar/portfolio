// ~~ header + phone menu ~~
// they're added here so i don't have to copy the same html into every page

const pages = [
  { name: 'The garage', href: 'garage.html', color: 'rosa' },
  { name: 'Creative code', href: 'coding.html', color: 'lima' },
  { name: 'Websites', href: 'website.html', color: 'amarillo' },
  { name: 'Videos', href: 'videos.html', color: 'neon-naranja' }
];

// which page am i on? (so its link can be underlined)
const here = window.location.pathname.split('/').pop() || 'index.html';

let navLinks = '';
let menuLinks = '';
pages.forEach(function (p) {
  const current = (p.href === here) ? ' class="here"' : '';
  navLinks += `<a href="${p.href}"${current}>${p.name}</a>`;
  menuLinks += `<a href="${p.href}" class="${p.color}">${p.name}</a>`;
});

document.body.insertAdjacentHTML('afterbegin', `
  <div class="aguayo"></div>
  <header class="site-header">
    <a class="logo" href="index.html"><span class="rosa">Megan</span> <span class="amarillo">del Villar</span></a>
    <nav class="site-nav">${navLinks}</nav>
    <a class="contact-tag" href="contact.html">contact</a>
    <button class="menu-btn" id="menuBtn" title="menu">☰</button>
  </header>

  <div class="phone-menu" id="phoneMenu" hidden>
    <button class="menu-btn close" id="menuClose" title="close">x</button>
    <nav>${menuLinks}<a href="contact.html" class="contact-tag">contact</a></nav>
  </div>
`);

// the phone menu opens and closes
const phoneMenu = document.getElementById('phoneMenu');
document.getElementById('menuBtn').addEventListener('click', function () {
  phoneMenu.hidden = false;
});
document.getElementById('menuClose').addEventListener('click', function () {
  phoneMenu.hidden = true;
});
