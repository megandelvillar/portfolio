// ~~ the garage ~~

// little notes for the objects that aren't rooms
const notes = {
  about: {
    big: '<img src="img/me.jpg" alt="Megan del Villar">',
    small: "Hi, I'm Megan! Bolivian, studying Interactive Media and Computer Science at NYU Abu Dhabi. I love photography, creative coding and making websites that feel like places you can walk around in."
  },
  mixtape: {
    big: "SIDE A ♪",
    small: "songs i code to: frank ocean, mac miller, daniel caesar. on repeat. always."
  }
};

// every clickable thing does one of these:
//   data-note -> opens a little note
//   data-room -> goes to that room
//   data-go   -> goes to a page
//   data-film -> plays my videos in the old film camera
document.querySelectorAll('[data-note]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const n = notes[btn.dataset.note];
    openNote(n.big, n.small);
  });
});

document.querySelectorAll('.hotspot[data-room], .screen[data-room], .walkman').forEach(function (btn) {
  btn.addEventListener('click', function () {
    goToRoom(btn.dataset.room);
  });
});

document.querySelectorAll('[data-go]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    window.location.href = btn.dataset.go;
  });
});

// ~~ the film camera (and the video tags) open my videos ~~
function playVideos() {
  const videos = projects.filter(function (p) { return p.kind === 'video'; });
  openProject(videos, 0);
}
document.getElementById('filmCam').addEventListener('click', playVideos);
document.querySelectorAll('[data-film]').forEach(function (btn) {
  btn.addEventListener('click', playVideos);
});

// ~~ the digicam shuffles through all the projects ~~
const digiShot = document.getElementById('digiShot');
let digiIndex = 0;

setInterval(function () {
  digiIndex = digiIndex + 1;
  if (digiIndex >= projects.length) digiIndex = 0;

  // little blink like a shutter
  digiShot.style.opacity = 0;
  setTimeout(function () {
    digiShot.src = projects[digiIndex].img;
    digiShot.style.opacity = 1;
  }, 150);
}, 3000);

// clicking it opens whatever is on the screen rn
document.getElementById('digi').addEventListener('click', function () {
  openProject(projects, digiIndex);
});

// ~~ the comms lab box ~~
// opens a note with a list, and each one opens its project
const commsLab = projects.filter(function (p) { return p.commsLab; });

document.getElementById('commsBox').addEventListener('click', function () {
  let list = '';
  commsLab.forEach(function (p, i) {
    list += `<button class="box-item" data-i="${i}">${p.title} <small>${p.type}</small></button>`;
  });
  openNote('COMMS LAB', 'my Communications Lab projects, pick one:<div class="box-list">' + list + '</div>');

  document.querySelectorAll('.box-item').forEach(function (item) {
    item.addEventListener('click', function () {
      openProject(commsLab, Number(item.dataset.i));
    });
  });
});
