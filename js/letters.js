// ~~ sign letters ~~
// the minibus signs are made with cut paper letters, so:
// 1. big titles: every letter (or two) is a different color, in a random order
// 2. other signs: keep their color, but sometimes the paper ran out
//    and one or two letters of a word are another color

const neons = ['--neon-pink', '--neon-lime', '--neon-yellow', '--neon-orange'];
const inks = ['--red', '--teal', '--magenta', '--orange'];   // for signs with dark letters on paper

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// 1. titles
document.querySelectorAll('.sign-title > span').forEach(function (word) {
  const text = word.textContent.trim();
  let html = '';
  let last = '';
  let i = 0;

  while (i < text.length) {
    const size = Math.random() < 0.6 ? 1 : 2;   // one letter or two
    const piece = text.slice(i, i + size);

    // never the same color twice in a row
    let color = pick(neons);
    while (color === last) color = pick(neons);
    last = color;

    html += `<span style="color: var(${color})">${piece}</span>`;
    i += size;
  }
  word.innerHTML = html;
});

// 2. the other signs
// which color is this element already? (so the patch is a different one)
const root = getComputedStyle(document.documentElement);
function colorName(el, list) {
  const now = getComputedStyle(el).color;
  const test = document.createElement('span');
  document.body.appendChild(test);
  let found = '';
  list.forEach(function (c) {
    test.style.color = root.getPropertyValue(c).trim();
    if (getComputedStyle(test).color === now) found = c;
  });
  test.remove();
  return found;
}

document.querySelectorAll('.sign, .sign-line > span, .phone-menu nav a, .arrow-sign, .series-card h3').forEach(function (el) {
  // only some words
  if (Math.random() > 0.45) return;

  const text = el.textContent;
  const letters = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== ' ') letters.push(i);
  }
  if (letters.length < 3) return;

  // dark letters on paper use the aguayo colors, the neon ones use the other neons
  const list = colorName(el, neons) ? neons : inks;
  const mine = colorName(el, list);
  let patch = pick(list);
  while (patch === mine) patch = pick(list);

  // one letter, or two max
  const start = letters[Math.floor(Math.random() * letters.length)];
  const count = (Math.random() < 0.35 && text[start + 1] && text[start + 1] !== ' ') ? 2 : 1;

  el.innerHTML = text.slice(0, start) +
    `<span style="color: var(${patch})">${text.slice(start, start + count)}</span>` +
    text.slice(start + count);
});
