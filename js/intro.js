// intro page: camera flash

const flash = document.getElementById('flash');
const oldCam = document.getElementById('oldCam');

// take a "picture" and go to the sale
oldCam.addEventListener('click', function () {
  flash.classList.add('on');

  setTimeout(function () {
    window.location.href = 'sale.html';
  }, 350);
});

// console.log('hi :)');
