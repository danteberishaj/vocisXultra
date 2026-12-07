type Performer = { name: string; role: string };

/** A concert announced in Events → Upcoming. */
type UpcomingConcertEntry = {
  date: string;
  /** The concert's own page, e.g. "/harmonium-1897". */
  page?: string;
  dateLabel: string;
  venue: string;
  admission: string;
  title: string;
  subtitle: string;
  text: readonly string[];
  partner: string;
  performers: readonly Performer[];
  tagline: string;
  poster: string;
  posterAlt: string;
};

/** A concert in the Events → Past archive. */
type PastConcertEntry = {
  date: string;
  dateLabel: string;
  venue: string;
  title: string;
  subtitle: string;
  /** One paragraph, or several. */
  text: string | readonly string[];
  partner: string;
  performers: readonly Performer[];
  /** Composers sung; leave [] to omit the Programme credit. */
  programme: readonly string[];
  image: string;
  imageAlt: string;
  /** [width, height] of the image and the poster, so both are shown at one
      shared height without cropping. */
  imageSize: readonly [number, number];
  poster: string;
  posterAlt: string;
  posterSize: readonly [number, number];
  /** A concert with its own page (it keeps its gallery there). */
  page?: string;
  admission?: string;
  tagline?: string;
};

/** Gives a list inside the `as const` dictionary one element type, so it may
    be empty or hold entries of slightly different shapes. */
const list = <T>(items: readonly T[]): readonly T[] => items;

export const en = {
  meta: {
    title: "vocisXultra — Voices from Beyond",
    description:
      "The vocisXultra Foundation is an independent non-profit cultural institution in Prishtina dedicated to artistic excellence in vocal music — home of the vocisXultra Vocal Ensemble.",
  },
  a11y: {
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langLabel: "Language",
    readBio: "Show biography",
    heroImageAlt:
      "A bright modern concert hall in daylight — an empty light-wood stage with music stands and a grand piano beneath tall windows",
    rehearsalImageAlt:
      "The vocisXultra Vocal Ensemble singing from their black folders in Prishtina Cathedral, the women in front and the men behind",
    scoreImageAlt:
      "An open choral score on a white table in soft daylight, a pencil resting on the page",
    conductorImageAlt:
      "Emanuel Mates conducting in Prishtina Cathedral, both hands raised towards the choir, the audience seated behind him",
    directorImageAlt:
      "Emanuel Mates at the organ console, an open score on the music desk in front of him",
    welcomeImageAlt:
      "An empty concert hall with an organ, music stands and a grand piano",
    upcomingImageAlt:
      "An empty recital hall prepared for a choral performance, with an organ and music stands",
    pastImageAlts: [
      "An empty concert stage prepared for a performance, with a grand piano and music stands",
      "An organ console with choral scores in warm evening light",
      "The empty hall after a concert, music stands and scores still in place",
    ],
  },
  nav: {
    welcome: "Welcome",
    foundation: "Foundation",
    ensemble: "Ensemble",
    repertoire: "Repertoire",
    events: "Events",
    contact: "Contact",
    overview: "Overview",
    philosophy: "Philosophy",
    eras: "Six Centuries",
  },
  hero: {
    name: "vocisXultra",
    titleA: "Voices",
    titleB: "from beyond.",
    est: "Founded 2026 · Prishtina, Kosovo",
    intro:
      "An independent non-profit foundation devoted to artistic excellence in vocal music — and to the conviction that the human voice can carry further than the ordinary.",
    ctaEvents: "Upcoming performances",
    ctaEnsemble: "Meet the ensemble",
    scrollHint: "Enter",
  },
  welcome: {
    heading: "Welcome",
    body: [
      "We exist to bring singers, conductors, composers and audiences together through the universal language of music.",
      "Founded in 2026 in Prishtina, we are guided by deep respect for the traditions of choral literature and an openness to contemporary expression.",
      "Exceptional performances are not created by technical precision alone, but by curiosity, dedication, and a shared passion.",
    ],
    newsHeading: "News",
    news: [
      {
        date: "Prishtina · 2026",
        title: "The vocisXultra Foundation is established",
        text: "A new independent cultural institution for vocal music, with long-term ambitions for Kosovo and Europe.",
      },
      {
        date: "Ensemble · 2026",
        title: "The Vocal Ensemble takes shape",
        text: "Singers are joining the choir's founding roster. Interested voices are warmly invited to write to us.",
      },
      {
        date: "Season · 2026",
        title: "The first season is under way",
        text: "After a first concert in Prishtina Cathedral in November, the ensemble returns on 5 December with Harmonium 1897 at Prizren Cathedral.",
      },
    ],
  },
  foundation: {
    heading: "The Foundation",
    lede: "An institution built slowly, deliberately, and for the long term.",
    about: [
      "An independent, non-profit cultural organisation promoting artistic excellence in vocal music through performance, education, research and collaboration. It provides the institutional home for the vocisXultra Vocal Ensemble, and supports work that reaches beyond the concert stage.",
    ],
    mission: {
      heading: "Our Mission",
      body: [
        "To promote artistic excellence in vocal music while fostering education, cultural dialogue and international collaboration — building environments where musicians learn, collaborate and grow.",
      ],
    },
    vision: {
      heading: "Our Vision",
      body: [
        "To become one of the leading centres for vocal music in Kosovo, and a respected partner within the European cultural community.",
      ],
    },
    valuesHeading: "Our Values",
    values: [
      {
        name: "Artistic Excellence",
        text: "The highest standards of preparation and performance, through discipline and continuous development.",
      },
      {
        name: "Integrity",
        text: "Honesty, transparency, and respect for artistic authenticity.",
      },
      {
        name: "Collaboration",
        text: "Meaningful work is built between musicians, institutions, educators and audiences.",
      },
      {
        name: "Education",
        text: "Support for artistic development at every stage of a musician's journey.",
      },
      {
        name: "Cultural Dialogue",
        text: "Music crosses borders. Collaboration builds understanding.",
      },
      {
        name: "Innovation",
        text: "Respect for tradition, openness to new ideas and contemporary repertoire.",
      },
    ],
    managementHeading: "Management",
    managementIntro: "A multidisciplinary team behind the artistic and organisational work.",
    people: [
      {
        name: "Emanuel Mates",
        role: "Founder & Artistic Director",
        bio: "Sets the artistic direction of the Foundation and the Ensemble — repertoire, programming and collaborations.",
      },
      {
        name: "Kristijan Ramaj",
        role: "Legal Affairs",
        bio: "Oversees the Foundation's legal structure and governance.",
      },
      {
        name: "Arta Jashari",
        role: "Public Relations",
        bio: "Handles press, partnerships and how the Foundation speaks in public.",
      },
    ],
  },
  ensemble: {
    heading: "The Vocal Ensemble",
    lede: "The artistic heart of the Foundation.",
    about: [
      "A chamber choir founded in 2026 in Prishtina, dedicated to the highest standards of vocal performance across the choral repertoire. Every rehearsal is an opportunity for discovery; every performance, a dialogue between composer, performer and audience.",
    ],
    identityHeading: "Artistic Identity",
    identity: [
      {
        name: "Excellence",
        text: "Not perfection alone, but the continuous pursuit of refinement.",
      },
      {
        name: "Authenticity",
        text: "Interpretations faithful to the composer, speaking naturally to audiences today.",
      },
      {
        name: "Collaboration",
        text: "Great choral singing is founded on trust. The strength of the choir lies in the collective.",
      },
    ],
    philosophy: {
      quote: "Music should never become a museum piece. It should remain alive.",
      body: "The human voice is the oldest and most personal of instruments. The ensemble treats every composition as a living work of art, inviting audiences to encounter music in the present.",
    },
    directionHeading: "Artistic Direction",
    direction: {
      name: "Emanuel Mates",
      role: "Founder & Artistic Director",
      body: [
        "Under his leadership the ensemble combines rigorous preparation with expressive performance, encouraging singers to develop both technical confidence and artistic sensitivity.",
      ],
    },
    membership: {
      heading: "Membership",
      body: [
        "Membership is based on musical ability, vocal quality, reliability, and the willingness to contribute to a disciplined rehearsal process.",
      ],
      note: "The ensemble continues to welcome new voices.",
      cta: "Sing with us",
      rosterHeading: "The Singers",
      voices: [
        {
          part: "Alto",
          singers: [
            { name: "Margjelë Krasniqi", title: "Alto", bio: "" },
            { name: "Rite Hyseni", title: "Alto", bio: "" },
            { name: "Vlera Firza", title: "Alto", bio: "" },
            { name: "Erleta Elezkurtaj", title: "Alto", bio: "" },
            { name: "Margarita Berisha", title: "Alto", bio: "" },
            { name: "Magdalena Sedaj", title: "Alto", bio: "" },
          ],
        },
        {
          part: "Tenor",
          singers: [
            { name: "Atlantik Syla", title: "Tenor", bio: "" },
            { name: "Edison Qyqalla", title: "Tenor", bio: "" },
            { name: "Emanuel Gjergji", title: "Tenor", bio: "" },
            { name: "Auron Deva", title: "Tenor", bio: "" },
          ],
        },
        {
          part: "Bass",
          singers: [
            { name: "Leon Ndou", title: "Bass", bio: "" },
            { name: "Ardit Hasani", title: "Bass", bio: "" },
            { name: "Artan Quni", title: "Bass", bio: "" },
            { name: "Taulant Lleshi", title: "Bass", bio: "" },
            { name: "Mikel Berisha", title: "Bass", bio: "" },
          ],
        },
      ],
    },
  },
  /**
   * The Artistic Director's full biography — its own page at
   * `/[locale]/emanuel-mates`. `name` and `role` are not repeated here; the
   * page reads them from `ensemble.direction` so a title change lands in one
   * place.
   */
  director: {
    subtitle: "Organist · Conductor · Composer",
    readMore: "Read the full biography",
    back: "Back to the ensemble",
    lead: "Emanuel Mates (*1992, Skopje, North Macedonia) is an organist, conductor, and composer. He currently serves as Principal Organist of the Cathedral of Saint Mother Teresa in Prishtina (Kosovo) and is the founder and Artistic Director of the vocal ensemble vocisXultra.",
    body: [
      "His musical education began at an early age with private piano and organ instruction. Alongside his studies in Catholic Theology in Đakovo (Croatia), he continued his musical training through private tuition, developing an intensive artistic practice from an early stage. His career has been shaped by many years of liturgical service, continuous musical development, and an active international concert career.",
      "From 2012 to 2016, Emanuel Mates served as Assistant Organist of St. Peter's Cathedral in Đakovo, Conductor of the Choir of the Catholic Faculty of Theology in Đakovo, and a collaborator with the Office of Church Music of the Archdiocese of Đakovo–Osijek. During this period, he founded the vocal ensemble Sursum Corda, serving as its Artistic Director.",
      "As an organist, he has also served at the parish of Kissing (Germany), the Basilica of Mariastein (Switzerland), and the Albanian Catholic Mission in Lucerne (Switzerland). In 2019, he participated in the musical programme of the Apostolic Visit of Pope Francis to Skopje.",
      "His concert activities as an organist and conductor have taken him to North Macedonia, Kosovo, Serbia, Croatia, Slovenia, Italy, Germany, Switzerland, and Liechtenstein. Among the formative experiences of his musical career has been his participation in performances of major sacred choral masterpieces, including Johann Sebastian Bach's St John Passion, Wolfgang Amadeus Mozart's Requiem, and Gabriel Fauré's Requiem.",
      "Alongside his concert activities, Emanuel Mates is active as a composer. His output includes sacred and secular choral music as well as arrangements for choir and organ. His principal works include Atdheut (2023), the Arrangement of the Old Albanian National Anthem for Choir and Organ (2023), Cigarja (2024), Missa Simplex for SATB a cappella (2026), Missa Albanica, and numerous choral settings of Albanian sacred music, including an Albanian version of Stabat Mater (2026) and Eja, o Zot (2025).",
    ],
    closing:
      "Through the founding of vocisXultra, Emanuel Mates aims to establish a professional vocal ensemble dedicated to the performance of Early Music, demanding a cappella repertoire, and major works of the European choral tradition. His artistic vision combines historically informed performance practice with contemporary concert programming, fostering a dialogue between the musical traditions of Europe and the Albanian cultural heritage.",
    meta: {
      title: "Emanuel Mates — Founder & Artistic Director | vocisXultra",
      description:
        "Organist, conductor and composer. Principal Organist of the Cathedral of Saint Mother Teresa in Prishtina and founder of the vocal ensemble vocisXultra.",
    },
  },
  concertPage: {
    back: "Back to events",
    marker: "Concert",
    dateLabel: "Date",
    venueLabel: "Venue",
    admissionLabel: "Admission",
    galleryMarker: "Photographs",
    galleryTitle: "The harmonium, up close",
    galleryText: "{count} photographs of the 1897 harmonium — its keys, its stops and the workings inside.",
    galleryCta: "View the photo gallery",
  },
  gallery: {
    meta: {
      title: "Photographs — Harmonium 1897 | vocisXultra",
      description:
        "Photographs of the Kotykiewicz harmonium of 1897, the instrument at the heart of the concert Harmonium 1897 at Prizren Cathedral.",
    },
    back: "Back to the concert",
    heading: "The harmonium in photographs",
    intro:
      "The Kotykiewicz harmonium of 1897 in {count} photographs: the whole instrument, its keys and stops, and the workings inside. During the concert, the same photographs were shown one after another while the music was performed.",
    carousel: "Photographs of the 1897 harmonium",
    position: "Photograph {n} of {total}",
    previous: "Previous photograph",
    next: "Next photograph",
    pause: "Pause the slideshow",
    play: "Play the slideshow",
    dots: "Choose a photograph",
    goTo: "Show photograph {n}",
    enlarge: "Enlarge the photograph",
    close: "Close",
    start: "Start presentation",
    resume: "Continue from photograph {n}",
  },
  presentation: {
    dialog: "Presentation: Harmonium 1897",
    previous: "Previous photograph",
    next: "Next photograph",
    pause: "Pause",
    resume: "Resume",
    exit: "Exit presentation",
    position: "Photograph {n} of {total}",
    paused: "Paused",
    keys: "← → to move · Space to pause · Esc to exit",
    endTitle: "End of the presentation",
    endText: "All photographs have been shown.",
    restart: "Start again",
  },
  repertoire: {
    heading: "Repertoire",
    lede: "Six centuries of vocal music — from renaissance polyphony to works written this year.",
    eras: [
      {
        period: "1400–1600",
        name: "Renaissance",
        text: "The foundation of Western choral music, sung with stylistic clarity and historically informed interpretation.",
        composers: ["Palestrina", "Victoria", "Byrd", "di Lasso", "Josquin", "Tallis"],
      },
      {
        period: "1600–1750",
        name: "Baroque",
        text: "Expressive depth and architectural beauty, often with period or modern instrumental ensembles.",
        composers: ["Bach", "Schütz", "Monteverdi", "Buxtehude", "Handel", "Charpentier"],
      },
      {
        period: "1750–1820",
        name: "Classical",
        text: "Clarity, balance and elegance.",
        composers: ["Mozart", "J. Haydn", "Beethoven", "M. Haydn"],
      },
      {
        period: "1820–1900",
        name: "Romantic",
        text: "The emotional and harmonic possibilities of the human voice, expanded.",
        composers: ["Mendelssohn", "Brahms", "Bruckner", "Fauré", "Stanford", "Rheinberger"],
      },
      {
        period: "1900–2000",
        name: "Twentieth Century",
        text: "Extraordinary diversity of musical language.",
        composers: ["Poulenc", "Duruflé", "Kodály", "Bárdos", "Pärt", "Britten", "Nystedt", "Lauridsen"],
      },
      {
        period: "Today",
        name: "Contemporary",
        text: "Performing newly written music and collaborating directly with its composers.",
        composers: [],
      },
    ],
    traditions: {
      heading: "Sacred & Secular",
      body: "The repertoire embraces both traditions — sacred music, among the richest in Western musical history, and secular works exploring poetry, folklore and contemporary themes.",
    },
    activitiesHeading: "Performance Activities",
    activities: [
      "Independent concert productions",
      "Festival appearances",
      "Performances with orchestra",
      "Chamber music collaborations",
      "Educational concerts",
      "International exchange projects",
      "Recording projects",
      "Commissioning of new works",
    ],
  },
  events: {
    heading: "Events",
    lede: "Each programme is conceived as a curated artistic experience — a shared musical narrative that respects the context of every work performed.",
    upcoming: {
      heading: "Upcoming",
      // Shown while no concert is announced.
      emptyTitle: "New performances will be announced soon.",
      follow: "Follow the journey",
      performersLabel: "Performers",
      discoverMore: "Discover more about this concert",
      // Soonest first. When a concert has taken place, move it to
      // `past.concerts` below and rewrite its text in the past tense.
      concerts: list<UpcomingConcertEntry>([]),
    },
    past: {
      heading: "Past concerts",
      emptyTitle: "The archive is taking shape.",
      emptyText: "Concerts and collaborations will be shared here as the archive grows.",
      performersLabel: "Performers",
      programmeLabel: "Programme",
      discoverMore: "Discover more about this concert",
      // Newest first. Each entry renders as one archive item in Events.tsx.
      concerts: list<PastConcertEntry>([
        {
          date: "2026-12-05T19:00",
          page: "/harmonium-1897",
          dateLabel: "5 December 2026 · 19:00",
          venue: "Prizren Cathedral",
          admission: "Free admission",
          title: "Harmonium 1897",
          subtitle: "A royal gift for Prizren and Kosova",
          text: [
            "An evening dedicated to the historic Kotykiewicz harmonium of 1897 — a royal gift to Prizren from His Imperial and Royal Apostolic Majesty, Emperor Franz Joseph I.",
            "Bringing together European and Albanian choral music, the concert sought to renew public awareness of this remarkable instrument, its historical significance, and the importance of its restoration and preservation.",
          ],
          partner:
            "In collaboration with the Embassy of Hungary in Prishtina and the Cathedral of Prizren, with the support of the Municipality of Prizren.",
          performers: [
            { name: "vocisXultra Vocal Ensemble", role: "" },
            { name: "Antonio Gashi", role: "Special guest, cello" },
            { name: "Martina Lekaj", role: "Soprano" },
            { name: "Auron Deva", role: "Countertenor" },
            { name: "Zsuzsanna Gyurina Dux", role: "Flute" },
            { name: "Magdalena Sedaj", role: "Piano" },
            { name: "Emanuel Mates", role: "Artistic Director & Conductor" },
          ],
          programme: [],
          tagline: "Preserving the past. Restoring the sound. Giving heritage a future.",
          // The gallery's opening photograph.
          image: "/images/concerts/harmonium-1897/photo-04.webp",
          imageAlt:
            "The 1897 harmonium in a bare room, its lid raised beneath the brass dedication plate",
          imageSize: [2560, 1707],
          poster: "/images/concerts/harmonium-1897-poster.webp",
          posterAlt:
            "Concert poster for Harmonium 1897: the 1897 Kotykiewicz harmonium on a warm cream background, beneath the logos of the Hungarian Embassy in Prishtina, vocisXultra and Prizren Cathedral, announcing the concert on 5 December 2026 at 19:00 at Prizren Cathedral, free admission",
          posterSize: [1024, 1535],
        },
        {
          date: "2026-11-03",
          dateLabel: "3 November 2026",
          venue: "Prishtina Cathedral",
          title: "70 Years of the Hungarian Revolution of 1956",
          subtitle: "An evening of music, remembrance and hope.",
          text: "On the 70th anniversary of the Hungarian Revolution of 1956, the vocisXultra Vocal Ensemble gave a concert honouring the spirit of freedom through Hungarian and European choral and organ music — including the premiere of a new work by Emanuel Mates.",
          partner: "Presented in partnership with the Embassy of Hungary in Prishtina.",
          performers: [
            { name: "Emanuel Mates", role: "Conductor & Organist" },
            { name: "Arta Jashari", role: "Soprano" },
            { name: "Martina Lekaj", role: "Soprano" },
            { name: "Elife Podvorica Jashari", role: "Vocal Coach" },
            { name: "Magdalena Sedaj", role: "Choir Organ Accompaniment" },
          ],
          programme: ["Liszt", "Bárdos", "Bach", "Mendelssohn", "Kodály", "Mates (premiere)"],
          image: "/images/concerts/hungarian-revolution-1956.webp",
          imageAlt:
            "The vocisXultra Vocal Ensemble singing in Prishtina Cathedral under Emanuel Mates, with the audience filling the pews",
          imageSize: [1320, 870],
          // Optional: leave as "" for a concert without a poster.
          poster: "/images/concerts/hungarian-revolution-1956-poster.webp",
          posterAlt:
            "Concert poster from the Embassy of Hungary: a Hungarian flag carried above a 1956 crowd in Budapest, announcing the concert commemorating the 70th anniversary of the 1956 Hungarian Revolution, 3 November 2026 at 20:00, Saint Mother Teresa Cathedral, Prishtina",
          posterSize: [1170, 1533],
        },
      ]),
    },
    booking: {
      heading: "Bookings",
      intro: "To discuss a concert or collaboration, write to us including:",
      checklist: [
        "Event name",
        "Date",
        "Venue",
        "Location",
        "Expected programme duration",
        "Technical requirements",
        "Budget, if applicable",
        "Your email",
        "Anything else",
      ],
      note: "We respond promptly to discuss artistic possibilities.",
      cta: "Enquire about a booking",
      form: {
        submit: "Send enquiry",
        sending: "Sending…",
        success: "Thank you — your enquiry is on its way.",
        error: "Something went wrong. Please try again, or write to us directly.",
        missingFields: "Please complete the required fields.",
        requiredNote: "Fields marked * are required.",
      },
    },
  },
  contact: {
    heading: "Contact",
    lede: "For concerts, collaborations, membership or press.",
    emailLabel: "Write to us",
    email: "vocisxultra@gmail.com",
    socialHeading: "Follow",
    impressum: {
      heading: "Impressum",
      lines: [
        "Fondacioni vocisXultra",
        "Independent non-profit cultural foundation",
        "Prishtina, Republic of Kosovo",
        "vocisxultra@gmail.com",
      ],
      responsible: "Responsible for content: vocisXultra Foundation",
    },
  },
  footer: {
    sponsor: {
      heading: "Supported by",
      name: "Embassy of Hungary",
      location: "Pristina",
    },
    meaning: "vocisXultra · voices from beyond",
    rights: "All rights reserved.",
  },
} as const;

type DeepStringly<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends readonly (infer U)[]
      ? readonly DeepStringly<U>[] extends readonly unknown[]
        ? readonly (U extends string ? string : DeepStringly<U>)[]
        : never
      : DeepStringly<T[K]>;
};

/** Structural type all locale dictionaries must satisfy. */
export type Dictionary = DeepStringly<typeof en>;
