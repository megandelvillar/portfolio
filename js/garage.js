// ~~ the garage ~~

// little notes for the objects that aren't rooms
const notes = {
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

document.querySelectorAll('.hotspot[data-room], .screen[data-room]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    goToRoom(btn.dataset.room);
  });
});

document.querySelectorAll('[data-go]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    window.location.href = btn.dataset.go;
  });
});

// ~~ the video tags open my videos in the old film camera ~~
function playVideos() {
  const videos = projects.filter(function (p) { return p.kind === 'video'; });
  openProject(videos, 0);
}
document.querySelectorAll('[data-film]').forEach(function (btn) {
  btn.addEventListener('click', playVideos);
});
