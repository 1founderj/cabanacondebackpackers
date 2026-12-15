// Francés (fr). Traducción completa de es.ts.

import { BUSINESS, MIN_PRICE, TOTAL_ROOMS } from "../site-data";
import type { Dict } from "../i18n";

export const fr: Dict = {
  label: "Français",
  shortLabel: "FR",
  htmlLang: "fr",
  ogLocale: "fr_FR",

  meta: {
    home: {
      title: "Cabanaconde Backpackers | Auberge sur la Plaza de Armas, Colca",
      description:
        "Auberge sur la Plaza de Armas de Cabanaconde. Petit-déjeuner inclus dans les chambres lit double et twin, bagagerie gratuite et transport à Cruz del Cóndor. Réservez par WhatsApp.",
    },
    rooms: {
      title: "Chambres et tarifs | Cabanaconde Backpackers",
      description:
        "Chambres lit double, twin et individuelle avec salle de bain partagée à Cabanaconde. Tarifs par WhatsApp.",
    },
    services: {
      title: "Services de l'auberge | Cabanaconde Backpackers",
      description:
        "Petit-déjeuner, eau chaude, Wi-Fi, bagagerie et douche gratuites pour les randonneurs, transport à Cruz del Cóndor.",
    },
    colca: {
      title: "Colca et excursions depuis Cabanaconde | Cabanaconde Backpackers",
      description:
        "Planifiez votre visite du canyon de Colca : Cruz del Cóndor, itinéraires vers Sangalle et Llahuar, billet touristique.",
    },
    gettingHere: {
      title: "Comment venir et bus | Cabanaconde Backpackers",
      description:
        "Emplacement sur la Plaza de Armas de Cabanaconde et horaires de bus depuis Arequipa.",
    },
    book: {
      title: "Réserver et contact | Cabanaconde Backpackers",
      description: "Réservez par WhatsApp au +51 901 929 226. Politiques et questions fréquentes.",
    },
    gallery: {
      title: "Galerie photo de Cabanaconde et du canyon de Colca | Cabanaconde Backpackers",
      description:
        "Photos de Cabanaconde, de la Plaza de Armas, du musée Juanita, de l'oasis de Sangalle et des belvédères du canyon de Colca.",
    },
  },

  nav: {
    main: "Principal",
    footer: "Pied de page",
    language: "Langue",
    home: "Accueil",
    rooms: "Chambres",
    services: "Services",
    colca: "Colca",
    gettingHere: "Comment venir",
    gallery: "Galerie",
    book: "Réserver et contact",
    bookShort: "Réserver",
  },

  layout: {
    skip: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    contact: "Contact",
    whatsappPhone: "WhatsApp / Téléphone :",
    explore: "Explorer",
    onPlaza: "Sur la Plaza de Armas de Cabanaconde",
    checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
    disclaimer:
      "Informations fournies par l'auberge. Tarifs et horaires peuvent changer : confirmez par WhatsApp.",
  },

  common: {
    bookWhatsapp: "Réserver par WhatsApp",
    seeRooms: "Voir les chambres",
    ask: "Demander",
    orCall: "ou appeler le",
    openMaps: "Ouvrir dans Google Maps",
    allServices: "Tous les services",
    detailsAndRates: "Détails et tarifs",
    busesAndMap: "Bus et carte",
    askWhatsapp: "Demander par WhatsApp",
  },

  roomNames: {
    matrimonial: "Chambre lit double",
    doble: "Chambre twin",
    simple: "Chambre individuelle",
  },

  home: {
    eyebrow: "Cabanaconde · Canyon de Colca",
    titleBefore: "Cabanaconde Backpackers, votre base sur la ",
    titleAccent: "Plaza de Armas",
    titleAfter: ".",
    subtitle:
      "Sept chambres simples, petit-déjeuner inclus dans les chambres lit double et twin, et tout ce dont vous avez besoin avant et après le canyon.",
    quickFacts: {
      aria: "Informations rapides",
      from: "À partir de",
      fromValue: `S/ ${MIN_PRICE}`,
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Petit-déjeuner (lit double/twin)",
      breakfastValue: "Inclus",
    },
    trek: {
      eyebrow: "Pour les randonneurs du canyon",
      title: "Avant et après votre trek, nous sommes là.",
      steps: [
        {
          n: "01",
          title: "Bagagerie gratuite",
          body: "Laissez votre sac avant de descendre dans le canyon, sans frais.",
        },
        {
          n: "02",
          title: "Douche gratuite au retour",
          body: "Après votre activité dans le canyon, prenez une douche.",
        },
        {
          n: "03",
          title: "Cartes de randonnée",
          body: "Nous vous orientons avec des cartes avant de partir.",
        },
        {
          n: "04",
          title: "Transport",
          body: "Vers Cruz del Cóndor et le canyon. Demandez les horaires par WhatsApp.",
        },
      ],
    },
    terrace: {
      eyebrow: "Petit-déjeuner sur la terrasse",
      title: "Crêpes à la banane ou œufs brouillés, avec les montagnes en face.",
      body: "Servi sur la terrasse avec vue sur les montagnes. Inclus dans les chambres lit double et twin.",
    },
    roomsSection: {
      title: "Chambres",
    },
    roomCard: {
      describe: (count) => `${count} ${count > 1 ? "chambres" : "chambre"} · salle de bain partagée`,
      breakfastChip: "Avec petit-déjeuner",
    },
    location: {
      eyebrow: "Comment venir",
      title: "Sur la Plaza de Armas de Cabanaconde.",
    },
    finalCta: {
      title: "Vous venez au Colca ?",
      body: "Écrivez-nous avec vos dates et le nombre de personnes.",
    },
  },

  rooms: {
    intro: {
      eyebrow: "Chambres",
      title: "Chambres et tarifs",
      body: `${TOTAL_ROOMS} chambres, toutes avec salle de bain partagée. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
    },
    card: {
      count: (n) => `${n} ${n > 1 ? "chambres" : "chambre"}`,
      sharedBathroom: "Salle de bain partagée",
      hotWater: "Eau chaude disponible",
      wifi: "Wi-Fi",
      breakfastIncluded: "Petit-déjeuner inclus",
      breakfastAsk: "Petit-déjeuner : demandez par WhatsApp",
    },
    includes: {
      title: "Ce qui est inclus",
      body: "Petit-déjeuner avec crêpes à la banane ou œufs brouillés, servi sur la terrasse avec vue sur les montagnes (lit double et twin). Les salles de bain sont partagées, avec eau chaude disponible.",
    },
    policies: {
      title: "Politiques",
      checkIn: "Check-in",
      checkOut: "Check-out",
      cancellation: "Annulation",
      cancellationValue: "Jusqu'à 24 heures avant",
    },
  },

  services: {
    intro: {
      eyebrow: "Services",
      title: "Services",
      body: "L'essentiel pour se reposer et pour votre aventure au Colca.",
    },
    groups: [
      {
        title: "Pendant votre séjour",
        items: [
          {
            name: "Petit-déjeuner",
            body: "Crêpes à la banane ou œufs brouillés, sur la terrasse. Inclus dans les chambres lit double et twin.",
          },
          { name: "Eau chaude", body: "Disponible." },
          { name: "Wi-Fi", body: "Disponible." },
        ],
      },
      {
        title: "Pour votre activité dans le canyon",
        items: [
          { name: "Bagagerie", body: "Gratuite." },
          { name: "Douche", body: "Gratuite après vos activités dans le canyon." },
          { name: "Cartes de randonnée", body: "Disponibles." },
          {
            name: "Transport",
            body: "Vers Cruz del Cóndor et le canyon. Demandez horaires et tarifs par WhatsApp.",
          },
        ],
      },
      {
        title: "À l'auberge",
        items: [
          { name: "Restaurant", body: "Demandez horaires et tarifs par WhatsApp." },
          { name: "Blanchisserie", body: "Demandez horaires et tarifs par WhatsApp." },
          { name: "Parking", body: "À l'extérieur de l'auberge." },
        ],
      },
      {
        title: "Réservations que nous gérons",
        items: [
          { name: "Bus Cabanaconde–Puno", body: "Réservez-le avec nous par WhatsApp." },
        ],
      },
    ],
  },

  colca: {
    intro: {
      eyebrow: "Planifier",
      title: "Explorez le canyon de Colca depuis Cabanaconde",
      notice:
        "Informations de planification de la destination. Cabanaconde Backpackers vous oriente, prête des cartes et organise le transport vers Cruz del Cóndor et le canyon ; nous n'opérons pas de visites guidées.",
    },
    condor: {
      title: "Cruz del Cóndor",
      body: "Point de vue pour observer les condors. Les sources locales recommandent d'y aller tôt (env. 7h00–10h00) ; à titre indicatif.",
    },
    ticket: {
      title: "Billet touristique et espèces",
      body: "L'entrée au Colca nécessite le billet touristique d'AUTOCOLCA : confirmez tarifs et conditions en vigueur à la source officielle. Emportez des espèces : les sources locales indiquent qu'il n'y a pas de distributeur à Cabanaconde.",
      link: "AUTOCOLCA",
    },
    routes: {
      caption: "Itinéraires depuis Cabanaconde (estimations)",
      route: "Itinéraire",
      difficulty: "Difficulté",
      duration: "Durée estimée",
      items: [
        {
          route: "Cabanaconde – Sangalle (Oasis)",
          difficulty: "Élevée",
          duration: "≈ 6–6,5 h",
        },
        {
          route: "Cabanaconde – Llahuar",
          difficulty: "Modérée",
          duration: "≈ 5–5,5 h",
        },
        {
          route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
          difficulty: "Variable",
          duration: "Selon l'itinéraire",
        },
      ],
      notice: (date) =>
        `Durées approximatives ; elles dépendent de votre rythme, de l'altitude, de la météo et du dénivelé. Emportez de l'eau, de la crème solaire et des couches chaudes. Vérifié : ${date}.`,
    },
  },

  gettingHere: {
    intro: {
      eyebrow: "Emplacement et bus",
      title: "Comment venir à Cabanaconde Backpackers",
      body: "Nous sommes sur la Plaza de Armas de Cabanaconde.",
    },
    buses: {
      caption: "Bus Arequipa → Cabanaconde",
      company: "Compagnie",
      departure: "Départ",
      names: {
        Trasandino: "Trasandino",
        Andalucía: "Andalucía",
        "Bus turístico": "Bus touristique",
      },
    },
    columns: {
      puno: {
        title: "Cabanaconde ↔ Puno",
        body: "Vous pouvez réserver le bus pour Puno avec nous.",
        button: "Réserver le bus pour Puno",
      },
      local: {
        title: "Transport local",
        body: "Nous organisons le transport vers Cruz del Cóndor et le canyon. Détails par WhatsApp.",
      },
      parking: {
        title: "Parking et espèces",
        body: "Parking à l'extérieur de l'auberge. Nous vous recommandons d'apporter des espèces.",
      },
    },
  },

  book: {
    intro: {
      eyebrow: "Réserver et contact",
      title: "Réservez par WhatsApp",
    },
    steps: [
      "Écrivez-nous avec vos dates et le nombre de personnes.",
      "Nous confirmons la disponibilité et le tarif.",
      `Arrivez à partir de ${BUSINESS.checkIn}.`,
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Le petit-déjeuner est-il inclus ?",
        a: "Oui, dans les chambres lit double et twin : crêpes à la banane ou œufs brouillés sur la terrasse. Pour l'individuelle, demandez par WhatsApp.",
      },
      {
        q: "Les salles de bain sont-elles partagées ?",
        a: "Oui, toutes les chambres ont une salle de bain partagée, avec eau chaude disponible.",
      },
      {
        q: "Puis-je laisser mon sac ?",
        a: "Oui, gratuitement, pendant votre trek dans le canyon.",
      },
      {
        q: "Puis-je prendre une douche au retour du canyon ?",
        a: "Oui, la douche est gratuite après vos activités dans le canyon.",
      },
      { q: "Y a-t-il un parking ?", a: "Oui, à l'extérieur de l'auberge." },
      {
        q: "Comment venir depuis Arequipa ?",
        a: "En bus : Trasandino, Andalucía ou bus touristique. Voir les horaires sur la page Comment venir.",
      },
      {
        q: "Puis-je réserver le bus pour Puno ?",
        a: "Oui, nous le réservons pour vous. Écrivez-nous par WhatsApp.",
      },
      {
        q: "Jusqu'à quand puis-je annuler ?",
        a: "Jusqu'à 24 heures avant votre arrivée.",
      },
    ],
  },

  notices: {
    rates: (date) =>
      `Tarifs fournis par l'auberge. Dernière mise à jour : ${date}. Confirmez votre tarif final et la disponibilité par WhatsApp.`,
    buses: (date) =>
      `Horaires fournis par l'auberge. Dernière mise à jour : ${date}. Les horaires peuvent changer : confirmez avec la compagnie avant de voyager.`,
  },

  wa: {
    general:
      "Bonjour, je souhaiterais vérifier la disponibilité au Cabanaconde Backpackers. Dates : __ · Personnes : __",
    room: (type) =>
      `Bonjour, je suis intéressé(e) par une chambre ${type} du __ au __ pour __ personne(s)`,    puno: "Bonjour, je souhaiterais réserver le bus Cabanaconde–Puno pour le __",
  },

  errors: {
    notFound: {
      heading: "Page non trouvée",
      body: "La page que vous cherchez n'existe pas ou a été déplacée.",
      goHome: "Retour à l'accueil",
    },
    boundary: {
      heading: "Cette page n'a pas chargé",
      body: "Une erreur s'est produite de notre côté. Essayez d'actualiser ou retournez à l'accueil.",
      retry: "Réessayer",
      goHome: "Retour à l'accueil",
    },
  },
};