/*
  Everything the app shows comes from this list.

  Add a topic:   make its file, then add ONE line to that subject's "topics".
  Add a subject: copy the Spanish block below, paste it after it, and change it.

  A subject can also have `links` (Moodle course, school book) shown on its page:
    { kind: "kurs" | "buch", name, sub, url }

  A topic is either
    - a flashcard/quiz file:  file: "subjects/<subject>/<name>.js"  (see README.md)
    - a saved study page:     page: "subjects/<subject>/pages/<name>.html"
  Topics with the same "group" are listed together under that heading.
  "short" (optional) is what the topic's tile shows, e.g. a unit number.
*/
window.SUBJECTS = [
  {
    id: "spanisch",          // used in the web address: …/#/spanisch
    name: "Spanisch",
    short: "Es",             // two letters on the subject's tile
    color: "#D46A6A",        // the subject's colour
    blurb: "Grammatik und Vokabeln aus Alegría 1 und 2",
    links: [
      { kind: "buch", name: "Alegría 1", sub: "Libro + Cuaderno auf digi4school", url: "https://digi4school.at/ebook/25s7dqsfed9h" },
    ],
    topics: [
      { id: "grammatik", group: "Deine Trainer", name: "Grammatik-Training", blurb: "15 Themen: Lernen, Üben, Prüfung, Generator, E-Mail", page: "subjects/spanish/pages/grammatik-training.html" },
      { id: "vokabeltrainer", group: "Deine Trainer", name: "Vokabeltrainer", blurb: "Alle Wörter mit Tippen, Anhören und Fehlerliste", page: "subjects/spanish/pages/vokabeltrainer.html" },

      { id: "a1-u1", short: "1", group: "Vokabeln · Alegría 1", name: "Unidad 1", blurb: "Hola, ¿qué tal?", file: "subjects/spanish/vokabeln/a1-u1.js" },
      { id: "a1-u2", short: "2", group: "Vokabeln · Alegría 1", name: "Unidad 2", blurb: "Schule & Klasse", file: "subjects/spanish/vokabeln/a1-u2.js" },
      { id: "a1-u3", short: "3", group: "Vokabeln · Alegría 1", name: "Unidad 3", blurb: "¡Vamos de tapas!", file: "subjects/spanish/vokabeln/a1-u3.js" },
      { id: "a1-u4", short: "4", group: "Vokabeln · Alegría 1", name: "Unidad 4", blurb: "Esta es mi familia", file: "subjects/spanish/vokabeln/a1-u4.js" },
      { id: "a1-u5", short: "5", group: "Vokabeln · Alegría 1", name: "Unidad 5", blurb: "En mi tiempo libre", file: "subjects/spanish/vokabeln/a1-u5.js" },
      { id: "a1-u6", short: "6", group: "Vokabeln · Alegría 1", name: "Unidad 6", blurb: "Un día en mi vida", file: "subjects/spanish/vokabeln/a1-u6.js" },
      { id: "a1-u7", short: "7", group: "Vokabeln · Alegría 1", name: "Unidad 7", blurb: "En mi ciudad o pueblo", file: "subjects/spanish/vokabeln/a1-u7.js" },
      { id: "a1-u8", short: "8", group: "Vokabeln · Alegría 1", name: "Unidad 8", blurb: "¡A comer!", file: "subjects/spanish/vokabeln/a1-u8.js" },
      { id: "a1-u9", short: "9", group: "Vokabeln · Alegría 1", name: "Unidad 9", blurb: "Est@s son mis amig@s", file: "subjects/spanish/vokabeln/a1-u9.js" },
      { id: "a1-u10", short: "10", group: "Vokabeln · Alegría 1", name: "Unidad 10", blurb: "Así vivimos", file: "subjects/spanish/vokabeln/a1-u10.js" },
      { id: "a2-u1", short: "1", group: "Vokabeln · Alegría 2", name: "Unidad 1", blurb: "¿Qué hacemos?", file: "subjects/spanish/vokabeln/a2-u1.js" },
      { id: "a2-u2", short: "2", group: "Vokabeln · Alegría 2", name: "Unidad 2", blurb: "De viaje", file: "subjects/spanish/vokabeln/a2-u2.js" },
    ],
  },
  {
    id: "geschichte",
    name: "Geschichte",
    short: "Ge",
    color: "#6F8FB3",
    blurb: "Die frühe Neuzeit: Stoff aus Zeitbilder 5/6",
    links: [
      { kind: "kurs", name: "Moodle-Kurs Geschichte 6A", sub: "eduvidual, SJ 26/27", url: "https://www.eduvidual.at/course/view.php?id=231646" },
      { kind: "buch", name: "Zeitbilder 5/6", sub: "Schulbuch auf digi4school", url: "https://digi4school.at/ebook/25s0daf5rrpx" },
    ],
    topics: [
      { id: "trainer", group: "Trainer", name: "Geschichte-Trainer", blurb: "Prüfungsfragen, Zuordnen, Zeitleiste und Lückentexte", page: "subjects/geschichte/pages/geschichte-trainer.html" },
      { id: "doomscrollen", group: "Trainer", name: "Geschichte doomscrollen", blurb: "5 kurze Videos auf Instagram, genau zu unserem Stoff", page: "subjects/geschichte/pages/doomscrollen.html" },

      { id: "humanismus", short: "1", group: "Stoffgebiete · Frühe Neuzeit", name: "Humanismus und Renaissance", blurb: "ZB S. 112–115", file: "subjects/geschichte/humanismus.js" },
      { id: "fruehkapitalismus", short: "2", group: "Stoffgebiete · Frühe Neuzeit", name: "Frühkapitalismus", blurb: "ZB S. 118–119", file: "subjects/geschichte/fruehkapitalismus.js" },
      { id: "reformation", short: "3", group: "Stoffgebiete · Frühe Neuzeit", name: "Reformation und Gegenreformation", blurb: "ZB S. 122–123 und 128–131", file: "subjects/geschichte/reformation.js" },
      { id: "entdeckungen", short: "4", group: "Stoffgebiete · Frühe Neuzeit", name: "Zeitalter der Entdeckungen", blurb: "ZB S. 164–166", file: "subjects/geschichte/entdeckungen.js" },
      { id: "bauernkriege", short: "5", group: "Stoffgebiete · Frühe Neuzeit", name: "Die Bauernkriege", blurb: "ZB S. 124–125", file: "subjects/geschichte/bauernkriege.js" },
      { id: "dreissigjaehriger-krieg", short: "6", group: "Stoffgebiete · Frühe Neuzeit", name: "Der Dreißigjährige Krieg", blurb: "ZB S. 132–133", file: "subjects/geschichte/dreissigjaehriger-krieg.js" },

      { id: "jahreszahlen", group: "Überblick", name: "Jahreszahlen", blurb: "Alle wichtigen Daten von 1309 bis 1781", file: "subjects/geschichte/jahreszahlen.js" },
    ],
  },
  {
    id: "biologie",
    name: "Biologie",
    short: "Bi",
    color: "#7E9F7A",
    blurb: "Neurobiologie: Nervenzelle, Erregung, Synapse und Auge",
    links: [
      { kind: "kurs", name: "Moodle-Kurs Biologie 6A", sub: "eduvidual, SJ 26/27", url: "https://www.eduvidual.at/course/view.php?id=228297" },
    ],
    topics: [
      { id: "trainer", group: "Trainer", name: "Biologie-Trainer", blurb: "Prüfungsfragen, Zuordnen, Abläufe und Lückentexte", page: "subjects/biologie/pages/biologie-trainer.html" },
      { id: "doomscrollen", group: "Trainer", name: "Biologie doomscrollen", blurb: "5 kurze Videos zum Teststoff, zum Durchwischen", page: "subjects/biologie/pages/doomscrollen.html" },

      { id: "nervenzelle", short: "1", group: "Neurobiologie · Test 25. 11.", name: "Reiz und Nervenzelle", blurb: "Reiz-Reaktions-Kette, Neuron, Nerven", file: "subjects/biologie/nervenzelle.js" },
      { id: "erregung", short: "2", group: "Neurobiologie · Test 25. 11.", name: "Ruhe- und Aktionspotenzial", blurb: "Ionen, Pumpe, Ablauf, saltatorisch", file: "subjects/biologie/erregung.js" },
      { id: "synapse", short: "3", group: "Neurobiologie · Test 25. 11.", name: "Synapse, Gifte und MS", blurb: "Transmitter, Krampf oder Lähmung, Multiple Sklerose", file: "subjects/biologie/synapse.js" },
      { id: "auge", short: "4", group: "Neurobiologie · Test 25. 11.", name: "Auge und Farbsehen", blurb: "Aufbau, Netzhaut, Stäbchen und Zapfen", file: "subjects/biologie/auge.js" },
    ],
  },
  {
    id: "mathe",
    name: "Mathematik",
    short: "Ma",
    color: "#7F74AA",
    blurb: "1. SA: Potenzen, Ungleichungen, Funktionen, Folgen",
    links: [
      { kind: "kurs", name: "Moodle-Kurs Mathematik 6A", sub: "eduvidual, SJ 26/27", url: "https://www.eduvidual.at/course/view.php?id=232677" },
      { kind: "buch", name: "Lösungswege 6", sub: "Schulbuch auf digi4school", url: "https://digi4school.at/ebook/26s0d9wgmnak" },
    ],
    topics: [
      { id: "sa-trainer", group: "Trainer", name: "Mathe-SA-Trainer", blurb: "Kann ich alles? Musterbeispiele und Probe-SA zu Kap. 1, 3, 4, 5, 8", page: "subjects/mathe/pages/sa-trainer.html" },
      { id: "formelbuch", group: "Trainer", name: "Formelbuch", blurb: "Alle Formeln für die SA, auch die aus früheren Jahren – zum Nachlesen und Abfragen", page: "subjects/mathe/pages/formelbuch.html" },
    ],
  },
  {
    id: "musik",
    name: "Musik",
    short: "Mu",
    color: "#A87C8C",
    blurb: "Pop und Rock, Filmmusik und der Walkürenritt im Film",
    topics: [
      { id: "trainer", group: "Trainer", name: "Musik-Trainer", blurb: "Prüfungsfragen, Zuordnen, Abläufe und Lückentexte", page: "subjects/musik/pages/musik-trainer.html" },
      { id: "doomscrollen", group: "Trainer", name: "Musik doomscrollen", blurb: "5 kurze Videos zum Teststoff, zum Durchwischen", page: "subjects/musik/pages/doomscrollen.html" },

      { id: "popmusik", short: "1", group: "Test 1", name: "Pop und Rock", blurb: "Merkmale, Band, Leadsheet, Songaufbau", file: "subjects/musik/popmusik.js" },
      { id: "filmmusik", short: "2", group: "Test 1", name: "Techniken der Filmmusik", blurb: "Mickey-Mousing, Underscoring, Leitmotiv", file: "subjects/musik/filmmusik.js" },
      { id: "geschichte-filmmusik", short: "3", group: "Test 1", name: "Geschichte der Filmmusik", blurb: "Vom Kinematographen zum Tonfilm", file: "subjects/musik/geschichte-filmmusik.js" },
      { id: "walkuerenritt", short: "4", group: "Test 1", name: "Der Walkürenritt im Film", blurb: "Musikzitat, Apocalypse Now, Mein Name ist Nobody", file: "subjects/musik/walkuerenritt.js" },
    ],
  },
  {
    id: "latein",
    name: "Latein",
    short: "La",
    color: "#5B9A9E",
    blurb: "Catull: carmina 3, 5, 8, 70 und 83",
    links: [
      { kind: "kurs", name: "Moodle-Kurs Latein 6ab", sub: "eduvidual, SJ 26/27", url: "https://www.eduvidual.at/course/view.php?id=227745" },
      { kind: "buch", name: "Medias in res! L6 3–4", sub: "E-Book auf scook (Veritas)", url: "https://www.scook.at/produkt/7ea4154a-6214-4e26-9b2b-0c818b21641f" },
    ],
    topics: [
      { id: "catull-trainer", group: "Trainer", name: "Catull-Trainer", blurb: "Text lesen, Textstellen übersetzen, Formen bestimmen", page: "subjects/latein/pages/catull-trainer.html" },

      { id: "c3", short: "3", group: "Catull · carmina", name: "Carmen 3", blurb: "Lugete, o Veneres (der tote Spatz)", file: "subjects/latein/catull-3.js" },
      { id: "c5", short: "5", group: "Catull · carmina", name: "Carmen 5", blurb: "Vivamus, mea Lesbia (tausend Küsse)", file: "subjects/latein/catull-5.js" },
      { id: "c8", short: "8", group: "Catull · carmina", name: "Carmen 8", blurb: "Miser Catulle (obdura!)", file: "subjects/latein/catull-8.js" },
      { id: "c70", short: "70", group: "Catull · carmina", name: "Carmen 70", blurb: "Nulli se dicit (in Wind und Wasser)", file: "subjects/latein/catull-70.js" },
      { id: "c83", short: "83", group: "Catull · carmina", name: "Carmen 83", blurb: "Lesbia mi praesente viro", file: "subjects/latein/catull-83.js" },

      { id: "catull-grundwissen", group: "Überblick", name: "Catull: Grundwissen", blurb: "Leben, Lesbia, Versmaße, Stilmittel", file: "subjects/latein/catull-grundwissen.js" },
    ],
  },
];

// The "Ideen" box on the start screen e-mails each suggestion to this address (via formsubmit.co).
window.IDEAS_MAIL = "peteboyg@icloud.com";

// Shown at the bottom of the start screen.
window.SITE_OWNER = { name: "Peter Gökler", mail: "goekler.pet@gymschlierbach.at" };
window.QUICKLINKS = [
  { name: "Moodle", url: "https://www.eduvidual.at/my/courses.php" },
  { name: "digi4school", url: "https://digi4school.at/" },
  { name: "WebUntis", url: "https://gym-schlierbach.webuntis.com/WebUntis/#/basic/login" },
  { name: "Schulwebsite", url: "https://www.gymschlierbach.eduhi.at/" },
  { name: "PerLe", url: "https://www.gym-schlierbach.eduhi.at/PerLe/" },
];
