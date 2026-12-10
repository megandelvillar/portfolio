// ~~ header + phone menu ~~
// they're added here so i don't have to copy the same html into every page

const pages = [
  { name: 'The garage', href: 'garage.html', color: 'rosa' },
  { name: 'Creative code', href: 'coding.html', color: 'lima' },
  { name: 'Websites', href: 'websites.html', color: 'amarillo' },
  { name: 'Videos', href: 'videos.html', color: 'neon-naranja' },
  { name: 'Photos', href: 'photo.html', color: 'rosa' }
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
    <button class="mode-btn" id="modeBtn" title="day / night">☾ noche</button>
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

// ~~ day / night ~~
// night mode is just a class on the body, the css changes the colors
const modeBtn = document.getElementById('modeBtn');

function setMode(night) {
  document.body.classList.toggle('night', night);
  modeBtn.textContent = night ? '☀ día' : '☾ noche';
  // remember it for the next page (localStorage can fail in some browsers so i try)
  try { localStorage.setItem('mode', night ? 'night' : 'day'); } catch (e) {}
}

let savedMode = 'day';
try { savedMode = localStorage.getItem('mode') || 'day'; } catch (e) {}
setMode(savedMode === 'night');

modeBtn.addEventListener('click', function () {
  setMode(!document.body.classList.contains('night'));
});

// ~~ footer: the illimani at night with the city lights ~~
document.body.insertAdjacentHTML('beforeend', `
  <footer class="site-footer">
    <div class="aguayo"></div>
    <svg class="skyline" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <!-- the mountain and its snow -->
      <polygon class="mountain" points="300,240 560,90 610,110 660,60 720,95 760,70 980,240" />
      <polygon class="snow" points="545,99 560,90 610,110 660,60 720,95 760,70 790,92 755,88 720,112 660,82 612,128" />
      <!-- the hills full of houses -->
      <path class="hills" d="M0 175 Q300 130 600 168 T1200 160 L1200 240 L0 240 Z" />
      <g id="cityLights"></g>
    </svg>
    <div class="footer-bottom">
      <p class="letrero-line"><span class="rosa">Gracias</span> <span class="lima">por</span> <span class="amarillo">pasar</span></p>
      <p class="footer-note">Made between Bolivia and Abu Dhabi. Everything here is for looking, nothing is for sale.</p>
      <nav class="footer-links">
        <a href="https://github.com/megandelvillar" target="_blank">GitHub</a>
        <a href="mailto:megandelvillar021@gmail.com">Email</a>
        <a href="contact.html">Contact</a>
      </nav>
    </div>
  </footer>
`);

// little houses with some windows on, a different city every time you load
const city = document.getElementById('cityLights');
let houses = '';
for (let x = 0; x < 1200; x += 9) {
  const h = 6 + Math.random() * 14;                 // how tall the house is
  const y = 200 - Math.sin(x / 190) * 18 + Math.random() * 30;
  houses += `<rect class="house" x="${x}" y="${y}" width="8" height="${h}" />`;
  if (Math.random() < 0.45) {
    houses += `<rect class="window" x="${x + 3}" y="${y + 3}" width="2" height="2" />`;
  }
}
city.innerHTML = houses;
