// all my projects live here!!
// to add a new one just copy a block and change the stuff
//
// room:     which room of the garage it goes in (the rooms are at the bottom)
// kind:     how it opens in the popup
//             "video"   plays inside the old film camera
//             "website" shows a screenshot on the tv + a link
//             "sketch"  runs the real p5 sketch inside the tv so people can play with it
// commsLab: true if i made it for Communications Lab
// text:     what it is, short. how: how i made it (optional)

const projects = [

  // ~~ comms lab stuff ~~
  {
    title: "The Heist",
    room: "videos",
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
];

// the rooms of the garage
// page: null means i'm still setting that room up
const rooms = {
  coding:   { name: "creative coding", page: "coding.html",   blurb: "Sketches you can actually play with. Made in p5.js, and one of them with an Arduino." },
  websites: { name: "websites",        page: "websites.html", blurb: "Things I built for the browser." },
  videos:   { name: "videos",          page: "videos.html",   blurb: "Stories told with a camera, watched through an old one." },
  design:   { name: "graphic design",  page: null,            blurb: "" },
  photo:    { name: "photography",     page: null,            blurb: "" }
};

// links to the p5 editor
function sketchUrl(p) {
  return "https://editor.p5js.org/megandelvillar/full/" + p.sketch;
}

function codeUrl(p) {
  // some projects have their code somewhere else (like github)
  return p.code || "https://editor.p5js.org/megandelvillar/sketches/" + p.sketch;
}
