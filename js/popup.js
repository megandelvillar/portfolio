////// POPUP //////
// one popup for the whole site. the frame changes depending on the project:
//   video   = plays inside the old film camera
//   website = screenshot on the tv
//   sketch  = the real p5 sketch running inside the tv
//   photo, design and poster = just a big print
// it also shows little notes (about me, the mixtape, etc)

// =========================
// THE POPUP HTML
// =========================

// the html for the popup gets added once to any page that loads this file
// it starts hidden and only shows when you click something
document.body.insertAdjacentHTML('beforeend', `
  <div class="popup" id="popup" hidden>
    <button class="close-btn" id="popupClose" title="close">x</button>
    <div class="popup-frame" id="popupFrame"></div>
    <div class="price-tag" id="popupTag"></div>
  </div>
`);

const popup = document.getElementById('popup');
const popupFrame = document.getElementById('popupFrame');
const popupTag = document.getElementById('popupTag');

let popupList = [];   // the projects you can flip through with prev / next
let popupIndex = 0;   // which one of the list is open right now

// =========================
// OPENING A PROJECT
// =========================

// open a project. list = the projects around it (one room, or all of them)
// index = which one of them you clicked
function openProject(list, index) {
  popupList = list;
  popupIndex = index;
  showPopupProject();
  popup.hidden = false;
}

// draws whatever project popupIndex is pointing at
function showPopupProject() {
  const p = popupList[popupIndex];

  // 1. the frame
  // same tv as on the shelf (they take turns there too)
  // % makes it go 0, 1, 2, 0, 1, 2... so it never runs out of tvs
  const tv = tvs[popupIndex % tvs.length];
  popupFrame.style.width = ''; // reset the width, the tvs change it

  if (p.kind === 'video') {
    popupFrame.className = 'popup-frame film-frame';
    popupFrame.innerHTML = `
      <video class="film-screen" src="${p.video}" autoplay muted loop playsinline></video>
      <img class="frame" src="img/objects/film_camera_front.webp" alt="">`;
  } else if (p.kind === 'sketch') {
    // no scanlines here so the sketch is easy to play
    // allow = the sketch can use sound, the mic and the arduino (serial) inside the iframe
    popupFrame.className = 'popup-frame big-tv';
    popupFrame.innerHTML = tvHtml(tv, `<iframe src="${sketchUrl(p)}" title="${p.title}" allow="autoplay; microphone; serial; fullscreen"></iframe>`, false);
    fitSketch(p, tv);
  } else if (p.kind === 'photo' || p.kind === 'design' || p.kind === 'poster') {
    // photos and designs are just a big print, no tv
    popupFrame.className = 'popup-frame';
    popupFrame.innerHTML = `<div class="photo-print"><img src="${p.img}" alt="${p.title}"></div>`;
  } else {
    // websites: the screenshot on the tv, with scanlines
    popupFrame.className = 'popup-frame big-tv';
    popupFrame.innerHTML = tvHtml(tv, `<img src="${p.img}" alt="${p.title}">`, true);
    sizeTv(tv);
  }

  // 2. the tag with the info
  // sketches open in the p5 editor, everything else uses its own link
  let link = p.link;
  if (p.kind === 'sketch') link = sketchUrl(p);
  let links = link ? `<a href="${link}" target="_blank">open it ↗</a>` : '';   // photos don't have a link
  if (p.kind === 'sketch') links += `<a href="${codeUrl(p)}" target="_blank">see the code ↗</a>`;

  // the ? : parts only add that line if the project has it
  popupTag.innerHTML = `
    ${p.commsLab ? '<span class="comms-sticker">comms lab</span>' : ''}
    <h2>${p.title}</h2>
    <p class="tag-type">${infoLine(p)}</p>
    ${p.text ? `<p>${p.text}</p>` : ''}
    ${p.how ? `<p class="tag-how">${p.how}</p>` : ''}
    ${p.who ? `<p class="tag-who">${p.who}</p>` : ''}
    <div class="tag-btns">
      <button id="popupPrev">&lt; prev</button>
      <span class="tag-links">${links}</span>
      <button id="popupNext">next &gt;</button>
    </div>`;
  popupTag.hidden = false; // the notes hide it, so i show it again here

  // no prev / next if there's only one thing to see
  if (popupList.length < 2) {
    document.getElementById('popupPrev').style.visibility = 'hidden';
    document.getElementById('popupNext').style.visibility = 'hidden';
  }
  // onclick (not addEventListener) so it doesn't stack up every time the tag gets redrawn
  document.getElementById('popupPrev').onclick = function () { flipProject(-1); };
  document.getElementById('popupNext').onclick = function () { flipProject(1); };
}

// =========================
// PREV / NEXT
// =========================

// go to the previous (-1) or next (1) project, and loop around at the ends
function flipProject(step) {
  popupIndex = popupIndex + step;
  if (popupIndex < 0) popupIndex = popupList.length - 1;
  if (popupIndex >= popupList.length) popupIndex = 0;
  showPopupProject();
}

// =========================
// SIZING THE TVS
// =========================

// how big the tv gets: as wide as it can without being taller than most of the window
// (92% of the width, 900px max, or 70% of the height, whatever is the smallest)
function sizeTv(tv) {
  const width = Math.min(window.innerWidth * 0.92, 900, window.innerHeight * 0.7 * tv.ratio);
  popupFrame.style.width = width + 'px';
  return width;
}

// p5 sketches have a fixed canvas size, so i shrink the iframe until it fits the screen
function fitSketch(p, tv) {
  const tvWidth = sizeTv(tv);
  const iframe = popupFrame.querySelector('iframe');

  // size of the screen hole in pixels
  const screenW = tvWidth * tv.screen[2] / 100;
  const screenH = (tvWidth / tv.ratio) * tv.screen[3] / 100;

  if (p.size === 'full') {
    // this sketch uses windowWidth / windowHeight so it fills whatever it gets
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.transform = 'none';
    return;
  }

  // the p5 page has a little bar on top (about 42px) so i count it too
  const w = p.size[0];
  const h = p.size[1] + 42;
  const scale = Math.min(screenW / w, screenH / h, 1); // 1 so it never gets bigger than the real size

  iframe.style.width = w + 'px';
  iframe.style.height = h + 'px';
  iframe.style.transform = 'scale(' + scale + ')';
  // in the middle of the screen (black on the sides like an old tv)
  iframe.style.left = (screenW - w * scale) / 2 + 'px';
  iframe.style.top = (screenH - h * scale) / 2 + 'px';
}

// if you resize the window with a tv open, fit it again
window.addEventListener('resize', function () {
  if (popup.hidden || !popupList.length) return; // nothing open (or it's a note) so do nothing
  const p = popupList[popupIndex];
  const tv = tvs[popupIndex % tvs.length];
  if (p.kind === 'sketch') fitSketch(p, tv);
  else if (p.kind === 'website') sizeTv(tv);
});

// =========================
// LITTLE NOTES
// =========================

// big = the photo part of the polaroid, small = the handwritten part
// garage.js uses this for the mixtape and the other little things
function openNote(big, small) {
  popupList = []; // empty so the resize code knows it's not a project
  popupFrame.className = 'popup-frame';
  popupFrame.style.width = '';   // the tvs change it
  popupFrame.innerHTML = `
    <div class="polaroid">
      <div class="polaroid-pic">${big}</div>
      <div class="polaroid-text">${small}</div>
    </div>`;
  popupTag.hidden = true; // notes don't have a tag
  popup.hidden = false;
}

// =========================
// CLOSING
// =========================

function closePopup() {
  popup.hidden = true;
  // emptying the frame also stops videos and sketches (and their sound)
  popupFrame.innerHTML = '';
}

document.getElementById('popupClose').addEventListener('click', closePopup);

// esc or clicking the dark part outside also closes it
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !popup.hidden) closePopup();
});
popup.addEventListener('click', function (e) {
  if (e.target === popup) closePopup(); // e.target is the popup only when you click the dark part, not the stuff inside
});
