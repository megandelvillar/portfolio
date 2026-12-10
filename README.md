# dig into megan del villar 📷

my portfolio!! it's a garage full of old stuff, and my projects are hidden inside it. there's a day and a night mode (the button next to contact).

i love photography and a lot of my projects ended up being horror and mystery, so i wanted the whole site to feel analog, vintage and a little haunted. like going to a thrift store or a garage sale and digging until you find the good stuff. nothing is for sale tho, it's more like a showcase you have to explore.

still a work in progress so some stuff is broken lol (see the list at the bottom)

## how it's organized

* **entrance** (index.html) my name in letreros, a pile of old stuff and a brick wall that says hecho en bolivia. click the old camera with the screen to come in (it flashes)
* **the garage** (garage.html) the main room. three towers of old stuff where almost everything has a tag and opens something. the letreros at the top (like the signs on the minibuses in bolivia) take you to each room. in front there's the old film camera with my videos, a box with my comms lab projects, a walkman with my photography tape and a digicam that shuffles through everything
* **rooms**, one page each:
  * creative coding (coding.html) my p5.js sketches, they run for real inside the tv so you can play with them
  * websites (websites.html)
  * photography (photo.html) the tape came out of the cassette so i taped my photos on it. there's one tape per series: landscapes from bolivia (mostly the salar), a cholet, the nyuad music program, my ib lucid dreams project and some portraits
  * videos (videos.html) they play inside the old film camera
  * graphic design is coming soon (for now it says "vuelvo en 5 min")
* **contact** (contact.html) a flyer with tear off tabs like the ones on light poles

every page has the same header (with a menu that opens full screen on phones) and the same footer with the illimani at night. both are made in `js/layout.js` so i don't have to copy them into every page.

## projects

* creative coding: Megan Self Portrait, Spiraling Kantuta, YOaMoNUEvAYoL, Salteñada, Music Producer (i also connected it to an arduino kit so it works like a mini dj booth)
* websites: [Murder on Record](https://megandelvillar.github.io/audio-murder-mystery/), [NYUAD Experiences](https://megandelvillar.github.io/project-2-nyuad-comic/index.html)
* videos: [The Heist](https://mariam9766.github.io/CommLab-Project4-TheHeist/)

the heist, murder on record and nyuad experiences were for Communications Lab, so they also show up in the comms lab box.

## how to add a project

everything is in `js/projects.js`. copy a block and change it:

* `room` is where it goes: `coding`, `websites`, `videos` (later `design` and `photo`)
* `kind` is how it opens: `video` (film camera), `website` (screenshot on the tv), `sketch` (the real p5 sketch on the tv) or `photo` (a big print)
* photos go in `room: "photo"` with a `series`, and they get taped on that series tape by themselves. the series are in `photoSeries` in `js/projects.js`
* every photo needs a small version with the same name in `img/photos/small` (that one goes on the tape, the big one opens in the popup)
* for sketches put the id from the p5 editor link in `sketch` and the canvas size in `size` (or `"full"` if it uses windowWidth)
* `commsLab: true` if it was for comms lab
* screenshots go in `img/projects/`, short muted clips for the film camera go in `video/`

the rooms are at the bottom of the same file. a room with `page: null` shows the "vuelvo en 5 min" sign.

## files

* `js/projects.js` all the projects + the rooms
* `js/popup.js` the one popup everything opens in
* `js/rooms.js` fills the room pages and makes the letreros
* `js/garage.js` everything you can click in the garage
* `js/layout.js` header, phone menu, day / night and the footer
* `fonts/` my letrero font
* `tools/build_font.py` the script that makes the font
* `img/objects/` the cameras, tvs, walkman, cassette, towers and piles. `img/projects/` the screenshots

the tvs are real pngs with a see through screen, so the project goes behind them. the three of them take turns on the shelves and the popup uses the same one. their screen positions are in `tvs` at the bottom of `js/projects.js`

just open `index.html` or use live server in vs code. no frameworks, no npm, nothing. plain html, css and js.

## stuff to fix

* [ ] graphic design room
* [ ] more photos!! and a little story for the portraits
* [ ] the letrero font only has 3 to 6 versions of each letter, i want to draw more
* [ ] the contact flyer still looks like the old newspaper version
* [ ] the city lights in the footer are random so sometimes they look a little weird
* [ ] if you go back from the garage the entrance sometimes stays white from the flash
* [ ] the tv and computer screens on the tower are a little off on some screen sizes
* [ ] the film camera in the garage only plays the first video
* [ ] yoamonuevayol sometimes gets stuck on "Loading..." inside the p5 page
* [ ] add linkedin and insta to the contact flyer

## inspo

* [bruno simon's folio](https://github.com/brunosimon/folio-2019) the idea that a portfolio can be a place you explore and not just a page you scroll
* [bruno arizio's portfolio repo](https://github.com/lhbzr/bruno-arizio) plain js, no frameworks, and it still looks so good
* [codrops demos](https://tympanus.net/codrops/demos/) hover and image effect ideas
* [odnavin/photography](https://github.com/odnavin/photography) a simple site for photographers, made me want to keep mine simple too
* [ahzamhaq's newspaper portfolio](https://github.com/ahzamhaq/Portfolio-Website) where the fonts and the old paper look started

## fonts and colors

* **Letrero Paceño** for the titles and letreros. it's my own font!! i drew the letters like the hand cut ones on the minibus windshields in la paz (they're in `fonts/letrero-paceno-specimen.svg`) and `tools/build_font.py` turns them into a real font with fonttools. every letter has a few versions and they change as you type so it never looks too perfect, like when someone cuts them by hand. the italic is the same letters tilted
* Barlow for the text and Courier Prime for the little tags (google fonts). VT323 is only on the camera screens
* the palette is mine too, i called it **aguayo y ladrillo**: salar, adobe, ladrillo and cerro rico for the background stuff, cochinilla, mostaza, turquesa, fucsia and the other aguayo colors for details, and the neon ones (rosa, lima, amarillo, naranja) only go on black like the real letreros. noche and farol are for the night mode

to rebuild the font: `pip install fonttools brotli` then `python3 tools/build_font.py fonts`

the cameras and garage piles are my own mockups.
