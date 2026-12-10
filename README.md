# dig into megan del villar 📷

my portfolio!! it's a garage at night full of old stuff, and my projects are hidden inside it.

i love photography and a lot of my projects ended up being horror and mystery, so i wanted the whole site to feel analog, vintage and a little haunted. like going to a thrift store or a garage sale and digging until you find the good stuff. nothing is for sale tho, it's more like a showcase you have to explore.

still a work in progress so some stuff is broken lol (see the list at the bottom)

## how it's organized

* **entrance** (index.html) the sign and a pile of old stuff. click the old camera with the screen to come in (it flashes)
* **the garage** (garage.html) the main room. three towers of old stuff where almost everything has a tag and opens something. the letreros at the top (like the signs on the minibuses in bolivia) take you to each room. in front there's the old film camera with my videos, a box with my comms lab projects and a digicam that shuffles through everything
* **rooms**, one page each:
  * creative coding (coding.html) my p5.js sketches, they run for real inside the tv so you can play with them
  * websites (websites.html)
  * videos (videos.html) they play inside the old film camera
  * graphic design and photography are coming soon (for now they say "vuelvo en 5 min")
* **contact** (contact.html) a flyer with tear off tabs like the ones on light poles

## projects

* creative coding: Megan Self Portrait, Spiraling Kantuta, YOaMoNUEvAYoL, Salteñada, Music Producer (Arduino + p5.js)
* websites: [Murder on Record](https://megandelvillar.github.io/audio-murder-mystery/), [NYUAD Experiences](https://megandelvillar.github.io/project-2-nyuad-comic/index.html)
* videos: [The Heist](https://mariam9766.github.io/CommLab-Project4-TheHeist/)

the heist, murder on record and nyuad experiences were for Communications Lab, so they also show up in the comms lab box.

## how to add a project

everything is in `js/projects.js`. copy a block and change it:

* `room` is where it goes: `coding`, `websites`, `videos` (later `design` and `photo`)
* `kind` is how it opens: `video` (film camera), `website` (screenshot on the tv) or `sketch` (the real p5 sketch on the tv)
* for sketches put the id from the p5 editor link in `sketch` and the canvas size in `size` (or `"full"` if it uses windowWidth)
* `commsLab: true` if it was for comms lab
* screenshots go in `img/projects/`, short muted clips for the film camera go in `video/`

the rooms are at the bottom of the same file. a room with `page: null` shows the "vuelvo en 5 min" sign.

## files

* `js/projects.js` all the projects + the rooms
* `js/popup.js` the one popup everything opens in
* `js/rooms.js` fills the room pages and makes the letreros
* `js/garage.js` everything you can click in the garage
* `img/objects/` the cameras, towers and piles. `img/projects/` the screenshots

just open `index.html` or use live server in vs code. no frameworks, no npm, nothing. plain html, css and js.

## stuff to fix

* [ ] graphic design and photography rooms
* [ ] bolivian colors, aguayo texture in the background and the minibus letters for the letreros
* [ ] cassettes for the menu instead of the tape
* [ ] a real tv png instead of the css one
* [ ] if you go back from the garage the entrance sometimes stays white from the flash
* [ ] the tv and computer screens on the tower are a little off on some screen sizes
* [ ] the film camera in the garage only plays the first video
* [ ] music producer needs the arduino to really play, maybe add keyboard controls
* [ ] yoamonuevayol sometimes gets stuck on "Loading..." inside the p5 page
* [ ] add a real pic of me in the about polaroid
* [ ] add linkedin and insta to the contact flyer

## inspo

* [bruno simon's folio](https://github.com/brunosimon/folio-2019) the idea that a portfolio can be a place you explore and not just a page you scroll
* [bruno arizio's portfolio repo](https://github.com/lhbzr/bruno-arizio) plain js, no frameworks, and it still looks so good
* [codrops demos](https://tympanus.net/codrops/demos/) hover and image effect ideas
* [odnavin/photography](https://github.com/odnavin/photography) a simple site for photographers, made me want to keep mine simple too
* [ahzamhaq's newspaper portfolio](https://github.com/ahzamhaq/Portfolio-Website) where the fonts and the old paper look started

fonts (all from google fonts): Alfa Slab One for the big titles and letreros, Playfair Display for headlines, Lora for text and Cormorant Garamond for the little labels. VT323 is only on the camera screens. the cameras and garage piles are my own mockups.
