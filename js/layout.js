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
    <!-- little sign in the corner that takes you back to the entrance -->
    <a class="home-sign sign-title" href="index.html" title="back to the entrance"><span>Del Vill-Arts</span></a>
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

// ~~ footer ~~
// the email link opens the little email window (below)
document.body.insertAdjacentHTML('beforeend', `
  <footer class="site-footer">
    <div class="aguayo"></div>
    <p class="sign-line"><span class="pink">Thanks</span> <span class="lime">for</span> <span class="yellow">passing by</span></p>
    <nav class="footer-links">
      <a href="https://github.com/megandelvillar" target="_blank">GitHub</a>
      <a href="mailto:megandelvillar021@gmail.com" class="email-link">Email</a>
      <a href="contact.html">Contact</a>
    </nav>
  </footer>
`);

// ~~ email window ~~
// opens immediately in the page, so nobody waits for gmail to load.
// mailto alone does nothing if the computer has no mail app set up,
// so there's also a copy button and gmail as a backup
const myEmail = 'megandelvillar021@gmail.com';

document.body.insertAdjacentHTML('beforeend', `
  <div class="email-card" id="emailCard" hidden>
    <div class="email-box">
      <button class="email-close" id="emailClose" title="close">x</button>
      <p class="sign-line email-title"><span class="pink">Write</span> <span class="yellow">me!</span></p>
      <p class="email-address">${myEmail}</p>
      <div class="email-btns">
        <a href="mailto:${myEmail}">open my mail app</a>
        <button id="copyEmail">copy email</button>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${myEmail}" target="_blank">gmail</a>
      </div>
    </div>
  </div>
`);

const emailCard = document.getElementById('emailCard');
const copyBtn = document.getElementById('copyEmail');

function openEmail() {
  copyBtn.textContent = 'copy email';
  emailCard.hidden = false;
}

function closeEmail() {
  emailCard.hidden = true;
}

// every link with class="email-link" opens the window instead of going anywhere
document.querySelectorAll('.email-link').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    openEmail();
  });
});

copyBtn.addEventListener('click', function () {
  // the clipboard needs https (github pages has it)
  navigator.clipboard.writeText(myEmail).then(function () {
    copyBtn.textContent = 'copied!';
  }).catch(function () {
    copyBtn.textContent = 'select it above :(';
  });
});

// close with the x, esc, or clicking outside the card
document.getElementById('emailClose').addEventListener('click', closeEmail);
emailCard.addEventListener('click', function (e) {
  if (e.target === emailCard) closeEmail();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeEmail();
});
