////// ROOMS //////
// this file fills the pages with the projects from projects.js:
// the shelves, the minibus signs, the tapes, the racks and the cork boards
// every function checks first if its page has the right box, if not it does nothing

// =========================
// SHELVES (websites, coding, new arrivals, special finds)
// =========================

// every room page has <body data-room="..."> and an empty <main id="shelf">
// this fills the shelf with the projects that go there.
// "new" and "special" aren't real rooms, they pick projects from all of them
function renderRoom() {
  const shelf = document.getElementById('shelf');
  if (!shelf) return;   // the garage doesn't have a shelf

  const room = document.body.dataset.room; // dataset.room reads the data-room="..." from the html
  // filter keeps only the projects where this returns true
  const list = projects.filter(function (p) {
    if (room === 'new') return p.commsLab;
    if (room === 'special') return p.special;
    return p.room === room;
  });

  // making one button for each project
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
      // photos (only in special finds) don't need a tv
      item.innerHTML = `<img class="shelf-photo" src="${p.img}" alt="">`;
    } else {
      item.innerHTML = tvHtml(tvs[i % tvs.length], `<img src="${p.img}" alt="">`, true);
    }

    // the paper tag under it (+= so it goes after the tv, not instead of it)
    item.innerHTML += `
      <span class="find-tag">
        ${p.commsLab ? '<span class="comms-sticker">comms lab</span>' : ''}
        <b>${p.title}</b>
        <small>${infoLine(p)}</small>
      </span>`;

    // clicking it opens the popup (popup.js)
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
    window.location.href = r.page; // this is how you change page with js
    return;
  }
  // stalls i'm still setting up get the classic sign from the little shops in bolivia
  openNote('BACK<br>IN 5 MIN', 'the ' + r.name + ' stall is still being set up. come back soon!');
}

// =========================
// MINIBUS SIGNS
// =========================

// the minibuses in la paz have signs on the windshield that say where they go.
// here they say which stalls you can go to
function renderSigns() {
  document.querySelectorAll('.signs').forEach(function (box) {
    let html = '';
    for (const key in rooms) { // key = websites, photo, coding, design
      const r = rooms[key];
      // the room you're already in gets highlighted
      const here = (r.page && window.location.pathname.endsWith(r.page)) ? ' here' : '';
      const closed = r.page ? '' : ' closed'; // the ones still being set up look a little faded
      html += `<button class="sign${here}${closed}" data-room="${key}">${r.name}</button>`;
    }
    box.innerHTML = html;
  });

  // now that the signs exist, they can get their clicks
  document.querySelectorAll('.sign').forEach(function (btn) {
    btn.addEventListener('click', function () {
      goToRoom(btn.dataset.room);
    });
  });
}

// =========================
// PHOTO TAPES
// =========================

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

  // Object.keys gives me the names of the series (bolivia, plants...) in order
  // n is the number of the series, for the "track 01" label
  Object.keys(photoSeries).forEach(function (key, n) {
    const series = photoSeries[key];
    const list = photos.filter(function (p) { return p.series === key; }); // only the photos of this series
    if (list.length === 0) return; // empty series don't get a tape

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
      // the tape uses the small version of the photo, the popup uses the big one
      // loading="lazy" = the photo only loads when you get close to it
      item.innerHTML = `<img src="${p.img.replace('photos/', 'photos/small/')}" alt="${p.title}" loading="lazy"><span class="photo-name">${p.title}</span>`;
      item.addEventListener('click', function () {
        openProject(list, i);
      });
      strip.appendChild(item);
    });

    tapes.appendChild(strip);
  });
}

// =========================
// CLOTHES RACKS (graphic design)
// =========================

// every series gets its own clothes rack and the designs hang from it on hangers
// it works the same way as the tapes above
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
      // only the uyuni ones have favorite: true, so only they get the "my favorite" tag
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

// =========================
// CORK BOARDS (posters)
// =========================

// the posters get pinned on cork boards, one board per series
// same idea as the racks but separate, because posters don't go on hangers lol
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

// =========================
// RUN EVERYTHING
// =========================

// each page only has some of these boxes, the others just return and do nothing
renderSigns();
renderRoom();
renderPhotos();
renderRacks();
renderBoards();
