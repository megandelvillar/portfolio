// ~~ tabs on top + phone menu + footer ~~
// they're added here so i don't have to copy the same html into every page

const tabs = [
  { name: 'Browse the stalls', href: 'garage.html' },
  { name: 'New Arrivals', href: 'new.html' },
  { name: 'Special Finds', href: 'special.html' },
  { name: 'About the Shopkeeper', href: 'about.html' },
  { name: 'Contact', href: 'contact.html' }
];

// which page am i on? (so its tab looks pressed)
const here = window.location.pathname.split('/').pop() || 'index.html';

let tabLinks = '';
tabs.forEach(function (t) {
  const current = (t.href === here) ? ' class="here"' : '';
  tabLinks += `<a href="${t.href}"${current}>${t.name}</a>`;
});

document.body.insertAdjacentHTML('afterbegin', `
  <div class="aguayo"></div>
  <header class="site-header">
    <nav class="top-tabs">${tabLinks}</nav>
    <button class="menu-btn" id="menuBtn" title="menu">☰</button>
  </header>

  <div class="phone-menu" id="phoneMenu" hidden>
    <button class="menu-btn close" id="menuClose" title="close">x</button>
    <nav>${tabLinks}</nav>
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
