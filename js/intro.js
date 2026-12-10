// intro page: camera flash

const flash = document.getElementById('flash');
const oldCam = document.getElementById('oldCam');

// take a "picture" and go into the garage
oldCam.addEventListener('click', function () {
  flash.classList.add('on');

  setTimeout(function () {
    window.location.href = 'garage.html';
  }, 350);
});

// console.log('hi :)');
