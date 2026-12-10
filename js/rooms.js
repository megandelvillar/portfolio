// ~~ rooms ~~
// every room page has <body data-room="..."> and an empty <main id="shelf">
// this fills the shelf with the projects from projects.js that go there.
// "new" and "special" aren't real rooms, they pick projects from all of them

function renderRoom() {
  const shelf = document.getElementById('shelf');
  if (!shelf) return;   // the garage doesn't have a shelf

  const room = document.body.dataset.room;
  const list = projects.filter(function (p) {
    if (room === 'new') return p.commsLab;
    if (room === 'special') return p.special;
    return p.room === room;
  });

  list.forEach(function (p, i) {
    const item = document.createElement('button');
    item.className = 'find';

    // videos sit inside the old film camera, everything else inside a tv
    // (the three tvs take turns so the shelf doesn't look all the same)
    if (p.kind === 'video') {
      item.innerHTML = `
        <div class="film-thumb">
          <video class="film-screen" src="${p.video}" autoplay muted loop playsinline></video>
          <img class="frame" src="img/objects/film_camera_front.webp" alt="">
        </div>`;
    } else if (p.kind === 'photo') {
      item.innerHTML = `<img class="shelf-photo" src="${p.img}" alt="">`;
    } else {
      item.innerHTML = tvHtml(tvs[i % tvs.length], `<img src="${p.img}" alt="">`, true);
    }

    // the paper tag under it
    item.innerHTML += `
      <span class="find-tag">
        ${p.commsLab ? '<span class="comms-sticker">comms lab</span>' : ''}
        <b>${p.title}</b>
        <small>${infoLine(p)}</small>
      </span>`;

    item.addEventListener('click', function () {
      openProject(list, i);
    });
    shelf.appendChild(item);
  });
}

// go to a room (used by the garage objects and the signs)
function goToRoom(key) {
  const r = rooms[key];
  if (r.page) {
    window.location.href = r.page;
    return;
  }
  // stalls i'm still setting up get the classic sign from the little shops in bolivia
  openNote('BACK<br>IN 5 MIN', 'the ' + r.name + ' stall is still being set up. come back soon!');
}

// ~~ signs ~~
// the minibuses in la paz have signs on the windshield that say where they go.
// here they say which stalls you can go to
function renderSigns() {
  document.querySelectorAll('.signs').forEach(function (box) {
    let html = '';
    for (const key in rooms) {
      const r = rooms[key];
      // the room you're already in gets highlighted
      const here = (r.page && window.location.pathname.endsWith(r.page)) ? ' here' : '';
      const closed = r.page ? '' : ' closed';
      html += `<button class="sign${here}${closed}" data-room="${key}">${r.name}</button>`;
    }
    box.innerHTML = html;
  });

  document.querySelectorAll('.sign').forEach(function (btn) {
    btn.addEventListener('click', function () {
      goToRoom(btn.dataset.room);
    });
  });
}

// ~~ photography ~~
// every series gets its own tape and the photos hang from it
function renderPhotos() {
  const tapes = document.getElementById('tapes');
  if (!tapes) return;   // only the photo room has tapes

  const photos = projects.filter(function (p) { return p.room === 'photo'; });

  // no photos yet
  if (photos.length === 0) {
    document.getElementById('tapeNote').hidden = false;
    return;
  }

  Object.keys(photoSeries).forEach(function (key, n) {
    const series = photoSeries[key];
    const list = photos.filter(function (p) { return p.series === key; });
    if (list.length === 0) return;

    const strip = document.createElement('div');
    strip.className = 'tape-strip';

    // the first thing on the tape is a label, like the one on the cassette
    strip.innerHTML = `
      <div class="series-card">
        <span class="series-side">track 0${n + 1}</span>
        <h3>${series.name}</h3>
        <p>${series.blurb}</p>
      </div>`;

    list.forEach(function (p, i) {
      const item = document.createElement('button');
      item.className = 'photo';
      item.innerHTML = `<img src="${p.img.replace('photos/', 'photos/small/')}" alt="${p.title}" loading="lazy"><span class="photo-name">${p.title}</span>`;
      item.addEventListener('click', function () {
        openProject(list, i);
      });
      strip.appendChild(item);
    });

    tapes.appendChild(strip);
  });
}

// ~~ graphic design ~~
// every series gets its own clothes rack and the designs hang from it on hangers
function renderRacks() {
  const racks = document.getElementById('racks');
  if (!racks) return;   // only the design stall has racks

  const designs = projects.filter(function (p) { return p.room === 'design'; });

  Object.keys(designSeries).forEach(function (key, n) {
    const series = designSeries[key];
    const list = designs.filter(function (p) { return p.series === key; });
    if (list.length === 0) return;

    const rack = document.createElement('div');
    rack.className = 'rack';

    // a tag at the start of the rack, like the ones on the tapes
    rack.innerHTML = `
      <div class="series-card">
        <span class="series-side">rack 0${n + 1}</span>
        <h3>${series.name}</h3>
        <p>${series.blurb}</p>
      </div>`;

    list.forEach(function (p, i) {
      const item = document.createElement('button');
      item.className = 'hanging';
      item.innerHTML = `
        <span class="hanger"></span>
        <img src="${p.img.replace('design/', 'design/small/')}" alt="${p.title}" loading="lazy">
        ${p.favorite ? '<span class="tag-label">my favorite</span>' : ''}
        <span class="photo-name">${p.title}</span>`;
      item.addEventListener('click', function () {
        openProject(list, i);
      });
      rack.appendChild(item);
    });

    racks.appendChild(rack);
  });
}

// the posters get pinned on cork boards, one board per series
// same idea as the racks but seperate, because posters don't go on hangers lol
function renderBoards() {
  const boards = document.getElementById('boards');
  if (!boards) return;   // only the design stall has boards

  const posters = projects.filter(function (p) { return p.kind === 'poster'; });

  Object.keys(posterSeries).forEach(function (key, n) {
    const series = posterSeries[key];
    const list = posters.filter(function (p) { return p.series === key; });
    if (list.length === 0) return;

    const board = document.createElement('div');
    board.className = 'board';

    // same tag as the racks, pinned at the start of the board
    board.innerHTML = `
      <div class="series-card">
        <span class="series-side">board 0${n + 1}</span>
        <h3>${series.name}</h3>
        <p>${series.blurb}</p>
      </div>`;

    list.forEach(function (p, i) {
      const item = document.createElement('button');
      item.className = 'pinned';
      item.innerHTML = `
        <span class="pin"></span>
        <img src="${p.img.replace('design/', 'design/small/')}" alt="${p.title}" loading="lazy">
        <span class="photo-name">${p.title}</span>`;
      item.addEventListener('click', function () {
        openProject(list, i);
      });
      board.appendChild(item);
    });

    boards.appendChild(board);
  });
}

renderSigns();
renderRoom();
renderPhotos();
renderRacks();
renderBoards();
