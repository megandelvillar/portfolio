// tear off tabs!
// when you click one it falls off and then the link opens

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function (e) {
    e.preventDefault();
    tab.classList.add('torn');

    const link = tab.getAttribute('href');
    const newTab = tab.getAttribute('target') === '_blank';

    setTimeout(function () {
      if (newTab) {
        window.open(link, '_blank');
      } else {
        window.location.href = link;
      }
    }, 600);
  });
});

// TODO: tabs dont come back until you refresh (kinda like real life tho)
