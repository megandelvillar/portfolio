// ~~ the popup ~~
// one popup for the whole site. the frame changes depending on the project:
//   video   -> plays inside the old film camera
//   website -> screenshot on the tv
//   sketch  -> the real p5 sketch running inside the tv
// it also shows little notes (about me, the mixtape, etc)

// the html for the popup gets added once to any page that loads this file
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
let popupIndex = 0;

// open a project. list = the projects around it (one room, or all of them)
function openProject(list, index) {
  popupList = list;
  popupIndex = index;
  showPopupProject();
  popup.hidden = false;
}

function showPopupProject() {
  const p = popupList[popupIndex];

  // 1. the frame
  if (p.kind === 'video') {
    popupFrame.className = 'popup-frame film-frame';
    popupFrame.innerHTML = `
      <video class="film-screen" src="${p.video}" autoplay muted loop playsinline></video>
      <img class="frame" src="img/objects/film_camera_front.webp" alt="">`;
  } else if (p.kind === 'sketch') {
    popupFrame.className = 'popup-frame tv-box big-tv';
    popupFrame.innerHTML = `
      <div class="tv-screen live" id="tvScreen">
        <iframe src="${sketchUrl(p)}" title="${p.title}" allow="autoplay; microphone; serial; fullscreen"></iframe>
      </div>`;
    fitSketch(p);
  } else {
    popupFrame.className = 'popup-frame tv-box big-tv';
    popupFrame.innerHTML = `<div class="tv-screen"><img src="${p.img}" alt="${p.title}"></div>`;
  }

  // 2. the tag with the info
  let link = p.link;
  if (p.kind === 'sketch') link = sketchUrl(p);
  let links = `<a href="${link}" target="_blank">open it ↗</a>`;
  if (p.kind === 'sketch') links += `<a href="${codeUrl(p)}" target="_blank">see the code ↗</a>`;

  popupTag.innerHTML = `
    ${p.commsLab ? '<span class="comms-sticker">comms lab</span>' : ''}
    <h2>${p.title}</h2>
    <p class="tag-type">${p.type} · ${p.year}</p>
    <p>${p.text}</p>
    ${p.how ? `<p class="tag-how">${p.how}</p>` : ''}
    ${p.who ? `<p class="tag-who">${p.who}</p>` : ''}
    <div class="tag-btns">
      <button id="popupPrev">&lt; prev</button>
      <span class="tag-links">${links}</span>
      <button id="popupNext">next &gt;</button>
    </div>`;
  popupTag.hidden = false;

  // no prev / next if there's only one thing to see
  if (popupList.length < 2) {
    document.getElementById('popupPrev').style.visibility = 'hidden';
    document.getElementById('popupNext').style.visibility = 'hidden';
  }
  document.getElementById('popupPrev').onclick = function () { flipProject(-1); };
  document.getElementById('popupNext').onclick = function () { flipProject(1); };
}

// go to the previous (-1) or next (1) project, and loop around at the ends
function flipProject(step) {
  popupIndex = popupIndex + step;
  if (popupIndex < 0) popupIndex = popupList.length - 1;
  if (popupIndex >= popupList.length) popupIndex = 0;
  showPopupProject();
}

// p5 sketches have a fixed canvas size, so i shrink the iframe until it fits the tv
function fitSketch(p) {
  const screen = document.getElementById('tvScreen');
  if (!screen) return;
  const iframe = screen.querySelector('iframe');

  // the biggest the screen can get
  const maxW = Math.min(window.innerWidth * 0.84, 820);
  const maxH = window.innerHeight * 0.58;

  if (p.size === 'full') {
    // this sketch uses windowWidth / windowHeight so it fills whatever it gets
    screen.style.width = maxW + 'px';
    screen.style.height = Math.min(maxH, maxW * 0.62) + 'px';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.transform = 'none';
    return;
  }

  // the p5 page has a little bar on top (about 42px) so i count it too
  const w = p.size[0];
  const h = p.size[1] + 42;
  const scale = Math.min(maxW / w, maxH / h, 1);

  screen.style.width = (w * scale) + 'px';
  screen.style.height = (h * scale) + 'px';
  iframe.style.width = w + 'px';
  iframe.style.height = h + 'px';
  iframe.style.transform = 'scale(' + scale + ')';
}

// if you resize the window with a sketch open, fit it again
window.addEventListener('resize', function () {
  if (!popup.hidden && popupList.length && popupList[popupIndex].kind === 'sketch') {
    fitSketch(popupList[popupIndex]);
  }
});

// ~~ little notes ~~
// big = the photo part of the polaroid, small = the handwritten part
function openNote(big, small) {
  popupList = [];
  popupFrame.className = 'popup-frame';
  popupFrame.innerHTML = `
    <div class="polaroid">
      <div class="polaroid-pic">${big}</div>
      <div class="polaroid-text">${small}</div>
    </div>`;
  popupTag.hidden = true;
  popup.hidden = false;
}

// ~~ closing ~~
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
  if (e.target === popup) closePopup();
});
