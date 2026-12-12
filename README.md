# Del Vill-Arts 📷

an assortment of creative goods. aka my portfolio!! it's a garage full of old stuff, and my projects are hidden inside it.

i love photography and a lot of my projects ended up being horror and mystery, so i wanted the whole site to feel analog, vintage and a little haunted. like going to a thrift store or a garage sale and digging until you find the good stuff. nothing is for sale tho, it's more like a showcase you have to explore.

still a work in progress so some stuff is broken lol (see the list at the bottom)

## how it's organized

up top there's a little del vill-arts sign in the corner (it takes you back to the entrance) and the tabs: browse the stalls, new arrivals, special finds, about the shopkeeper and contact. on phones the tabs open in a full screen menu.

* **entrance** (index.html) the title stays stuck while the page slides over it (with two cardboard signs taped around it: "we are open" and "the next project could be yours"), and then you scroll down to the four main stalls: websites, photography, creative code and graphic design. websites is on the 90s tv with the vhs player and graphic design has my uyuni drawing on the red tv (just the drawing, not the hoodie)
* **browse the stalls** (garage.html) the garage. three towers of old stuff against a brick wall, where almost everything has a tag and opens something. the signs at the top (like the ones on the minibus windshields in bolivia) take you to each stall
* **stalls**, one page each:
  * websites (websites.html) the heist plays in the old film camera, the rest are on tvs
  * photography (photo.html) the tape came out of the cassette so i put my photos on it. one tape per series: places in bolivia (the salar, the forest), plants from bolivia, a cholet, khofisuyo (a coffee shop where i worked), the nyuad music program and the lucid dreams triptych
  * creative coding (coding.html) my p5.js sketches, they run for real inside the tv so you can play with them
  * graphic design (design.html) my designs hang on clothes racks, like at a real garage sale: the merch i made for my senior class in bolivia, one rack for the clothes and one for the artwork (my favorite is the uyuni one, all drawn by hand in procreate). in the back there's a poster wall with cork boards: the nyuad music program, my senior year events and the brands, clubs and practice ones
* **new arrivals** (new.html) my newest projects, right now everything from comms lab
* **special finds** (special.html) my favorites: the heist, spiraling kantuta and the guy getting dragged in lucid dreams
* **about the shopkeeper** (about.html) me, and made in bolivia
* **contact** (contact.html) a flyer with tear off tabs like the ones on light poles (email, instagram, linkedin, github and back to the garage). when you pull one it falls, the link opens, and 2 seconds later there's a new one. the email ones (and the email link in the footer) open a little window right away with my email, a button for your mail app, one to copy it and gmail just in case

the tabs, the phone menu and the footer are made in `js/layout.js` so i don't have to copy them into every page.

## projects

* creative coding: Megan Self Portrait, Spiraling Kantuta, YOaMoNUEvAYoL, Salteñada, Music Producer (i also connected it to an arduino kit so it works like a mini dj booth)
* websites: [The Heist](https://mariam9766.github.io/CommLab-Project4-TheHeist/), [Murder on Record](https://megandelvillar.github.io/audio-murder-mystery/), [NYUAD Experiences](https://megandelvillar.github.io/project-2-nyuad-comic/index.html)
* photography: places in bolivia, plants, a cholet, khofisuyo, the nyuad music program and lucid dreams

the heist, murder on record and nyuad experiences were for Communications Lab, so they also show up in new arrivals.

## how to add a project

everything is in `js/projects.js`. copy a block and change it:

* `room` is where it goes: `websites`, `photo`, `coding` or `design`
* `kind` is how it opens: `video` (film camera), `website` (screenshot on the tv), `sketch` (the real p5 sketch on the tv), `photo`, `design` or `poster` (a big image)
* photos go in `room: "photo"` with a `series`, and they go on that series tape by themselves. the series are in `photoSeries` in `js/projects.js`
* every photo needs a small version with the same name in `img/photos/small` (that one goes on the tape, the big one opens in the popup)
* designs go in `room: "design"` with a `series` and hang on that clothes rack. the racks are in `designSeries`, and the small versions go in `img/design/small`
* posters go in `room: "design"` too but with `kind: "poster"`, and get pinned on a cork board instead. the boards are in `posterSeries`
* for sketches put the id from the p5 editor link in `sketch` and the canvas size in `size` (or `"full"` if it uses windowWidth)
* `commsLab: true` if it was for comms lab (it shows up in new arrivals)
* `special: true` if it's one of my favorites (it shows up in special finds)
* screenshots go in `img/projects/`, short muted clips for the film camera go in `video/`

the stalls are at the bottom of the same file. a stall with `page: null` shows the "back in 5 min" sign.

## files

* `js/projects.js` all the projects, the stalls and the photo series
* `js/popup.js` the one popup everything opens in
* `js/rooms.js` fills the stall pages, the photo tapes and the signs
* `js/garage.js` everything you can click in the garage
* `js/contact.js` the tear off tabs
* `js/layout.js` the home sign, tabs, phone menu and the footer
* `js/letters.js` colors for the sign letters (every letter of a title is a random color, and some signs "ran out" of a color for a letter or two)
* `js/scroll.js` fade in when things show up, the parallax piles and the title on the entrance
* `fonts/` my sign font
* `tools/build_font.py` the script that makes the font
* `img/objects/` the cameras, tvs, walkman, cassette, towers and piles. `img/projects/` the screenshots. `img/photos/` my photos. `img/design/` my designs

the tvs are real pngs with a see through screen, so the project goes behind them. the three of them take turns on the shelves and the popup uses the same one. their screen positions are in `tvs` at the bottom of `js/projects.js`

just open `index.html` or use live server in vs code. no frameworks, no npm, nothing. plain html, css and js.

## stuff to fix

* [x] the posters for the entrance ("we are open" and "the next project could be yours")
* [x] boards for my posters and the designs i made for brands
* [ ] more photos!!
* [ ] my font only has 3 to 6 versions of each letter, i want to draw more
* [ ] the contact flyer still looks like the old newspaper version
* [ ] the tv and computer screens on the tower are a little off on some screen sizes
* [x] add linkedin and insta to the contact flyer

## inspo

* [bruno simon's folio](https://github.com/brunosimon/folio-2019) the idea that a portfolio can be a place you explore and not just a page you scroll
* [bruno arizio's portfolio repo](https://github.com/lhbzr/bruno-arizio) plain js, no frameworks, and it still looks so good
* [codrops demos](https://tympanus.net/codrops/demos/) hover, image and scroll effect ideas
* [odnavin/photography](https://github.com/odnavin/photography) a simple site for photographers, made me want to keep mine simple too
* [ahzamhaq's newspaper portfolio](https://github.com/ahzamhaq/Portfolio-Website) where the old paper look started

## fonts and colors

* **Letrero Paceño** for the titles and signs. it's my own font!! i drew the letters like the hand cut ones on the minibus windshields in la paz (they're in `fonts/letrero-paceno-specimen.svg`) and `tools/build_font.py` turns them into a real font with fonttools. every letter has a few versions and they change as you type so it never looks too perfect, like when someone cuts them by hand. the italic is the same letters tilted
* Instrument Sans for everything else (google fonts), in different weights
* the palette is mine too, inspired by aguayos and brick houses: cream, adobe, brick and clay for the background stuff, red, mustard, teal, magenta and the other aguayo colors for details, and the neon ones (pink, lime, yellow, orange) only go on black like the real signs

to rebuild the font: `pip install fonttools brotli` then `python3 tools/build_font.py fonts`

the cameras and garage piles are my own mockups.
