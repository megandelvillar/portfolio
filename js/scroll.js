////// SCROLL STUFF //////
// 1. things fade in when they show up on the screen
// 2. things with data-speed move slower than the page (parallax)
// 3. on the entrance, the title fades a little while the page slides over it

// if someone has "reduce motion" on in their computer, nothing moves
// (some people get dizzy with animations)
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// =========================
// 1. FADE IN
// =========================

// IntersectionObserver tells me when something comes into the screen
// threshold 0.12 = when 12% of it is visible
if (!calm && 'IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('seen');  // .seen makes it fade in (style.css)
      watcher.unobserve(entry.target);     // only once, after that i stop watching it
    });
  }, { threshold: 0.12 });

  const things = document.querySelectorAll('.stall, .find, .tape-strip, .rack, .board, .tower, .front-table, .about-photo, .about-text, .brick-band, .flyer');
  things.forEach(function (el, i) {
    el.classList.add('fade'); // .fade = invisible and a little lower, waiting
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

// =========================
// 2 + 3. PARALLAX AND THE TITLE
// =========================

const floaty = document.querySelectorAll('[data-speed]'); // everything that has data-speed="..." in the html
const hero = document.querySelector('.hero');             // the big title, only on the entrance
let ticking = false;  // true while a frame is already waiting, so i don't ask for two

// moves the piles and fades the title, depending on how far you scrolled
function moveThings() {
  // 2. the piles move slower than the page, so they look like they're further back
  floaty.forEach(function (el) {
    // how far is its section from the middle of the screen
    const box = el.parentElement.getBoundingClientRect();
    const fromMiddle = box.top + box.height / 2 - window.innerHeight / 2;
    el.style.translate = '0 ' + Math.round(fromMiddle * el.dataset.speed) + 'px'; // data-speed 0.1 = moves 10% as much
  });

  // 3. only the entrance has the hero
  if (hero) {
    const t = Math.min(window.scrollY / window.innerHeight, 1);   // 0 at the top, 1 one screen down
    hero.style.opacity = 1 - t * 0.7;
    hero.style.scale = 1 - t * 0.06;
  }
  ticking = false; // done, the next scroll can ask for another frame
}

if (!calm) {
  window.addEventListener('scroll', function () {
    // only once per frame, scroll fires a lot
    if (!ticking) {
      requestAnimationFrame(moveThings);
      ticking = true;
    }
  });
  moveThings(); // once at the start so everything is in the right place before you scroll
}
