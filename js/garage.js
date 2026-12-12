////// THE GARAGE //////
// all the tags on the towers of stuff in garage.html
// this file only gives them their clicks, the tags themselves are in the html

// =========================
// NOTES
// =========================

// little notes for the objects that aren't rooms
// big = the big part of the polaroid, small = the handwritten part under it
const notes = {
  mixtape: {
    big: "SIDE A ♪",
    small: "songs i code to: frank ocean, mac miller, daniel caesar. on repeat. always."
  }
};

// =========================
// THE TAGS
// =========================

// every clickable thing does one of these:
//   data-note = opens a little note
//   data-room = goes to that room
//   data-go   = goes to a page
//   data-film = plays my videos in the old film camera
// [data-note] finds everything that has data-note="..." in the html

document.querySelectorAll('[data-note]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const n = notes[btn.dataset.note]; // data-note="mixtape" = notes.mixtape
    openNote(n.big, n.small);
  });
});

document.querySelectorAll('.hotspot[data-room], .screen[data-room]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    goToRoom(btn.dataset.room); // goToRoom is in rooms.js
  });
});

document.querySelectorAll('[data-go]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    window.location.href = btn.dataset.go;
  });
});

// the video tags open my videos in the old film camera
function playVideos() {
  const videos = projects.filter(function (p) { return p.kind === 'video'; }); // only the videos
  openProject(videos, 0); // 0 = starts with the first one
}
document.querySelectorAll('[data-film]').forEach(function (btn) {
  btn.addEventListener('click', playVideos);
});
