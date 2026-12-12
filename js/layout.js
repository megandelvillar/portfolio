////// LAYOUT: TABS + PHONE MENU + FOOTER + EMAIL WINDOW //////
// this file goes in every page so i don't have to copy the same html everywhere
// it adds the stuff on top (tabs), the footer and the little email window

// =========================
// TABS
// =========================

// the tabs on top, in this order
const tabs = [
  { name: 'Browse the stalls', href: 'garage.html' },
  { name: 'New Arrivals', href: 'new.html' },
  { name: 'Special Finds', href: 'special.html' },
  { name: 'About the Shopkeeper', href: 'about.html' },
  { name: 'Contact', href: 'contact.html' }
];

// which page am i on? (so its tab looks pressed)
// pop() gets the last part of the url, and if it's empty it's the entrance
const here = window.location.pathname.split('/').pop() || 'index.html';

// making the links for the tabs
let tabLinks = '';
tabs.forEach(function (t) {
  const current = (t.href === here) ? ' class="here"' : ''; // only the page i'm on gets class="here"
  tabLinks += `<a href="${t.href}"${current}>${t.name}</a>`;
});

// =========================
// HEADER + PHONE MENU
// =========================

// afterbegin = at the very top of the body, before everything else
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

// the phone menu opens with the ☰ and closes with the x
// (the ☰ only shows on small screens, the css hides it on computers)
const phoneMenu = document.getElementById('phoneMenu');
document.getElementById('menuBtn').addEventListener('click', function () {
  phoneMenu.hidden = false;
});
document.getElementById('menuClose').addEventListener('click', function () {
  phoneMenu.hidden = true;
});

// =========================
// FOOTER
// =========================

// beforeend = at the very bottom of the body
// the email link opens the little email window (it's right below)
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

// =========================
// EMAIL WINDOW
// =========================

// it opens immediately in the page, so nobody waits for gmail to load
// mailto alone does nothing if the computer has no mail app set up,
// so there's also a copy button and gmail as a backup
const myEmail = 'megandelvillar021@gmail.com';

// the window starts hidden, it only shows when you click an email link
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

// shows the email window
function openEmail() {
  copyBtn.textContent = 'copy email'; // reset it in case it said "copied!" from last time
  emailCard.hidden = false;
}

// hides it again
function closeEmail() {
  emailCard.hidden = true;
}

// every link with class="email-link" opens the window instead of going anywhere
// (the footer one and the ones in contact.html)
document.querySelectorAll('.email-link').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault(); // this stops the mailto from opening
    openEmail();
  });
});

// copy button
copyBtn.addEventListener('click', function () {
  // the clipboard needs https (github pages has it)
  navigator.clipboard.writeText(myEmail).then(function () {
    copyBtn.textContent = 'copied!';
  }).catch(function () {
    copyBtn.textContent = 'select it above :('; // if the browser doesn't let me copy
  });
});

// close with the x, esc, or clicking outside the card
document.getElementById('emailClose').addEventListener('click', closeEmail);
emailCard.addEventListener('click', function (e) {
  if (e.target === emailCard) closeEmail(); // only the dark part around it, not the box itself
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeEmail();
});
