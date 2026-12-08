// sale page stuff

// ~~ digicam in front flips through projects ~~
const digiShot = document.getElementById('digiShot');
let digiIndex = 0;

setInterval(function () {
  digiIndex = digiIndex + 1;
  if (digiIndex >= projects.length) {
    digiIndex = 0;
  }
  // little blink like a shutter
  digiShot.style.opacity = 0;
  setTimeout(function () {
    digiShot.src = projects[digiIndex].img;
    digiShot.style.opacity = 1;
  }, 150);
}, 3000);


