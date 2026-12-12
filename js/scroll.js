// ~~ scroll stuff ~~
// 1. things fade in when they show up on the screen
// 2. things with data-speed move slower than the page (parallax)
// 3. on the entrance, the title fades a little while the page slides over it

// if someone has "reduce motion" on in their computer, nothing moves
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. fade in
if (!calm && 'IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('seen');
      watcher.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  const things = document.querySelectorAll('.stall, .find, .tape-strip, .rack, .board, .tower, .front-table, .about-photo, .about-text, .brick-band, .flyer');
  things.forEach(function (el, i) {
    el.classList.add('fade');
    // the ones next to each other come in one after the other (4 is the most in one row)
    el.style.setProperty('--delay', (i % 4) * 0.12 + 's');
    watcher.observe(el);

    // when it's done, take the class off so its own hover animations work again
    el.addEventListener('transitionend', function done(e) {
      if (e.target !== el || !el.classList.contains('seen')) return;
      el.classList.remove('fade', 'seen');
      el.removeEventListener('transitionend', done);
    });
  });
}

// 2 + 3. on scroll
const floaty = document.querySelectorAll('[data-speed]');
const hero = document.querySelector('.hero');
let ticking = false;

function moveThings() {
  floaty.forEach(function (el) {
    // how far is its section from the middle of the screen
    const box = el.parentElement.getBoundingClientRect();
    const fromMiddle = box.top + box.height / 2 - window.innerHeight / 2;
    el.style.translate = '0 ' + Math.round(fromMiddle * el.dataset.speed) + 'px';
  });

  if (hero) {
    const t = Math.min(window.scrollY / window.innerHeight, 1);   // 0 at the top, 1 one screen down
    hero.style.opacity = 1 - t * 0.7;
    hero.style.scale = 1 - t * 0.06;
  }
  ticking = false;
}

if (!calm) {
  window.addEventListener('scroll', function () {
    // only once per frame, scroll fires a lot
    if (!ticking) {
      requestAnimationFrame(moveThings);
      ticking = true;
    }
  });
  moveThings();
}
