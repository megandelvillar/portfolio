// tear off tabs!
// when you pull one it falls off and the link opens.
// 2 seconds later a new one is there, so you can pull it again

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function (e) {
    // it's already falling, wait for the new one
    if (tab.classList.contains('torn')) {
      e.preventDefault();
      return;
    }

    // links with target="_blank" (github) open by themselves right away,
    // the email ones open the email window (layout.js does that part),
    // and the garage one waits for the tab to fall before going
    const newWindow = tab.getAttribute('target') === '_blank';
    const isEmail = tab.classList.contains('email-link');
    if (!newWindow) e.preventDefault();

    tab.classList.remove('back');
    tab.classList.add('torn');

    if (newWindow || isEmail) {
      setTimeout(function () {
        tab.classList.remove('torn');
        tab.classList.add('back');   // the new tab slides in
      }, 2000);
    } else {
      setTimeout(function () {
        window.location.href = tab.getAttribute('href');
      }, 800);
    }
  });

  tab.addEventListener('animationend', function () {
    tab.classList.remove('back');
  });
});

// if you come back with the back button, all the tabs are there again
window.addEventListener('pageshow', function () {
  document.querySelectorAll('.tab.torn').forEach(function (tab) {
    tab.classList.remove('torn');
  });
});
