// intro page: flashlight + camera flash

const dark = document.getElementById('dark');
const flash = document.getElementById('flash');
const oldCam = document.getElementById('oldCam');

// the flashlight follows the mouse
// (it just moves the center of the radial gradient in the css)
document.addEventListener('mousemove', function (e) {
  dark.style.setProperty('--x', e.clientX + 'px');
  dark.style.setProperty('--y', e.clientY + 'px');
});

// take a "picture" and go to the sale
oldCam.addEventListener('click', function () {
  flash.classList.add('on');

  setTimeout(function () {
    window.location.href = 'sale.html';
  }, 350);
});

// console.log('hi :)');
