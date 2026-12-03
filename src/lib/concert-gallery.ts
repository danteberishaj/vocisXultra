import type { Locale } from "@/lib/locales";

/**
 * Harmonium 1897 — the concert gallery, in one place.
 *
 * Everything the gallery page and the live presentation show comes from this
 * file: how long each photograph stays up, which photographs appear, in what
 * order, and what they say. Both modes read the same list.
 *
 * ── To change the timing ──
 *   Edit SECONDS_PER_PHOTO. 36 photographs × 100 s ≈ 60 minutes.
 *
 * ── To reorder ──
 *   Move an entry up or down in `galleryPhotos`. Nothing else changes.
 *
 * ── To add or replace a photograph ──
 *   1. Put the original JPG in `public/images/concerts/upcoming concert/`
 *      with a number at the end of its name (e.g. `photo37.JPG`).
 *   2. Run `node scripts/prepare-gallery.mjs` — it writes the web copy
 *      `public/images/concerts/harmonium-1897/photo-37.webp`.
 *   3. Add an entry below with `photo(37)`, its alt text, and (optionally)
 *      a caption.
 *
 * ── To remove one ──
 *   Delete its entry. The web copy can stay or be deleted; it is only shown
 *   if it is listed here.
 *
 * Captions are optional: `title` alone, `title` + `text`, or neither. Keep
 * them short — during the concert they sit quietly under the music.
 * The alt text describes each photograph for people who cannot see it.
 */

/** How long each photograph stays on screen, in seconds. */
export const SECONDS_PER_PHOTO = 100;

type Localized = Record<Locale, string>;

export type GalleryPhoto = {
  src: string;
  alt: Localized;
  title?: Localized;
  text?: Localized;
};

/** A photograph with its text resolved to one language. */
export type LocalizedPhoto = {
  src: string;
  alt: string;
  title?: string;
  text?: string;
};

const photo = (n: number) =>
  `/images/concerts/harmonium-1897/photo-${String(n).padStart(2, "0")}.webp`;

/**
 * The order is deliberate: near-identical shots are spread far apart, and
 * the sequence opens and closes on the whole instrument.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: photo(4),
    alt: {
      en: "The 1897 harmonium in a bare room, its lid raised beneath the brass dedication plate",
      sq: "Harmoniumi i vitit 1897 në një dhomë të zbrazët, me kapakun e ngritur nën pllakën prej tunxhi të përkushtimit",
      de: "Das Harmonium von 1897 in einem kahlen Raum, der Deckel aufgeklappt unter der messingnen Widmungstafel",
    },
    title: { en: "Harmonium, 1897", sq: "Harmoniumi, 1897", de: "Harmonium, 1897" },
    text: {
      en: "A royal gift to Prizren.",
      sq: "Një dhuratë mbretërore për Prizrenin.",
      de: "Ein königliches Geschenk an Prizren.",
    },
  },
  {
    src: photo(34),
    alt: {
      en: "Close-up of the brass dedication plate, inscribed in old Albanian and dated 1897",
      sq: "Pllaka prej tunxhi e përkushtimit nga afër, e shkruar në shqipen e vjetër dhe me vitin 1897",
      de: "Nahaufnahme der messingnen Widmungstafel, beschriftet in altem Albanisch und datiert auf 1897",
    },
    title: { en: "The dedication", sq: "Përkushtimi", de: "Die Widmung" },
    text: {
      en: "A brass plate bearing the year 1897.",
      sq: "Një pllakë tunxhi me vitin 1897.",
      de: "Eine Messingtafel mit der Jahreszahl 1897.",
    },
  },
  {
    src: photo(5),
    alt: {
      en: "Close-up of the row of round stop knobs above the yellowed keys",
      sq: "Rreshti i dorezave të rrumbullakëta të regjistrave mbi tastet e zverdhura, nga afër",
      de: "Nahaufnahme der Reihe runder Registerknöpfe über den vergilbten Tasten",
    },
  },
  {
    src: photo(2),
    alt: {
      en: "A man in a dark coat standing behind the harmonium, his hands resting on its case",
      sq: "Një burrë me pallto të errët qëndron pas harmoniumit, me duart mbi kutinë e tij",
      de: "Ein Mann in dunklem Mantel steht hinter dem Harmonium, die Hände auf dem Gehäuse",
    },
  },
  {
    src: photo(8),
    alt: {
      en: "The harmonium's inner mechanism: rows of narrow wooden parts, softly out of focus",
      sq: "Mekanizmi i brendshëm i harmoniumit: rreshta pjesësh të ngushta prej druri, lehtësisht jashtë fokusit",
      de: "Die innere Mechanik des Harmoniums: Reihen schmaler Holzteile, sanft unscharf",
    },
    title: { en: "Inside the instrument", sq: "Brenda instrumentit", de: "Im Inneren des Instruments" },
  },
  {
    src: photo(22),
    alt: {
      en: "The keyboard and stops seen at a steep angle, the inner workings open beside them",
      sq: "Tastiera dhe regjistrat të parë nga një kënd i pjerrët, me mekanizmin e hapur pranë tyre",
      de: "Klaviatur und Register in steilem Winkel, daneben das geöffnete Innenleben",
    },
  },
  {
    src: photo(16),
    alt: {
      en: "Worn wood, blue felt and two round openings inside the instrument",
      sq: "Dru i konsumuar, shajak i kaltër dhe dy hapje të rrumbullakëta brenda instrumentit",
      de: "Abgenutztes Holz, blauer Filz und zwei runde Öffnungen im Inneren des Instruments",
    },
    title: { en: "Wood, felt and time", sq: "Dru, shajak dhe kohë", de: "Holz, Filz und Zeit" },
  },
  {
    src: photo(31),
    alt: {
      en: "Front view of the keyboard and stops, with the dedication plate and the maker's label above",
      sq: "Pamje ballore e tastierës dhe e regjistrave, me pllakën e përkushtimit dhe etiketën e prodhuesit sipër",
      de: "Frontansicht von Klaviatur und Registern, darüber die Widmungstafel und das Herstellerschild",
    },
  },
  {
    src: photo(11),
    alt: {
      en: "Two men in dark coats examining the open side of the harmonium in dim light",
      sq: "Dy burra me pallto të errëta shqyrtojnë anën e hapur të harmoniumit në dritë të zbehtë",
      de: "Zwei Männer in dunklen Mänteln untersuchen im Halbdunkel die geöffnete Seite des Harmoniums",
    },
    title: { en: "A closer look", sq: "Më nga afër", de: "Ein genauerer Blick" },
  },
  {
    src: photo(28),
    alt: {
      en: "A row of narrow slots and wooden parts beside the keys, in shallow focus",
      sq: "Një rresht të çarash të ngushta dhe pjesësh druri pranë tasteve, me fokus të cekët",
      de: "Eine Reihe schmaler Schlitze und Holzteile neben den Tasten, mit geringer Schärfentiefe",
    },
  },
  {
    src: photo(24),
    alt: {
      en: "The maker's label reading K.u.K. Hof-Harmonium-Fabrik, Kotykiewicz, Wien, beside four stop knobs",
      sq: "Etiketa e prodhuesit me mbishkrimin K.u.K. Hof-Harmonium-Fabrik, Kotykiewicz, Wien, pranë katër dorezave të regjistrave",
      de: "Das Herstellerschild mit der Aufschrift K.u.K. Hof-Harmonium-Fabrik, Kotykiewicz, Wien, neben vier Registerknöpfen",
    },
    title: { en: "Kotykiewicz, Wien", sq: "Kotykiewicz, Wien", de: "Kotykiewicz, Wien" },
    text: {
      en: "From the imperial and royal court harmonium factory in Vienna.",
      sq: "Nga fabrika perandorake dhe mbretërore e harmoniumeve e oborrit në Vjenë.",
      de: "Aus der k.u.k. Hof-Harmoniumfabrik in Wien.",
    },
  },
  {
    src: photo(20),
    alt: {
      en: "The harmonium opened at the side, showing its upright wooden mechanism",
      sq: "Harmoniumi i hapur në anë, që tregon mekanizmin e tij vertikal prej druri",
      de: "Das seitlich geöffnete Harmonium mit seiner aufrechten Holzmechanik",
    },
    title: { en: "The mechanism", sq: "Mekanizmi", de: "Die Mechanik" },
  },
  {
    src: photo(25),
    alt: {
      en: "The keyboard and stops from above, with pale wooden boards raised behind them",
      sq: "Tastiera dhe regjistrat nga lart, me dërrasa druri të çelëta të ngritura pas tyre",
      de: "Klaviatur und Register von oben, dahinter aufgestellte helle Holzbretter",
    },
  },
  {
    src: photo(15),
    alt: {
      en: "A metal strap on the side of the case casting a long shadow",
      sq: "Një rrip metalik në anën e kutisë që hedh një hije të gjatë",
      de: "Ein Metallbügel an der Seite des Gehäuses wirft einen langen Schatten",
    },
  },
  {
    src: photo(6),
    alt: {
      en: "Front of the harmonium: the dedication plate above a row of stops and the yellowed keyboard",
      sq: "Pjesa ballore e harmoniumit: pllaka e përkushtimit mbi një rresht regjistrash dhe tastierën e zverdhur",
      de: "Die Vorderseite des Harmoniums: die Widmungstafel über einer Reihe von Registern und der vergilbten Klaviatur",
    },
    title: { en: "The keyboard", sq: "Tastiera", de: "Die Klaviatur" },
    text: {
      en: "Yellowed by more than a century.",
      sq: "E zverdhur nga më shumë se një shekull.",
      de: "Vergilbt von mehr als einem Jahrhundert.",
    },
  },
  {
    src: photo(9),
    alt: {
      en: "Close-up of the inner wooden mechanism, the light catching on brass",
      sq: "Mekanizmi i brendshëm prej druri nga afër, me dritën që shkëlqen mbi tunxh",
      de: "Nahaufnahme der inneren Holzmechanik, das Licht fängt sich im Messing",
    },
  },
  {
    src: photo(3),
    alt: {
      en: "Three men standing around the harmonium in a bright room",
      sq: "Tre burra qëndrojnë rreth harmoniumit në një dhomë të ndriçuar",
      de: "Drei Männer stehen in einem hellen Raum um das Harmonium",
    },
  },
  {
    src: photo(30),
    alt: {
      en: "The dusty bellows inside the lower part of the case",
      sq: "Kaceku i pluhurosur brenda pjesës së poshtme të kutisë",
      de: "Der verstaubte Blasebalg im unteren Teil des Gehäuses",
    },
    title: { en: "The bellows", sq: "Kaceku", de: "Der Blasebalg" },
    text: {
      en: "Where the instrument draws its breath.",
      sq: "Aty ku instrumenti merr frymë.",
      de: "Hier holt das Instrument Atem.",
    },
  },
  {
    src: photo(27),
    alt: {
      en: "The round stop knobs and keys seen from a low angle",
      sq: "Dorezat e rrumbullakëta të regjistrave dhe tastet të parë nga një kënd i ulët",
      de: "Die runden Registerknöpfe und Tasten aus niedrigem Blickwinkel",
    },
    title: { en: "The stops", sq: "Regjistrat", de: "Die Register" },
    text: {
      en: "Each one changes the colour of the sound.",
      sq: "Secili ndryshon ngjyrën e tingullit.",
      de: "Jedes verändert die Klangfarbe.",
    },
  },
  {
    src: photo(18),
    alt: {
      en: "Looking down into the dusty interior of the case",
      sq: "Pamje nga lart në brendësinë e pluhurosur të kutisë",
      de: "Blick hinab in das verstaubte Innere des Gehäuses",
    },
  },
  {
    src: photo(14),
    alt: {
      en: "The harmonium seen from behind, its back open to show the wooden frame and mechanism",
      sq: "Harmoniumi i parë nga prapa, me pjesën e pasme të hapur që tregon kornizën prej druri dhe mekanizmin",
      de: "Das Harmonium von hinten, die Rückseite geöffnet, sodass Holzrahmen und Mechanik sichtbar sind",
    },
    title: { en: "The open frame", sq: "Korniza e hapur", de: "Der offene Korpus" },
    text: {
      en: "The instrument seen from behind.",
      sq: "Instrumenti i parë nga prapa.",
      de: "Das Instrument von hinten gesehen.",
    },
  },
  {
    src: photo(12),
    alt: {
      en: "A man bending to examine the open side of the harmonium while another looks on",
      sq: "Një burrë përkulet për të shqyrtuar anën e hapur të harmoniumit, ndërsa një tjetër shikon",
      de: "Ein Mann beugt sich über die geöffnete Seite des Harmoniums, ein anderer sieht zu",
    },
  },
  {
    src: photo(33),
    alt: {
      en: "The keys and stops at an angle, mostly out of focus",
      sq: "Tastet dhe regjistrat nga një kënd, kryesisht jashtë fokusit",
      de: "Tasten und Register schräg von der Seite, größtenteils unscharf",
    },
    title: {
      en: "Waiting to sound again",
      sq: "Në pritje për të tingëlluar sërish",
      de: "Darauf wartend, wieder zu erklingen",
    },
  },
  {
    src: photo(17),
    alt: {
      en: "Rows of wooden levers above a strip of blue felt inside the instrument",
      sq: "Rreshta levash prej druri mbi një rrip shajaku të kaltër brenda instrumentit",
      de: "Reihen hölzerner Hebel über einem Streifen blauen Filzes im Inneren des Instruments",
    },
  },
  {
    src: photo(35),
    alt: {
      en: "The maker's label from Vienna beside the stop knobs, above the keys",
      sq: "Etiketa e prodhuesit nga Vjena pranë dorezave të regjistrave, mbi tastet",
      de: "Das Wiener Herstellerschild neben den Registerknöpfen, über den Tasten",
    },
    title: { en: "Made in Vienna", sq: "Prodhuar në Vjenë", de: "Gebaut in Wien" },
  },
  {
    src: photo(29),
    alt: {
      en: "Narrow wooden parts running alongside the black and white keys",
      sq: "Pjesë të ngushta druri që shtrihen përgjatë tasteve të zeza dhe të bardha",
      de: "Schmale Holzteile entlang der schwarzen und weißen Tasten",
    },
  },
  {
    src: photo(23),
    alt: {
      en: "Close-up of the keys and the worn wooden rail beneath them",
      sq: "Tastet dhe shiriti i konsumuar prej druri poshtë tyre, nga afër",
      de: "Nahaufnahme der Tasten und der abgenutzten Holzleiste darunter",
    },
    title: { en: "Marks of time", sq: "Gjurmët e kohës", de: "Spuren der Zeit" },
  },
  {
    src: photo(21),
    alt: {
      en: "The upright wooden mechanism inside the open case",
      sq: "Mekanizmi vertikal prej druri brenda kutisë së hapur",
      de: "Die aufrechte Holzmechanik im geöffneten Gehäuse",
    },
  },
  {
    src: photo(1),
    alt: {
      en: "A man standing behind the harmonium, photographed in portrait format",
      sq: "Një burrë që qëndron pas harmoniumit, i fotografuar në format vertikal",
      de: "Ein Mann hinter dem Harmonium, im Hochformat fotografiert",
    },
  },
  {
    src: photo(10),
    alt: {
      en: "The inner wooden mechanism with glints of brass, in shallow focus",
      sq: "Mekanizmi i brendshëm prej druri me shkëlqime tunxhi, me fokus të cekët",
      de: "Die innere Holzmechanik mit Messingglanz, mit geringer Schärfentiefe",
    },
  },
  {
    src: photo(26),
    alt: {
      en: "The keyboard and stops seen from above at an angle",
      sq: "Tastiera dhe regjistrat të parë nga lart, nga një kënd",
      de: "Klaviatur und Register schräg von oben",
    },
  },
  {
    src: photo(19),
    alt: {
      en: "A single coiled spring and a thin rod inside the case",
      sq: "Një sustë e vetme spirale dhe një shufër e hollë brenda kutisë",
      de: "Eine einzelne Spiralfeder und ein dünner Stab im Gehäuse",
    },
    title: { en: "A single spring", sq: "Një sustë e vetme", de: "Eine einzelne Feder" },
  },
  {
    src: photo(13),
    alt: {
      en: "Two men examining the mechanism through the open side of the case",
      sq: "Dy burra shqyrtojnë mekanizmin përmes anës së hapur të kutisë",
      de: "Zwei Männer untersuchen die Mechanik durch die geöffnete Seite des Gehäuses",
    },
  },
  {
    src: photo(32),
    alt: {
      en: "The keyboard and stops, with the dedication plate and the maker's label above",
      sq: "Tastiera dhe regjistrat, me pllakën e përkushtimit dhe etiketën e prodhuesit sipër",
      de: "Klaviatur und Register, darüber die Widmungstafel und das Herstellerschild",
    },
    title: {
      en: "For the Cathedral of Prizren",
      sq: "Për Katedralen e Prizrenit",
      de: "Für die Kathedrale von Prizren",
    },
    text: {
      en: "As the dedication plate records.",
      sq: "Siç shkruan në pllakën e përkushtimit.",
      de: "So steht es auf der Widmungstafel.",
    },
  },
  {
    src: photo(7),
    alt: {
      en: "The dedication plate and the stops seen at an angle",
      sq: "Pllaka e përkushtimit dhe regjistrat të parë nga një kënd",
      de: "Die Widmungstafel und die Register schräg von der Seite",
    },
    title: {
      en: "In the year of our salvation, 1897",
      // The plate's own words, in its original spelling.
      sq: "N'vjet t'shelbusit t'on 1897",
      de: "Im Jahr unseres Heils 1897",
    },
    text: {
      en: "Words from the dedication plate.",
      sq: "Fjalë nga pllaka e përkushtimit.",
      de: "Worte von der Widmungstafel.",
    },
  },
  {
    src: photo(36),
    alt: {
      en: "The harmonium standing upright, its lid open and the brass plate catching the light",
      sq: "Harmoniumi në këmbë, me kapakun e hapur dhe pllakën prej tunxhi që kap dritën",
      de: "Das Harmonium aufrecht stehend, der Deckel offen, die Messingtafel im Licht",
    },
    title: { en: "Harmonium 1897", sq: "Harmonium 1897", de: "Harmonium 1897" },
    text: {
      en: "Preserving the past. Restoring the sound. Giving heritage a future.",
      sq: "Të ruajmë të shkuarën. Të rikthejmë tingullin. T'i japim trashëgimisë një të ardhme.",
      de: "Die Vergangenheit bewahren. Den Klang wiederherstellen. Dem Erbe eine Zukunft geben.",
    },
  },
];

/** The gallery in one language — what the pages hand to the browser. */
export function localizeGallery(locale: Locale): LocalizedPhoto[] {
  return galleryPhotos.map(({ src, alt, title, text }) => ({
    src,
    alt: alt[locale],
    ...(title && { title: title[locale] }),
    ...(text && { text: text[locale] }),
  }));
}
