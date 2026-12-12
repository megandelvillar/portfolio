////// SIGN LETTERS //////
// the minibus signs are made with cut paper letters, so:
// 1. big titles: every letter (or two) is a different color, in a random order
// 2. other signs: keep their color, but sometimes the paper ran out
//    and one or two letters of a word are another color
// it's random, so every time you reload the page the colors change

// =========================
// COLORS
// =========================

// these are the names of the colors in style.css (:root), not the colors themselves
const neons = ['--neon-pink', '--neon-lime', '--neon-yellow', '--neon-orange'];
const inks = ['--red', '--teal', '--magenta', '--orange'];   // for signs with dark letters on paper

// picks a random thing from a list
// Math.random() * length gives a number like 2.7, floor makes it 2 so it's a real index
function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// =========================
// 1. TITLES
// =========================

// every <span> inside a .sign-title is one word of the title
document.querySelectorAll('.sign-title > span').forEach(function (word) {
  const text = word.textContent.trim();
  let html = '';  // the new letters with their colors go here
  let last = '';  // the color of the piece before, so it doesn't repeat
  let i = 0;      // where i am in the word

  while (i < text.length) {
    const size = Math.random() < 0.6 ? 1 : 2;   // one letter or two
    const piece = text.slice(i, i + size); // slice cuts the letters from i to i + size

    // never the same color twice in a row
    let color = pick(neons);
    while (color === last) color = pick(neons);
    last = color;

    html += `<span style="color: var(${color})">${piece}</span>`;
    i += size; // jump to the next piece
  }
  word.innerHTML = html; // swap the plain word for the colored one
});

// =========================
// 2. THE OTHER SIGNS
// =========================

// which color is this element already? (so the patch is a different one)
// the browser gives colors as "rgb(...)", so i paint a test span with each color
// of the list and see which one matches
const root = getComputedStyle(document.documentElement);
function colorName(el, list) {
  const now = getComputedStyle(el).color;
  const test = document.createElement('span');
  document.body.appendChild(test); // it has to be on the page to get a color
  let found = '';
  list.forEach(function (c) {
    test.style.color = root.getPropertyValue(c).trim();
    if (getComputedStyle(test).color === now) found = c;
  });
  test.remove(); // bye test span
  return found;  // empty if none of them matched
}

// all the signs that can get a patch
document.querySelectorAll('.sign, .sign-line > span, .phone-menu nav a, .arrow-sign, .series-card h3').forEach(function (el) {
  // only some words (about half), if not every sign would have a patch
  if (Math.random() > 0.45) return;

  // saving where the letters are (not the spaces), so the patch never lands on a space
  const text = el.textContent;
  const letters = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== ' ') letters.push(i);
  }
  if (letters.length < 3) return; // words that are too short stay the same

  // dark letters on paper use the aguayo colors, the neon ones use the other neons
  const list = colorName(el, neons) ? neons : inks;
  const mine = colorName(el, list);
  let patch = pick(list);
  while (patch === mine) patch = pick(list);

  // one letter, or two max
  // it's only 2 if the next letter exists and isn't a space
  const start = letters[Math.floor(Math.random() * letters.length)];
  const count = (Math.random() < 0.35 && text[start + 1] && text[start + 1] !== ' ') ? 2 : 1;

  // the text before + the patch in its own color + the text after
  el.innerHTML = text.slice(0, start) +
    `<span style="color: var(${patch})">${text.slice(start, start + count)}</span>` +
    text.slice(start + count);
});
