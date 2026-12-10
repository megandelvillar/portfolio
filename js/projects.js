// all my projects live here!!
// to add a new one just copy a block and change the stuff
//
// room:     which room of the garage it goes in (the rooms are at the bottom)
// kind:     how it opens in the popup
//             "video"   plays inside the old film camera
//             "website" shows a screenshot on the tv + a link
//             "sketch"  runs the real p5 sketch inside the tv so people can play with it
//             "photo"   a big print (photos go in room: "photo" and get taped on the cassette tape)
// commsLab: true if i made it for Communications Lab (they show up in new arrivals)
// special:  true if it's one of my favorites (they show up in special finds)
// text:     what it is, short. how: how i made it (optional)

const projects = [

  // ~~ comms lab stuff ~~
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

  // ~~ p5.js sketches ~~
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

  // ~~ photography ~~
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
];

// each series is its own tape in the photo room, in this order
const photoSeries = {
  bolivia:   { name: "places · bolivia",       blurb: "Places in Bolivia, from the Salar de Uyuni to the forest." },
  plants:    { name: "plants · bolivia",       blurb: "Plants were one of my passions back in Bolivia: the biodiversity is huge, and I was taking Environmental Systems in the IB. I took these as stock photos for pages about the plants of Bolivia." },
  cholet:    { name: "cholet · bolivia",       blurb: "Inside a cholet, the colorful buildings in Bolivia. This one has a wrestling ring in the middle." },
  khofisuyo: { name: "khofisuyo · coffee shop", blurb: "Product photos for Khofisuyo, a coffee shop in Bolivia where I worked." },
  music:     { name: "music program · nyuad",  blurb: "Photos I took for the NYUAD music program, from rehearsals to the stage." },
  lucid:     { name: "lucid dreams",           blurb: "A triptych about what it feels like to have a lucid dream and control it, and a guy getting dragged through one." }
};

// the rooms of the garage (the stalls)
// page: null means i'm still setting that one up
const rooms = {
  websites: { name: "websites",        page: "websites.html", blurb: "Things I built for the browser." },
  photo:    { name: "photography",     page: "photo.html",    blurb: "My photos on a mixtape." },
  coding:   { name: "creative coding", page: "coding.html",   blurb: "Sketches you can actually play with, all made in p5.js." },
  design:   { name: "graphic design",  page: null,            blurb: "" }
};

// links to the p5 editor
function sketchUrl(p) {
  return "https://editor.p5js.org/megandelvillar/full/" + p.sketch;
}

function codeUrl(p) {
  // some projects have their code somewhere else (like github)
  return p.code || "https://editor.p5js.org/megandelvillar/sketches/" + p.sketch;
}

// ~~ the tvs ~~
// three real tvs. the screen in the png is see through, so the project goes
// behind it. "screen" is where the hole is, in % of the png (left, top, width, height)
const tvs = [
  { name: 'wood', ratio: 900 / 772,  screen: [11.03, 26.44, 57.76, 51.31] },
  { name: 'red',  ratio: 900 / 870,  screen: [12.69, 32.71, 56.09, 46.77] },
  { name: 'vhs',  ratio: 900 / 1095, screen: [14.37, 8.56, 71.04, 44.26] }
];

// makes the html for a tv. lines = true uses the version with scanlines
function tvHtml(tv, inside, lines) {
  const s = tv.screen;
  const file = 'img/objects/tv_' + tv.name + (lines ? '_lines' : '') + '.webp';
  return `
    <div class="real-tv">
      <div class="tv-screen" style="left:${s[0]}%; top:${s[1]}%; width:${s[2]}%; height:${s[3]}%;">${inside}</div>
      <img class="tv-frame" src="${file}" alt="">
    </div>`;
}

// the little info line: "type · year", or the series for photos
function infoLine(p) {
  if (p.kind === 'photo') return photoSeries[p.series].name;
  return p.type + ' · ' + p.year;
}
