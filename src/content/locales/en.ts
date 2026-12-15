// English dictionary. It must mirror the shape of es.ts exactly:
// `Dict = typeof es`, so a missing or extra key is a type error.

import { BUSINESS, MIN_PRICE, TOTAL_ROOMS } from "../site-data";
import type { Dict } from "../i18n";

export const en: Dict = {
  label: "English",
  shortLabel: "EN",
  htmlLang: "en",
  ogLocale: "en_US",

  meta: {
    home: {
      title: "Cabanaconde Backpackers | Hostel on the Plaza de Armas, Colca",
      description:
        "Hostel on Cabanaconde's Plaza de Armas. Breakfast included in double bed and twin rooms, free backpack storage, transport to Cruz del Cóndor. Book on WhatsApp.",
    },
    rooms: {
      title: "Rooms and rates | Cabanaconde Backpackers",
      description:
        "Double bed, twin and single rooms with shared bathroom in Cabanaconde. Ask for rates on WhatsApp.",
    },
    services: {
      title: "Services | Cabanaconde Backpackers",
      description:
        "Breakfast, hot water, Wi-Fi, free backpack storage and shower for trekkers, transport to Cruz del Cóndor.",
    },
    colca: {
      title: "Colca Canyon trips from Cabanaconde | Cabanaconde Backpackers",
      description:
        "Plan your Colca Canyon visit: Cruz del Cóndor, routes to Sangalle and Llahuar, tourist ticket.",
    },
    gettingHere: {
      title: "Getting here and buses | Cabanaconde Backpackers",
      description: "Location on Cabanaconde's Plaza de Armas and bus times from Arequipa.",
    },
    book: {
      title: "Book and contact | Cabanaconde Backpackers",
      description: "Book on WhatsApp at +51 901 929 226. Policies and FAQ.",
    },
    gallery: {
      title: "Photo gallery of Cabanaconde and the Colca Canyon | Cabanaconde Backpackers",
      description:
        "Photos of Cabanaconde, the Plaza de Armas, the Juanita Museum, Sangalle Oasis and the viewpoints of Colca Canyon.",
    },
  },

  nav: {
    main: "Main",
    footer: "Footer",
    language: "Language",
    home: "Home",
    rooms: "Rooms",
    services: "Services",
    colca: "Colca",
    gettingHere: "Getting here",
    gallery: "Gallery",
    book: "Book & contact",
    bookShort: "Book",
  },

  layout: {
    skip: "Skip to content",
    openMenu: "Open menu",
    contact: "Contact",
    whatsappPhone: "WhatsApp / Phone:",
    explore: "Explore",
    onPlaza: "On the Plaza de Armas of Cabanaconde",
    checkInOut: (checkIn: string, checkOut: string) =>
      `Check-in ${checkIn} · Check-out ${checkOut}`,
    disclaimer:
      "Information provided by the hostel. Rates and schedules may change: confirm on WhatsApp.",
  },

  common: {
    bookWhatsapp: "Book on WhatsApp",
    seeRooms: "See rooms",
    ask: "Ask",
    orCall: "or call",
    openMaps: "Open in Google Maps",
    allServices: "All services",
    detailsAndRates: "Details and rates",
    busesAndMap: "Buses and map",
    askWhatsapp: "Ask on WhatsApp",
  },

  roomNames: {
    matrimonial: "Double bed room",
    doble: "Twin room",
    simple: "Single room",
  },

  home: {
    eyebrow: "Cabanaconde · Colca Canyon",
    titleBefore: "Cabanaconde Backpackers, your base on the ",
    titleAccent: "Plaza de Armas",
    titleAfter: ".",
    subtitle:
      "Seven simple rooms, breakfast included in the double bed and twin rooms, and everything you need before and after the canyon.",
    quickFacts: {
      aria: "Quick facts",
      from: "From",
      fromValue: `S/ ${MIN_PRICE}`,
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Breakfast in double bed and twin rooms",
      breakfastValue: "Included",
    },
    trek: {
      eyebrow: "For canyon trekkers",
      title: "Before and after your trek, we've got you.",
      steps: [
        {
          n: "01",
          title: "Free backpack storage",
          body: "Leave your backpack with us before heading into the canyon.",
        },
        {
          n: "02",
          title: "Free shower when you're back",
          body: "Freshen up after your canyon activity.",
        },
        {
          n: "03",
          title: "Trekking maps",
          body: "We help you plan with maps before you set off.",
        },
        {
          n: "04",
          title: "Transport",
          body: "To Cruz del Cóndor and the canyon. Ask for times on WhatsApp.",
        },
      ],
    },
    terrace: {
      eyebrow: "Breakfast on the terrace",
      title: "Banana pancakes or scrambled eggs, with the mountains in front of you.",
      body: "Served on the terrace with mountain views. Included with double bed and twin rooms.",
    },
    roomsSection: {
      title: "Rooms",
    },
    roomCard: {
      describe: (count: number) => `${count} ${count > 1 ? "rooms" : "room"} · shared bathroom`,
      breakfastChip: "Breakfast included",
    },
    location: {
      eyebrow: "Getting here",
      title: "On the Plaza de Armas of Cabanaconde.",
    },
    finalCta: {
      title: "Coming to the Colca?",
      body: "Message us with your dates and number of guests.",
    },
  },

  rooms: {
    intro: {
      eyebrow: "Rooms",
      title: "Rooms and rates",
      body: `${TOTAL_ROOMS} rooms, all with shared bathroom. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
    },
    card: {
      count: (n: number) => `${n} ${n > 1 ? "rooms" : "room"}`,
      sharedBathroom: "Shared bathroom",
      hotWater: "Hot water available",
      wifi: "Wi-Fi",
      breakfastIncluded: "Breakfast included",
      breakfastAsk: "Breakfast: ask on WhatsApp",
    },
    includes: {
      title: "What's included",
      body: "Breakfast with banana pancakes or scrambled eggs, served on the terrace with mountain views (double bed and twin rooms). Bathrooms are shared, with hot water available.",
    },
    policies: {
      title: "Policies",
      checkIn: "Check-in",
      checkOut: "Check-out",
      cancellation: "Cancellation",
      cancellationValue: "Up to 24 hours before",
    },
  },

  services: {
    intro: {
      eyebrow: "Services",
      title: "Services",
      body: "The essentials for resting and for your Colca adventure.",
    },
    groups: [
      {
        title: "During your stay",
        items: [
          {
            name: "Breakfast",
            body: "Banana pancakes or scrambled eggs, on the terrace. Included in double bed and twin rooms.",
          },
          { name: "Hot water", body: "Available." },
          { name: "Wi-Fi", body: "Available." },
        ],
      },
      {
        title: "For your canyon trip",
        items: [
          { name: "Backpack storage", body: "Free." },
          { name: "Shower", body: "Free after your canyon activities." },
          { name: "Trekking maps", body: "Available." },
          {
            name: "Transport",
            body: "To Cruz del Cóndor and the canyon. Ask for times and rates on WhatsApp.",
          },
        ],
      },
      {
        title: "At the hostel",
        items: [
          { name: "Restaurant", body: "Ask for times and rates on WhatsApp." },
          { name: "Laundry", body: "Ask for times and rates on WhatsApp." },
          { name: "Parking", body: "Outside the hostel." },
        ],
      },
      {
        title: "Bookings we handle",
        items: [
          {
            name: "Cabanaconde–Puno bus",
            body: "Book it with us on WhatsApp.",
          },
        ],
      },
    ],
  },

  colca: {
    intro: {
      eyebrow: "Plan your trip",
      title: "Explore the Colca Canyon from Cabanaconde",
      notice:
        "Destination planning information. Cabanaconde Backpackers helps with directions, lends maps and arranges transport to Cruz del Cóndor and the canyon; we don't run guided tours.",
    },
    condor: {
      title: "Cruz del Cóndor",
      body: "Viewpoint to watch condors. Local sources recommend going early (approx. 7:00–10:00); treat this as guidance.",
    },
    ticket: {
      title: "Tourist ticket and cash",
      body: "Entering the Colca requires the AUTOCOLCA tourist ticket: check current rates and conditions at the official source. Bring cash: local sources say there's no ATM in Cabanaconde.",
      link: "AUTOCOLCA",
    },
    routes: {
      caption: "Routes from Cabanaconde (estimates)",
      route: "Route",
      difficulty: "Difficulty",
      duration: "Estimated time",
      items: [
        {
          route: "Cabanaconde – Sangalle (Oasis)",
          difficulty: "Hard",
          duration: "≈ 6–6.5 h",
        },
        {
          route: "Cabanaconde – Llahuar",
          difficulty: "Moderate",
          duration: "≈ 5–5.5 h",
        },
        {
          route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
          difficulty: "Varies",
          duration: "Varies",
        },
      ],
      notice: (date: string) =>
        `Approximate times; they depend on your pace, altitude, weather and elevation change. Bring water, sunscreen and warm layers. Reviewed: ${date}.`,
    },
  },

  gettingHere: {
    intro: {
      eyebrow: "Location and buses",
      title: "How to get to Cabanaconde Backpackers",
      body: "We're on the Plaza de Armas of Cabanaconde.",
    },
    buses: {
      caption: "Buses Arequipa → Cabanaconde",
      company: "Company",
      departure: "Departure",
      names: {
        Trasandino: "Trasandino",
        Andalucía: "Andalucía",
        "Bus turístico": "Tourist bus",
      },
    },
    columns: {
      puno: {
        title: "Cabanaconde ↔ Puno",
        body: "You can book the bus to Puno with us.",
        button: "Book Puno bus",
      },
      local: {
        title: "Local transport",
        body: "We arrange transport to Cruz del Cóndor and the canyon. Details on WhatsApp.",
      },
      parking: {
        title: "Parking and cash",
        body: "Parking outside the hostel. We recommend bringing cash.",
      },
    },
  },

  book: {
    intro: {
      eyebrow: "Book & contact",
      title: "Book on WhatsApp",
    },
    steps: [
      "Message us with your dates and number of guests.",
      "We confirm availability and rate.",
      `Arrive from ${BUSINESS.checkIn}.`,
    ],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Is breakfast included?",
        a: "Yes, with double bed and twin rooms: banana pancakes or scrambled eggs on the terrace. For the single room, ask on WhatsApp.",
      },
      {
        q: "Are bathrooms shared?",
        a: "Yes, all rooms share bathrooms, with hot water available.",
      },
      {
        q: "Can I store my backpack?",
        a: "Yes, free of charge, while you trek in the canyon.",
      },
      {
        q: "Can I shower when I'm back from the canyon?",
        a: "Yes, the shower is free after your canyon activities.",
      },
      { q: "Is there parking?", a: "Yes, outside the hostel." },
      {
        q: "How do I get here from Arequipa?",
        a: "By bus: Trasandino, Andalucía or tourist bus. See times on the Getting here page.",
      },
      {
        q: "Can I book the bus to Puno?",
        a: "Yes, we book it for you. Message us on WhatsApp.",
      },
      {
        q: "How late can I cancel?",
        a: "Up to 24 hours before arrival.",
      },
    ],
  },

  notices: {
    rates: (date: string) =>
      `Rates provided by the hostel. Last updated: ${date}. Confirm your final rate and availability on WhatsApp.`,
    buses: (date: string) =>
      `Schedules provided by the hostel. Last updated: ${date}. Times may change: confirm with the bus company before you travel.`,
  },

  wa: {
    general:
      "Hi, I'd like to check availability at Cabanaconde Backpackers. Dates: __ · Guests: __",
    room: (type: string) => `Hi, I'm interested in a ${type} from __ to __ for __ guest(s)`,
    puno: "Hi, I'd like to book the Cabanaconde–Puno bus for __",
  },

  errors: {
    notFound: {
      heading: "Page not found",
      body: "The page you're looking for doesn't exist or has been moved.",
      goHome: "Go home",
    },
    boundary: {
      heading: "This page didn't load",
      body: "Something went wrong on our end. You can try refreshing or head back home.",
      retry: "Try again",
      goHome: "Go home",
    },
  },
};
