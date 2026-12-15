// Alemán (de). Traducción completa de es.ts.

import { BUSINESS, MIN_PRICE, TOTAL_ROOMS } from "../site-data";
import type { Dict } from "../i18n";

export const de: Dict = {
  label: "Deutsch",
  shortLabel: "DE",
  htmlLang: "de",
  ogLocale: "de_DE",

  meta: {
    home: {
      title: "Cabanaconde Backpackers | Hostel an der Plaza de Armas, Colca",
      description:
        "Hostel an der Plaza de Armas von Cabanaconde. Frühstück inklusive in Doppel- und Zweibettzimmern, kostenlose Gepäckaufbewahrung und Transport zur Cruz del Cóndor. Buchung über WhatsApp.",
    },
    rooms: {
      title: "Zimmer und Preise | Cabanaconde Backpackers",
      description:
        "Doppel-, Zweibett- und Einzelzimmer mit Gemeinschaftsbad in Cabanaconde. Preise über WhatsApp anfragen.",
    },
    services: {
      title: "Leistungen | Cabanaconde Backpackers",
      description:
        "Frühstück, Warmwasser, WLAN, kostenlose Gepäckaufbewahrung und Dusche für Trekker, Transport zur Cruz del Cóndor.",
    },
    colca: {
      title: "Colca und Ausflüge ab Cabanaconde | Cabanaconde Backpackers",
      description:
        "Planen Sie Ihren Besuch im Colca-Canyon: Cruz del Cóndor, Routen nach Sangalle und Llahuar, Touristenticket.",
    },
    gettingHere: {
      title: "Anreise und Busse | Cabanaconde Backpackers",
      description: "Lage an der Plaza de Armas von Cabanaconde und Buszeiten ab Arequipa.",
    },
    book: {
      title: "Buchen und Kontakt | Cabanaconde Backpackers",
      description: "Buchen Sie über WhatsApp unter +51 901 929 226. Richtlinien und FAQ.",
    },
    gallery: {
      title: "Fotogalerie Cabanaconde und Colca-Canyon | Cabanaconde Backpackers",
      description:
        "Fotos von Cabanaconde, der Plaza de Armas, dem Museo Juanita, der Oase Sangalle und den Aussichtspunkten des Colca-Canyons.",
    },
  },

  nav: {
    main: "Hauptmenü",
    footer: "Fußzeile",
    language: "Sprache",
    home: "Startseite",
    rooms: "Zimmer",
    services: "Leistungen",
    colca: "Colca",
    gettingHere: "Anreise",
    gallery: "Galerie",
    book: "Buchen und Kontakt",
    bookShort: "Buchen",
  },

  layout: {
    skip: "Zum Inhalt springen",
    openMenu: "Menü öffnen",
    contact: "Kontakt",
    whatsappPhone: "WhatsApp / Telefon:",
    explore: "Entdecken",
    onPlaza: "An der Plaza de Armas von Cabanaconde",
    checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
    disclaimer:
      "Angaben des Hostels. Preise und Zeiten können sich ändern: Bestätigen Sie über WhatsApp.",
  },

  common: {
    bookWhatsapp: "Über WhatsApp buchen",
    seeRooms: "Zimmer ansehen",
    ask: "Anfragen",
    orCall: "oder rufen Sie an unter",
    openMaps: "In Google Maps öffnen",
    allServices: "Alle Leistungen",
    detailsAndRates: "Details und Preise",
    busesAndMap: "Busse und Karte",
    askWhatsapp: "Über WhatsApp anfragen",
  },

  roomNames: {
    matrimonial: "Doppelzimmer",
    doble: "Zweibettzimmer",
    simple: "Einzelzimmer",
  },

  home: {
    eyebrow: "Cabanaconde · Colca-Canyon",
    titleBefore: "Cabanaconde Backpackers, Ihre Basis an der ",
    titleAccent: "Plaza de Armas",
    titleAfter: ".",
    subtitle:
      "Sieben einfache Zimmer, Frühstück inklusive in den Doppel- und Zweibettzimmern, und alles, was Sie vor und nach dem Canyon brauchen.",
    quickFacts: {
      aria: "Auf einen Blick",
      from: "Ab",
      fromValue: `S/ ${MIN_PRICE}`,
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Frühstück Doppel/Zweibett",
      breakfastValue: "Inklusive",
    },
    trek: {
      eyebrow: "Für Canyon-Trekker",
      title: "Vor und nach Ihrem Trekking sind wir für Sie da.",
      steps: [
        {
          n: "01",
          title: "Kostenlose Gepäckaufbewahrung",
          body: "Lassen Sie Ihren Rucksack vor dem Abstieg in den Canyon bei uns, kostenlos.",
        },
        {
          n: "02",
          title: "Kostenlose Dusche bei der Rückkehr",
          body: "Erfrischen Sie sich nach Ihrer Aktivität im Canyon.",
        },
        {
          n: "03",
          title: "Trekking-Karten",
          body: "Wir beraten Sie mit Karten, bevor Sie losgehen.",
        },
        {
          n: "04",
          title: "Transport",
          body: "Zur Cruz del Cóndor und in den Canyon. Zeiten über WhatsApp anfragen.",
        },
      ],
    },
    terrace: {
      eyebrow: "Frühstück auf der Terrasse",
      title: "Bananenpfannkuchen oder Rührei, mit den Bergen vor sich.",
      body: "Serviert auf der Terrasse mit Bergblick. Inklusive in Doppel- und Zweibettzimmern.",
    },
    roomsSection: {
      title: "Zimmer",
    },
    roomCard: {
      describe: (count) => `${count} Zimmer · Gemeinschaftsbad`,
      breakfastChip: "Mit Frühstück",
    },
    location: {
      eyebrow: "Anreise",
      title: "An der Plaza de Armas von Cabanaconde.",
    },
    finalCta: {
      title: "Sie kommen in den Colca?",
      body: "Schreiben Sie uns mit Ihren Daten und der Personenzahl.",
    },
  },

  rooms: {
    intro: {
      eyebrow: "Zimmer",
      title: "Zimmer und Preise",
      body: `${TOTAL_ROOMS} Zimmer, alle mit Gemeinschaftsbad. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
    },
    card: {
      count: (n) => `${n} Zimmer`,
      sharedBathroom: "Gemeinschaftsbad",
      hotWater: "Warmwasser verfügbar",
      wifi: "WLAN",
      breakfastIncluded: "Frühstück inklusive",
      breakfastAsk: "Frühstück: über WhatsApp anfragen",
    },
    includes: {
      title: "Was inklusive ist",
      body: "Frühstück mit Bananenpfannkuchen oder Rührei, serviert auf der Terrasse mit Bergblick (Doppel- und Zweibettzimmer). Die Bäder sind Gemeinschaftsbäder; Warmwasser ist verfügbar.",
    },
    policies: {
      title: "Richtlinien",
      checkIn: "Check-in",
      checkOut: "Check-out",
      cancellation: "Stornierung",
      cancellationValue: "Bis 24 Stunden vorher",
    },
  },

  services: {
    intro: {
      eyebrow: "Leistungen",
      title: "Leistungen",
      body: "Das Wesentliche zum Ausruhen und für Ihr Colca-Abenteuer.",
    },
    groups: [
      {
        title: "Während Ihres Aufenthalts",
        items: [
          {
            name: "Frühstück",
            body: "Bananenpfannkuchen oder Rührei, auf der Terrasse. Inklusive in Doppel- und Zweibettzimmern.",
          },
          { name: "Warmwasser", body: "Verfügbar." },
          { name: "WLAN", body: "Verfügbar." },
        ],
      },
      {
        title: "Für Ihre Aktivität im Canyon",
        items: [
          { name: "Gepäckaufbewahrung", body: "Kostenlos." },
          { name: "Dusche", body: "Kostenlos nach Ihren Aktivitäten im Canyon." },
          { name: "Trekking-Karten", body: "Verfügbar." },
          {
            name: "Transport",
            body: "Zur Cruz del Cóndor und in den Canyon. Zeiten und Preise über WhatsApp anfragen.",
          },
        ],
      },
      {
        title: "Im Hostel",
        items: [
          { name: "Restaurant", body: "Zeiten und Preise über WhatsApp anfragen." },
          { name: "Wäscherei", body: "Zeiten und Preise über WhatsApp anfragen." },
          { name: "Parkplatz", body: "Außerhalb des Hostels." },
        ],
      },
      {
        title: "Buchungen, die wir übernehmen",
        items: [
          { name: "Bus Cabanaconde–Puno", body: "Buchen Sie ihn bei uns über WhatsApp." },
        ],
      },
    ],
  },

  colca: {
    intro: {
      eyebrow: "Planen",
      title: "Entdecken Sie den Colca-Canyon ab Cabanaconde",
      notice:
        "Informationen zur Reiseplanung. Cabanaconde Backpackers berät Sie, verleiht Karten und organisiert Transport zur Cruz del Cóndor und in den Canyon; wir veranstalten keine geführten Touren.",
    },
    condor: {
      title: "Cruz del Cóndor",
      body: "Aussichtspunkt zur Kondorbeobachtung. Einheimische Quellen empfehlen, früh zu gehen (ca. 7:00–10:00 Uhr); bitte nur als Orientierung verstehen.",
    },
    ticket: {
      title: "Touristenticket und Bargeld",
      body: "Der Eintritt in den Colca erfordert das Touristenticket von AUTOCOLCA: Bestätigen Sie aktuelle Preise und Bedingungen bei der offiziellen Quelle. Bringen Sie Bargeld mit: Einheimische Quellen geben an, dass es in Cabanaconde keinen Geldautomaten gibt.",
      link: "AUTOCOLCA",
    },
    routes: {
      caption: "Routen ab Cabanaconde (Schätzungen)",
      route: "Route",
      difficulty: "Schwierigkeit",
      duration: "Geschätzte Dauer",
      items: [
        {
          route: "Cabanaconde – Sangalle (Oasis)",
          difficulty: "Hoch",
          duration: "≈ 6–6,5 Std.",
        },
        {
          route: "Cabanaconde – Llahuar",
          difficulty: "Mittel",
          duration: "≈ 5–5,5 Std.",
        },
        {
          route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
          difficulty: "Variabel",
          duration: "Je nach Route",
        },
      ],
      notice: (date) =>
        `Ungefähre Dauer; abhängig von Ihrem Tempo, der Höhe, dem Wetter und dem Höhenunterschied. Nehmen Sie Wasser, Sonnenschutz und warme Schichten mit. Geprüft: ${date}.`,
    },
  },

  gettingHere: {
    intro: {
      eyebrow: "Lage und Busse",
      title: "Anreise zum Cabanaconde Backpackers",
      body: "Wir sind an der Plaza de Armas von Cabanaconde.",
    },
    buses: {
      caption: "Busse Arequipa → Cabanaconde",
      company: "Unternehmen",
      departure: "Abfahrt",
      names: {
        Trasandino: "Trasandino",
        Andalucía: "Andalucía",
        "Bus turístico": "Touristenbus",
      },
    },
    columns: {
      puno: {
        title: "Cabanaconde ↔ Puno",
        body: "Sie können den Bus nach Puno bei uns buchen.",
        button: "Bus nach Puno buchen",
      },
      local: {
        title: "Lokaler Transport",
        body: "Wir organisieren Transport zur Cruz del Cóndor und in den Canyon. Details über WhatsApp.",
      },
      parking: {
        title: "Parkplatz und Bargeld",
        body: "Parkplatz außerhalb des Hostels. Wir empfehlen, Bargeld mitzubringen.",
      },
    },
  },

  book: {
    intro: {
      eyebrow: "Buchen und Kontakt",
      title: "Über WhatsApp buchen",
    },
    steps: [
      "Schreiben Sie uns mit Ihren Daten und der Personenzahl.",
      "Wir bestätigen Verfügbarkeit und Preis.",
      `Anreise ab ${BUSINESS.checkIn}.`,
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Ist Frühstück inklusive?",
        a: "Ja, in Doppel- und Zweibettzimmern: Bananenpfannkuchen oder Rührei auf der Terrasse. Für das Einzelzimmer über WhatsApp anfragen.",
      },
      {


        q: "Haben alle Zimmer ein Gemeinschaftsbad?",
        a: "Ja, alle Zimmer haben ein Gemeinschaftsbad; Warmwasser ist verfügbar.",
      },
      {
        q: "Kann ich meinen Rucksack aufbewahren?",
        a: "Ja, kostenlos, während Ihres Treks im Canyon.",
      },
      {
        q: "Kann ich nach der Rückkehr aus dem Canyon duschen?",
        a: "Ja, die Dusche ist nach Ihren Aktivitäten im Canyon kostenlos.",
      },
      { q: "Gibt es einen Parkplatz?", a: "Ja, außerhalb des Hostels." },
      {
        q: "Wie komme ich von Arequipa hierher?",
        a: "Mit dem Bus: Trasandino, Andalucía oder Touristenbus. Zeiten auf der Seite Anreise.",
      },
      {
        q: "Kann ich den Bus nach Puno buchen?",
        a: "Ja, wir buchen ihn für Sie. Schreiben Sie uns über WhatsApp.",
      },
      {
        q: "Bis wann kann ich stornieren?",
        a: "Bis 24 Stunden vor Ihrer Ankunft.",
      },
    ],
  },

  notices: {
    rates: (date) =>
      `Preise vom Hostel. Letzte Aktualisierung: ${date}. Bestätigen Sie Ihren Endpreis und die Verfügbarkeit über WhatsApp.`,
    buses: (date) =>
      `Zeiten vom Hostel. Letzte Aktualisierung: ${date}. Zeiten können sich ändern: Bestätigen Sie vor der Reise beim Busunternehmen.`,
  },

  wa: {
    general:
      "Hallo, ich möchte die Verfügbarkeit im Cabanaconde Backpackers prüfen. Daten: __ · Personen: __",
    room: (type) =>
      `Hallo, ich interessiere mich für ein ${type} vom __ bis __ für __ Person(en)`,
    puno: "Hallo, ich möchte den Bus Cabanaconde–Puno für den __ buchen",
  },

  errors: {
    notFound: {
      heading: "Seite nicht gefunden",
      body: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
      goHome: "Zur Startseite",
    },
    boundary: {
      heading: "Diese Seite wurde nicht geladen",
      body: "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie, die Seite neu zu laden, oder kehren Sie zur Startseite zurück.",
      retry: "Erneut versuchen",
      goHome: "Zur Startseite",
    },
  },
};