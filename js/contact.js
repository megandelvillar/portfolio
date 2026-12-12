////// CONTACT: TEAR OFF TABS //////
// like the flyers on the street with little tabs to pull at the bottom
// when you pull one it falls off and the link opens.
// 2 seconds later a new one is there, so you can pull it again
// (the falling and coming back animations are in style.css, here i only add the classes)

// =========================
// PULLING A TAB
// =========================

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function (e) {
    // it's already falling, wait untill the new one is there
    if (tab.classList.contains('torn')) {
      e.preventDefault();
      return;
    }

    // links with target="_blank" (github) open by themselves right away,
    // the email ones open the email window (layout.js does that part),
    // and the garage one waits for the tab to fall before going
    const newWindow = tab.getAttribute('target') === '_blank';
    const isEmail = tab.classList.contains('email-link');
    if (!newWindow) e.preventDefault(); // stop the link so the tab has time to fall

    tab.classList.remove('back');
    tab.classList.add('torn'); // .torn = the falling animation

    if (newWindow || isEmail) {
      setTimeout(function () {
        tab.classList.remove('torn');
        tab.classList.add('back');   // the new tab slides in
      }, 2000);
    } else {
      // back to the garage: wait 0.8 seconds so you see it fall, then go
      setTimeout(function () {
        window.location.href = tab.getAttribute('href');
      }, 800);
    }
  });

  // when the "coming back" animation ends, take the class off
  // so it can play again next time
  tab.addEventListener('animationend', function () {
    tab.classList.remove('back');
  });
});

// =========================
// BACK BUTTON
// =========================

// if you come back with the back button, all the tabs are there again
// (pageshow runs even when the browser shows the page from its memory)
window.addEventListener('pageshow', function () {
  document.querySelectorAll('.tab.torn').forEach(function (tab) {
    tab.classList.remove('torn');
  });
});
