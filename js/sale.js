// sale page stuff

// ~~ digicam in front flips through projects ~~
// (only the ones that aren't videos, videos live in the film camera)
const digiProjects = projects.filter(function (p) {
  return p.kind !== 'video';
});
const digiShot = document.getElementById('digiShot');
let digiIndex = 0;

setInterval(function () {
  digiIndex = digiIndex + 1;
  if (digiIndex >= digiProjects.length) {
    digiIndex = 0;
  }
  // little blink like a shutter
  digiShot.style.opacity = 0;
  setTimeout(function () {
    digiShot.src = digiProjects[digiIndex].img;
    digiShot.style.opacity = 1;
  }, 150);
}, 3000);

// ~~ camera popup ~~
const viewer = document.getElementById('viewer');
const viewerShot = document.getElementById('viewerShot');
const dateStamp = document.getElementById('dateStamp');
const vTitle = document.getElementById('vTitle');
const vType = document.getElementById('vType');
const vText = document.getElementById('vText');
const vWho = document.getElementById('vWho');
const vLink = document.getElementById('vLink');
const priceTag = document.getElementById('priceTag');
const digiView = document.getElementById('digiView');
const filmView = document.getElementById('filmView');
const filmVideo = document.getElementById('filmVideo');

let current = 0;

function showProject() {
  const p = projects[current];

  // videos go in the film camera, the rest in the digicam
  if (p.kind === 'video') {
    digiView.hidden = true;
    filmView.hidden = false;
    filmVideo.src = p.video;
  } else {
    filmView.hidden = true;
    digiView.hidden = false;
    viewerShot.src = p.img;
    dateStamp.textContent = p.date;
  }

  vTitle.textContent = p.title;
  vType.textContent = p.type;
  vText.textContent = p.text;
  vWho.textContent = p.who;
  vLink.href = p.link;
}

function openViewer(i) {
  current = i;
  showProject();
  viewer.hidden = false;
}

function nextProject() {
  current = current + 1;
  if (current >= projects.length) current = 0;
  showProject();
}

function prevProject() {
  current = current - 1;
  if (current < 0) current = projects.length - 1;
  showProject();
}

// the tv and the computer open their own project
document.querySelectorAll('.screen').forEach(function (btn) {
  btn.addEventListener('click', function () {
    openViewer(Number(btn.dataset.project));
  });
});

// the digicam opens whatever is on its screen rn
document.getElementById('digi').addEventListener('click', function () {
  openViewer(projects.indexOf(digiProjects[digiIndex]));
});

// the film camera opens the first video
document.getElementById('filmCam').addEventListener('click', function () {
  const firstVideo = projects.findIndex(function (p) {
    return p.kind === 'video';
  });
  openViewer(firstVideo);
});

document.getElementById('closeViewer').addEventListener('click', function () {
  viewer.hidden = true;
});

document.getElementById('nextBtn').addEventListener('click', nextProject);
document.getElementById('prevBtn').addEventListener('click', prevProject);

// camera buttons
document.getElementById('btnRight').addEventListener('click', nextProject);
document.getElementById('btnLeft').addEventListener('click', prevProject);
document.getElementById('btnPlay').addEventListener('click', function () {
  window.open(projects[current].link, '_blank');
});
document.getElementById('btnMenu').addEventListener('click', function () {
  // hide / show the info tag
  priceTag.classList.toggle('hide');
});

// TODO: close with esc key

// ~~ about me + mixtape notes ~~
const notes = {
  about: {
    pic: "(a real photo of me coming soon lol)",
    text: "hi i'm megan! bolivian, studying interactive media + computer science at nyu abu dhabi. i love photography, creative coding and making websites that feel like places you can walk around in."
  },
  mixtape: {
    pic: "SIDE A ♪",
    text: "songs i code to: frank ocean, mac miller, daniel caesar. on repeat. always."
  }
};

const notePop = document.getElementById('notePop');
const notePic = document.getElementById('notePic');
const noteText = document.getElementById('noteText');

document.querySelectorAll('.hotspot').forEach(function (spot) {
  spot.addEventListener('click', function () {
    const n = notes[spot.dataset.note];
    notePic.textContent = n.pic;
    noteText.textContent = n.text;
    notePop.hidden = false;
  });
});

document.getElementById('closeNote').addEventListener('click', function () {
  notePop.hidden = true;
});
