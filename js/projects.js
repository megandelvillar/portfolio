////// PROJECTS //////
// all my projects live here!!
// the other files (rooms.js, popup.js) read this list to put everything on the page,
// so to add a new one i just copy a block and change the stuff

// =========================
// WHAT EACH FIELD MEANS
// =========================

// room:     which room of the garage it goes in (the rooms are at the bottom)
// kind:     how it opens in the popup
//             "video"   plays inside the old film camera
//             "website" shows a screenshot on the tv + a link
//             "sketch"  runs the real p5 sketch inside the tv so people can play with it
//             "photo"   a big print (photos go in room: "photo" and get taped on the cassette tape)
//             "design"  a big print too (designs go in room: "design" and hang on a clothes rack)
//             "poster"  a big print as well, but it gets pinned on a cork board in the design stall
// commsLab: true if i made it for Communications Lab (they show up in new arrivals)
// special:  true if it's one of my favorites (they show up in special finds)
// text:     what it is, short. how: how i made it (optional)

const projects = [

  // =========================
  // COMMS LAB STUFF
  // =========================
  {
    title: "The Heist",
    room: "websites",
    special: true,
    kind: "video",
    commsLab: true,
    type: "interactive short film",
    year: "2026",
    date: "'26 11 25",
    img: "img/projects/heist.jpg",
    video: "video/heist_preview.mp4",
    link: "https://mariam9766.github.io/CommLab-Project4-TheHeist/",
    text: "We shot a short film and then turned it into a website. At every interview you choose whose side of the story you want to hear.",
    who: "group project with Mariam A., Mariam B. and Hyein"
  },
  {
    title: "Murder on Record",
    room: "websites",
    kind: "website",
    commsLab: true,
    type: "audio murder mystery",
    year: "2026",
    date: "'26 11 04",
    img: "img/projects/murder.jpg",
    link: "https://megandelvillar.github.io/audio-murder-mystery/",
    text: "A murder mystery you solve by listening. Every voice is a witness and one of them is lying. Use headphones!",
    who: "group project, we wrote the story together and I did most of the coding"
  },
  {
    title: "NYUAD Experiences",
    room: "websites",
    kind: "website",
    commsLab: true,
    type: "interactive comic",
    year: "2026",
    date: "'26 10 13",
    img: "img/projects/comic.jpg",
    link: "https://megandelvillar.github.io/project-2-nyuad-comic/index.html",
    text: "An interactive comic about campus life. Pick a place on the map and see what happened there.",
    who: "class project"
  },
  // my frist comms lab project: the page is a face and the eyes open when you click them
  {
    title: "Things Not To Do With a Dead Body",
    room: "websites",
    kind: "website",
    commsLab: true,
    type: "promo website for a short film",
    year: "2026",
    date: "'26 09 23",
    img: "img/projects/deadbody.jpg",
    link: "https://megandelvillar.github.io/project-1-website/",
    text: "The website for our short film, a dark comedy about a girl who finds a dead body and thinks nobody is watching. The whole page is a face: click an eye to open it, and double click to watch the film.",
    who: "class project"
  },

  // =========================
  // P5.JS SKETCHES
  // =========================

  // sketch: the id at the end of the p5 editor link
  // size:   the canvas size from createCanvas(), or "full" if it uses windowWidth / windowHeight
  {
    title: "Megan Self Portrait",
    room: "coding",
    kind: "sketch",
    type: "self portrait · animation",
    year: "2026",
    img: "img/projects/portrait.jpg",
    sketch: "XJVWVqCJQ",
    size: [600, 700],
    text: "My very first time coding, and my first time animating anything. I drew myself in my favorite color, green, and gave it my little tic: I stick my tongue out when I don't know what to say. Click me and you'll see.",
    how: "Made only with ellipses, arcs and strokes, in HSB color mode because that's how I was used to working in graphic design."
  },
  {
    title: "Spiraling Kantuta",
    room: "coding",
    special: true,
    kind: "sketch",
    type: "generative art",
    year: "2026",
    img: "img/projects/kantuta.jpg",
    sketch: "2sSqb_EEga",
    size: [600, 600],
    text: "A spiral in the colors of the kantuta, the Bolivian national flower. It grows up to 3,800 meters high in the Andes and carries the red, yellow and green of our flag, so for me it's about resilience and home. I wanted it to feel organic and a little random, but never chaotic, like something alive.",
    how: "I taught myself translate() and rotate() to build it. Run it and click it."
  },
  {
    title: "YOaMoNUEvAYoL",
    room: "coding",
    kind: "sketch",
    type: "data visualization · sound",
    year: "2026",
    img: "img/projects/nuevayol.jpg",
    sketch: "gUfJClIwp",
    size: [500, 830],   // the canvas is 800 tall + the play button under it
    text: "Data turned into a party. The Empire State Building is drawn with dots, and each color stands for how many Latin Americans live in a region of the US (South, West and Northeast, with official 2023 data). The dots pulse with Bad Bunny's NUEVAYoL, which he sang at the Super Bowl halftime show. It's my way of showing how present Latinos are in the US, and how much life we bring to it.",
    how: "Pointillism plus the song's volume: louder moments make the dots grow and dim. Click the drawing to play or pause the song."
  },
  {
    title: "Salteñada",
    room: "coding",
    kind: "sketch",
    type: "game",
    year: "2026",
    img: "img/projects/saltena.jpg",
    sketch: "DoNzovs1B",
    size: "full",
    text: "A cooking game where you learn to make salteñas, the most iconic Bolivian dish (in my opinion). It's inspired by Papa's Pizzeria, which I played as a kid: orders come in at random and you have to fill four salteñas following each recipe. My little brother was my first tester, and thanks to him the tutorial got a lot better.",
    how: "Everything is drawn with p5 shapes and organized in classes, over an aguayo background in pointillism."
  },
  {
    title: "Music Producer",
    room: "coding",
    kind: "sketch",
    type: "instrument · p5.js",
    year: "2026",
    img: "img/projects/music_producer.jpg",
    sketch: "YOHXYEeWk",
    size: "full",
    code: "https://github.com/megandelvillar/Music-Producer-Project",
    text: "Build your sound, shape your art. You can play piano, drums and bass, record loops and your own voice, and watch the waves react to every note. I also connected it to an Arduino kit with four buttons, a knob and two LEDs, so it turns into a mini DJ booth.",
    how: "The DJ booth only lives on my desk for now, but you can play around with the menus here."
  },

  // =========================
  // PHOTOGRAPHY
  // =========================

  // photos are short so they go one per line. series = which tape they hang on (the series are below)
  // the small version for the tape lives in img/photos/small with the same name
  { title: "Walking on the sky", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/salar_walk.jpg", text: "When the salar has a little bit of water it turns into a mirror, so you're basically walking on the sky." },
  { title: "Last light", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/salar_sunset.jpg", text: "Sunset on the salar, the moon already out and everything reflected." },
  { title: "Ponchos on the mirror", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/salar_ponchos.jpg", text: "A group in ponchos on the flooded salar, with the 4x4s and the mountains behind." },
  { title: "Salt and mountain", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/salar_mountain.jpg", text: "The dry part of the salar. Just white salt, one mountain and a huge sky." },
  { title: "The stop", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/salar_stop.jpg", text: "A stop in the middle of the salt, with the 4x4s and a little stand." },
  { title: "Rusted window", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/old_train.jpg", text: "Looking out from an old rusted train in the altiplano." },
  { title: "Bus ride", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/bus_ride.jpg", text: "Laughing on the bus, with the green going by outside." },
  { title: "Crossing", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/bridge_crossing.jpg", text: "A hanging bridge in the middle of the forest." },
  { title: "Nobody on it", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/bridge_empty.jpg", text: "The bridge again, empty this time." },
  { title: "Two dogs", room: "photo", kind: "photo", series: "bolivia", img: "img/photos/dogs.jpg", text: "Two dogs standing by the water." },

  { title: "White daisy", room: "photo", kind: "photo", series: "plants", img: "img/photos/plant_daisy.jpg", text: "Every little dot in the middle is its own tiny flower." },
  { title: "Yellow wildflowers", room: "photo", kind: "photo", series: "plants", img: "img/photos/plant_yellow.jpg", text: "Little yellow flowers hiding in the green." },
  { title: "Red veins", room: "photo", kind: "photo", series: "plants", img: "img/photos/plant_red_leaves.jpg", text: "Dark leaves with bright red veins." },
  { title: "Two purple flowers", room: "photo", kind: "photo", series: "plants", img: "img/photos/plant_purple.jpg", text: "Two tiny purple flowers in a sea of dark leaves." },
  { title: "Flower spike", room: "photo", kind: "photo", series: "plants", img: "img/photos/plant_spike.jpg", text: "A tiny flower spike over red and green leaves." },

  { title: "The ring", room: "photo", kind: "photo", series: "cholet", img: "img/photos/cholet_ring.jpg", text: "Everyone waiting around the ring, under all the colors and lights." },
  { title: "Looking up", room: "photo", kind: "photo", series: "cholet", img: "img/photos/cholet_ceiling.jpg", text: "Chandeliers, columns and every color at once." },

  { title: "From above", room: "photo", kind: "photo", series: "khofisuyo", img: "img/photos/cafe_top.jpg", text: "Chocolate drizzle, a little dusting on top and a black mug." },
  { title: "Warm lights", room: "photo", kind: "photo", series: "khofisuyo", img: "img/photos/cafe_side.jpg", text: "The same drink, with the lights of the coffee shop behind it." },

  { title: "Rehearsal", room: "photo", kind: "photo", series: "music", img: "img/photos/strings_rehearsal.jpg", text: "Strings and sax at rehearsal." },
  { title: "Choir and strings", room: "photo", kind: "photo", series: "music", img: "img/photos/choir_and_strings.jpg", text: "The singers in front, the violins behind the music stands." },
  { title: "Drums", room: "photo", kind: "photo", series: "music", img: "img/photos/drums.jpg", text: "A very happy drummer behind the cymbals." },
  { title: "Pink light", room: "photo", kind: "photo", series: "music", img: "img/photos/guitar_pink.jpg", text: "Guitar on stage under pink light." },
  { title: "Vocals", room: "photo", kind: "photo", series: "music", img: "img/photos/vocals.jpg", text: "Singing on stage." },
  { title: "Pink light again", room: "photo", kind: "photo", series: "music", img: "img/photos/guitar_again.jpg", text: "Another one of the guitar on stage." },
  { title: "Drums and bass", room: "photo", kind: "photo", series: "music", img: "img/photos/drums_and_bass.jpg", text: "Drums and bass on stage." },
  { title: "Trio", room: "photo", kind: "photo", series: "music", img: "img/photos/trio.jpg", text: "A string trio playing." },

  // the first three are a triptych: the bed, and then you controlling your dream
  { title: "The room", room: "photo", kind: "photo", series: "lucid", img: "img/photos/lucid_dreams.jpg", text: "For my IB project: what it feels like to have a lucid dream and be able to shape it. Part 1 of the triptych." },
  { title: "Reaching in", room: "photo", kind: "photo", series: "lucid", img: "img/photos/lucid_hand_open.jpg", text: "Part 2 of the triptych: you, starting to control your dream." },
  { title: "Holding the strings", room: "photo", kind: "photo", series: "lucid", img: "img/photos/lucid_hand_strings.jpg", text: "Part 3 of the triptych: the dream is yours to move now." },
  { title: "Pulled", room: "photo", kind: "photo", series: "lucid", img: "img/photos/portrait_1.jpg", text: "" },
  { title: "Eyes closed", room: "photo", kind: "photo", series: "lucid", img: "img/photos/portrait_2.jpg", text: "" },
  { title: "Dragged", room: "photo", kind: "photo", series: "lucid", special: true, img: "img/photos/portrait_3.jpg", text: "" },

  // =========================
  // GRAPHIC DESIGN
  // =========================

  // one per line too. series = which clothes rack they hang on (the racks are below)
  // the small version lives in img/design/small with the same name
  { title: "Uyuni", room: "design", kind: "design", series: "clothes", favorite: true, img: "img/design/hoodie_uyuni.jpg", text: "My favorite one. Everything on it is drawn by hand in Procreate on my iPad." },
  { title: "If not now, when?", room: "design", kind: "design", series: "clothes", img: "img/design/hoodie_heart_back.jpg", text: "Hoodie back with a hand drawn heart." },
  { title: "Seniors' 25 receipt", room: "design", kind: "design", series: "clothes", img: "img/design/hoodie_disco_ball.jpg", text: "A disco ball and a receipt of everything senior year was going to be. APODO is where each person's nickname goes." },
  { title: "Seniors 2024", room: "design", kind: "design", series: "clothes", img: "img/design/hoodie_seniors2024_back.jpg", text: "Hoodie back, with \"our time is now\" written over it." },
  { title: "Seniors 25", room: "design", kind: "design", series: "clothes", img: "img/design/hoodie_seniors25_front.jpg", text: "A small bubble letter logo for the front." },
  { title: "Little sun", room: "design", kind: "design", series: "clothes", img: "img/design/hoodie_sun_front.jpg", text: "A little sun on the chest." },
  { title: "Twenty four", room: "design", kind: "design", series: "clothes", img: "img/design/hood_twenty_four.jpg", text: "Seniors twenty four, printed on the hood." },
  { title: "Green tee, front", room: "design", kind: "design", series: "clothes", img: "img/design/tee_green_front.jpg", text: "A small print on the chest: LPZ 2024, seniors, if not now, when?" },
  { title: "Green tee, back", room: "design", kind: "design", series: "clothes", img: "img/design/tee_green_back.jpg", text: "Melting smileys, and the nickname under them." },
  { title: "Class of 2024 cap", room: "design", kind: "design", series: "clothes", img: "img/design/cap_class_of_2024.jpg", text: "With a smiley inside the zero." },

  { title: "The Uyuni drawing", room: "design", kind: "design", series: "artwork", favorite: true, img: "img/design/uyuni_drawing.jpg", text: "The whole drawing for the Uyuni hoodie, all by hand in Procreate: a llama, the 4x4, a flamingo, a cactus and a few inside jokes." },
  { title: "Heart sketch", room: "design", kind: "design", series: "artwork", img: "img/design/heart_sketch.jpg", text: "The sketch for the \"if not now, when?\" hoodie." },
  { title: "Seniors poster", room: "design", kind: "design", series: "artwork", img: "img/design/seniors_poster.jpg", text: "Black and green, with a grid tunnel and a heartbeat." },
  { title: "Our time is now", room: "design", kind: "design", series: "artwork", img: "img/design/our_time_is_now.jpg", text: "Black and white, with boxes full of wavy lines." },
  { title: "Home is where the heart is", room: "design", kind: "design", series: "artwork", img: "img/design/our_time_green.jpg", text: "The green version, with the date: 14/12/24." },
  { title: "Seniors 2024 sketch", room: "design", kind: "design", series: "artwork", img: "img/design/seniors2024_our_time.jpg", text: "Outlined letters with \"our time is now\" written over them in red." },
  { title: "Seniors 25 lettering", room: "design", kind: "design", series: "artwork", img: "img/design/seniors25_lettering.jpg", text: "Scribbled lettering in three blues." },
  { title: "Sinderatium", room: "design", kind: "design", series: "artwork", img: "img/design/sinderatium_logo.jpg", text: "The round logo from the Caporales 2024 poster (it's on the poster boards too)." },

  // =========================
  // POSTERS
  // =========================

  // these don't hang, they get pinned on cork boards (that's why kind is "poster")
  // series = which board, the boards are in posterSeries below
  // the small version lives in img/design/small too
  { title: "Record your next EP", room: "design", kind: "poster", series: "music", img: "img/design/poster_gazelien_ep.jpg", text: "A call for NYUAD musicians and bands to record an EP with Gazelien Records. Lots of halftone dots, like an old newspaper print." },
  { title: "Music, education & society", room: "design", kind: "poster", series: "music", img: "img/design/poster_music_education.jpg", text: "For a special topics music course in spring 2026." },
  { title: "Woodwind evening", room: "design", kind: "poster", series: "music", img: "img/design/poster_woodwind_evening.jpg", text: "The first recital of fall 2025, all flutes." },
  { title: "Voice evening (birds)", room: "design", kind: "poster", series: "music", img: "img/design/poster_voice_evening_birds.jpg", text: "For the voice recital, with two little birds singing. I made two versions of this one." },
  { title: "Voice evening (mic)", room: "design", kind: "poster", series: "music", img: "img/design/poster_voice_evening_mic.jpg", text: "The other version, with a mic instead of the birds." },

  { title: "Caporales 2024", room: "design", kind: "poster", series: "senior", img: "img/design/poster_caporales.jpg", text: "For Caporales 2024 at my school, with the Sinderatium logo on top." },
  { title: "Buy your Valentine", room: "design", kind: "poster", series: "senior", img: "img/design/poster_buy_your_valentine.jpg", text: "The Valentine's menu: a card with a chocolate, roses and even a serenade. The crochet rose sold out." },
  { title: "Valentine's chocolates", room: "design", kind: "poster", series: "senior", img: "img/design/poster_valentines_chocolate.jpg", text: "Heart chocolates, three per card. The little line at the bottom says they give you better chances with your crush ;)" },
  { title: "Valentine's cards", room: "design", kind: "poster", series: "senior", img: "img/design/valentine_cards.jpg", text: "The cards I designed for Valentine's: a match, a queen of hearts, a multiple choice and the heart lettering." },
  { title: "Happy Easter", room: "design", kind: "poster", series: "senior", img: "img/design/poster_happy_easter.jpg", text: "The Easter menu, with the egg and bunny cards I designed." },
  { title: "Easter bunny", room: "design", kind: "poster", series: "senior", img: "img/design/poster_easter_bunny.jpg", text: "Another version of the Easter menu, with a bunny peeking up from the bottom." },

  { title: "CAT watches", room: "design", kind: "poster", series: "brands", img: "img/design/banner_cat_watches.jpg", text: "A banner for CAT watches at Duty Free Concept." },
  { title: "Vitamins", room: "design", kind: "poster", series: "brands", img: "img/design/poster_vitamins.jpg", text: "A poster to promote a vitamin pack: zinc, omega 3, vitamin C, D3 and black elderberry." },
  { title: "Emerge", room: "design", kind: "poster", series: "brands", img: "img/design/poster_emerge.jpg", link: "https://www.instagram.com/emergetechclub/", text: "Emerge was an international tech club I was part of, and I was its graphic designer. This one was to get people to sign up." },
  { title: "The Weeknd", room: "design", kind: "poster", series: "brands", img: "img/design/poster_the_weeknd.jpg", text: "Just practice: a poster for The Weeknd's After Hours til Dawn tour." },
];

// =========================
// SERIES (tapes, racks and boards)
// =========================

// name is the label on the card at the start, blurb is the text under it

// each series is its own tape in the photo room, in this order
const photoSeries = {
  bolivia:   { name: "places · bolivia",       blurb: "Places in Bolivia, from the Salar de Uyuni to the forest." },
  plants:    { name: "plants · bolivia",       blurb: "Plants were one of my passions back in Bolivia: the biodiversity is huge, and I was taking Environmental Systems in the IB. I took these as stock photos for pages about the plants of Bolivia." },
  cholet:    { name: "cholet · bolivia",       blurb: "Inside a cholet, the colorful buildings in Bolivia. This one has a wrestling ring in the middle." },
  khofisuyo: { name: "khofisuyo · coffee shop", blurb: "Product photos for Khofisuyo, a coffee shop in Bolivia where I worked." },
  music:     { name: "music program · nyuad",  blurb: "Photos I took for the NYUAD music program, from rehearsals to the stage." },
  lucid:     { name: "lucid dreams",           blurb: "A triptych about what it feels like to have a lucid dream and control it, and a guy getting dragged through one." }
};

// each series is its own clothes rack in the design stall, in this order
// (posters don't go here, they have their own boards in posterSeries)
const designSeries = {
  clothes: { name: "senior merch · the clothes", blurb: "All the merch I designed for my senior class at my school in Bolivia. This is how I started designing clothes (well, more like the prints on them), and in the end we actually made a bunch of these." },
  artwork: { name: "senior merch · the artwork", blurb: "The sketches and prints behind them. My favorite is the Uyuni one: I drew everything by hand in Procreate on my iPad." }
};

// each series is its own cork board in the back of the design stall, in this order
const posterSeries = {
  music:  { name: "music program · nyuad",      blurb: "Posters I made for the NYUAD music program: recitals, a course and a call for bands." },
  senior: { name: "senior year · events",       blurb: "Posters for the stuff my senior class sold and the events we did, plus the cards I designed for Valentine's and Easter." },
  brands: { name: "brands, clubs and practice", blurb: "Ads for brands, posters for Emerge (the tech club where I was the graphic designer) and one just for practice." }
};

// =========================
// ROOMS
// =========================

// the rooms of the garage (the stalls)
// page: null means i'm still setting that one up (it shows a "back in 5 min" sign)
const rooms = {
  websites: { name: "websites",        page: "websites.html", blurb: "Things I built for the browser." },
  photo:    { name: "photography",     page: "photo.html",    blurb: "My photos on a mixtape." },
  coding:   { name: "creative coding", page: "coding.html",   blurb: "Sketches you can actually play with, all made in p5.js." },
  design:   { name: "graphic design",  page: "design.html",   blurb: "Prints, merch and other things I designed." }
};

// =========================
// LINKS
// =========================

// the full screen version of the sketch, this is the one that goes inside the tv
function sketchUrl(p) {
  return "https://editor.p5js.org/megandelvillar/full/" + p.sketch;
}

// the link to see the code
function codeUrl(p) {
  // some projects have their code somewhere else (like github), if not it's the p5 editor
  // || means "use p.code, or if it doesn't have one use the other thing"
  return p.code || "https://editor.p5js.org/megandelvillar/sketches/" + p.sketch;
}

// =========================
// TVS
// =========================

// three real tvs. the screen in the png is see through, so the project goes
// behind it. "screen" is where the hole is, in % of the png (left, top, width, height)
const tvs = [
  { name: 'wood', ratio: 900 / 772,  screen: [11.03, 26.44, 57.76, 51.31] },
  { name: 'red',  ratio: 900 / 870,  screen: [12.69, 32.71, 56.09, 46.77] },
  { name: 'vhs',  ratio: 900 / 1095, screen: [14.37, 8.56, 71.04, 44.26] }
];

// makes the html for a tv. lines = true uses the version with scanlines
// inside = whatever goes on the screen (an image, a video or the sketch)
function tvHtml(tv, inside, lines) {
  const s = tv.screen; // just so the line below isn't super long
  const file = 'img/objects/tv_' + tv.name + (lines ? '_lines' : '') + '.webp';
  return `
    <div class="real-tv">
      <div class="tv-screen" style="left:${s[0]}%; top:${s[1]}%; width:${s[2]}%; height:${s[3]}%;">${inside}</div>
      <img class="tv-frame" src="${file}" alt="">
    </div>`;
}

// =========================
// INFO LINE
// =========================

// the little line on top of the popup text: "type · year",
// or the series name for photos, designs and posters because they don't have a year
function infoLine(p) {
  if (p.kind === 'photo') return photoSeries[p.series].name;
  if (p.kind === 'design') return designSeries[p.series].name;
  if (p.kind === 'poster') return posterSeries[p.series].name;
  return p.type + ' · ' + p.year;
}
