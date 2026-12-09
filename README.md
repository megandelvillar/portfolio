# megan's garage sale 📷

my portfolio!! but it's a garage sale at night.

i love photography and a lot of my projects ended up being horror and mystery, so i wanted the whole site to feel analog, vintage and a little haunted. like digging through a pile of old cameras and tvs at someone's garage sale and finding my projects inside them.

still a work in progress so some stuff is broken lol (see the list at the bottom)

## what's inside

* **intro** (index.html) the garage sale sign and a pile of old stuff. click the old camera with the screen to come in (it flashes)
* **the sale** (sale.html) towers of old stuff. the tv and the computer show my projects. in front there's an old film camera with my videos playing inside (the heist for now) and a digicam with everything else. click any of them and you get a camera popup. the digicam buttons actually work
* **contact** (contact.html) a flyer with tear off tabs like the ones on light poles

## projects in the sale

* [The Heist](https://mariam9766.github.io/CommLab-Project4-TheHeist/) interactive short film
* [Murder on Record](https://megandelvillar.github.io/audio-murder-mystery/) audio murder mystery
* [NYUAD Experiences](https://megandelvillar.github.io/project-2-nyuad-comic/index.html) interactive comic

to add a new one just add it to `js/projects.js` and put a screenshot in `img/`. for videos put `kind: "video"` and a short muted clip in `video/` so it plays in the film camera

## how to run it

just open `index.html` or use live server in vs code. no frameworks, no npm, nothing. plain html, css and js.

## stuff to fix

* [ ] mobile is kinda broken, the towers get tiny and the stickers cover everything
* [ ] if you go back from the sale page the intro sometimes stays white from the flash
* [ ] esc doesn't close the camera popup, you have to click the x
* [ ] the tv and computer screens are a little off on some screen sizes
* [ ] the film camera only plays the first video, make it flip through them when i have more
* [ ] the video keeps playing in the background after you close the popup
* [ ] add a real pic of me in the about polaroid
* [ ] add more projects + my photos
* [ ] add linkedin and insta to the contact flyer

## inspo

* [bruno simon's folio](https://github.com/brunosimon/folio-2019) the idea that a portfolio can be a place you explore and not just a page you scroll
* [bruno arizio's portfolio repo](https://github.com/lhbzr/bruno-arizio) plain js, no frameworks, and it still looks so good
* [codrops demos](https://tympanus.net/codrops/demos/) hover and image effect ideas
* [odnavin/photography](https://github.com/odnavin/photography) a simple site for photographers, made me want to keep mine simple too
* [ahzamhaq's portfolio newspaper](https://github.com/ahzamhaq/Portfolio-Website) the fonts and the old newspaper look (datelines, double rules, newsprint dots)

the typography is the same one [ahzamhaq's old newspaper portfolio](https://github.com/ahzamhaq/Portfolio-Website) uses: UnifrakturCook for the big titles, Playfair Display for headlines, Lora for text and Cormorant Garamond for the little labels (all from google fonts). VT323 is only on the camera screens. the cameras and garage sale piles are my own mockups.
