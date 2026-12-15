// Diccionario en español. Es la REFERENCIA: define la forma (keys) que todos los
// demás idiomas deben cumplir. Para traducir, copia este archivo, renómbralo al
// código del idioma y traduce solo los valores.

import { BUSINESS, MIN_PRICE, TOTAL_ROOMS } from "../site-data";

export const es = {
  /** Nombre del idioma en su propio idioma. */
  label: "Español",
  /** Etiqueta corta para el selector. */
  shortLabel: "ES",
  htmlLang: "es",
  ogLocale: "es_PE",

  meta: {
    home: {
      title: "Cabanaconde Backpackers | Hostal en la Plaza de Armas, Colca",
      description:
        "Hostal en la Plaza de Armas de Cabanaconde. Desayuno incluido en las habitaciones matrimonial y doble, mochilas gratis y transporte a Cruz del Cóndor. Reserva por WhatsApp.",
    },
    rooms: {
      title: "Habitaciones y tarifas | Cabanaconde Backpackers",
      description:
        "Habitaciones matrimonial, doble y simple con baño compartido en Cabanaconde. Consulta tarifas por WhatsApp.",
    },
    services: {
      title: "Servicios | Cabanaconde Backpackers",
      description:
        "Desayuno, agua caliente, Wi-Fi, mochilas y ducha gratis para trekkers, transporte a Cruz del Cóndor.",
    },
    colca: {
      title: "Colca y excursiones desde Cabanaconde | Cabanaconde Backpackers",
      description:
        "Planifica tu visita al Cañón del Colca: Cruz del Cóndor, rutas a Sangalle y Llahuar, boleto turístico.",
    },
    gettingHere: {
      title: "Cómo llegar y buses | Cabanaconde Backpackers",
      description:
        "Ubicación en la Plaza de Armas de Cabanaconde y horarios de buses desde Arequipa.",
    },
    book: {
      title: "Reservar y contacto | Cabanaconde Backpackers",
      description: "Reserva por WhatsApp al +51 901 929 226. Políticas y preguntas frecuentes.",
    },
    gallery: {
      title: "Galería de fotos de Cabanaconde y el Colca | Cabanaconde Backpackers",
      description:
        "Fotos de Cabanaconde, la Plaza de Armas, el Museo Juanita, el Oasis de Sangalle y los miradores del Cañón del Colca.",
    },
  },

  nav: {
    main: "Principal",
    footer: "Pie de página",
    language: "Idioma",
    home: "Inicio",
    rooms: "Habitaciones",
    services: "Servicios",
    colca: "Colca",
    gettingHere: "Cómo llegar",
    gallery: "Galería",
    book: "Reservar y contacto",
    bookShort: "Reservar",
  },

  layout: {
    skip: "Saltar al contenido",
    openMenu: "Abrir menú",
    contact: "Contacto",
    whatsappPhone: "WhatsApp / Teléfono:",
    explore: "Explora",
    onPlaza: "En la Plaza de Armas de Cabanaconde",
    checkInOut: (checkIn: string, checkOut: string) =>
      `Check-in ${checkIn} · Check-out ${checkOut}`,
    disclaimer:
      "Datos informados por el hostal. Tarifas y horarios pueden cambiar: confirma por WhatsApp.",
  },

  common: {
    bookWhatsapp: "Reservar por WhatsApp",
    seeRooms: "Ver habitaciones",
    ask: "Consultar",
    orCall: "o llama al",
    openMaps: "Abrir en Google Maps",
    allServices: "Todos los servicios",
    detailsAndRates: "Ver detalles y tarifas",
    busesAndMap: "Ver buses y mapa",
    askWhatsapp: "Consultar por WhatsApp",
  },

  roomNames: {
    matrimonial: "Matrimonial",
    doble: "Doble",
    simple: "Simple",
  },

  home: {
    eyebrow: "Cabanaconde · Cañón del Colca",
    titleBefore: "Cabanaconde Backpackers, tu base en la ",
    titleAccent: "Plaza de Armas",
    titleAfter: ".",
    subtitle:
      "Siete habitaciones sencillas, desayuno incluido en las habitaciones matrimonial y doble, y todo lo que necesitas antes y después del cañón.",
    quickFacts: {
      aria: "Datos rápidos",
      from: "Desde",
      fromValue: `S/ ${MIN_PRICE}`,
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Desayuno en matrimonial y doble",
      breakfastValue: "Incluido",
    },
    trek: {
      eyebrow: "Para quienes van al cañón",
      title: "Antes y después del trekking, aquí te esperamos.",
      steps: [
        {
          n: "01",
          title: "Mochilas gratis",
          body: "Deja tu mochila antes de bajar al cañón, sin costo.",
        },
        {
          n: "02",
          title: "Ducha gratis al volver",
          body: "Después de tu actividad en el cañón, date una ducha.",
        },
        { n: "03", title: "Mapas de trekking", body: "Te orientamos con mapas antes de salir." },
        {
          n: "04",
          title: "Transporte",
          body: "A Cruz del Cóndor y al cañón. Consulta horarios por WhatsApp.",
        },
      ],
    },
    terrace: {
      eyebrow: "Desayuno en la terraza",
      title: "Panqueques de plátano o huevos revueltos, con las montañas enfrente.",
      body: "Servido en la terraza con vistas a las montañas. Incluido en las habitaciones matrimonial y doble.",
    },
    roomsSection: {
      title: "Habitaciones",
    },
    roomCard: {
      describe: (count: number) =>
        `${count} ${count > 1 ? "habitaciones" : "habitación"} · baño compartido`,
      breakfastChip: "Con desayuno",
    },
    location: {
      eyebrow: "Cómo llegar",
      title: "En la Plaza de Armas de Cabanaconde.",
    },
    finalCta: {
      title: "¿Vienes al Colca?",
      body: "Escríbenos con tus fechas y número de personas.",
    },
  },

  rooms: {
    intro: {
      eyebrow: "Habitaciones",
      title: "Habitaciones y tarifas",
      body: `${TOTAL_ROOMS} habitaciones, todas con baño compartido. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
    },
    card: {
      count: (n: number) => `${n} ${n > 1 ? "habitaciones" : "habitación"}`,
      sharedBathroom: "Baño compartido",
      hotWater: "Agua caliente disponible",
      wifi: "Wi-Fi",
      breakfastIncluded: "Desayuno incluido",
      breakfastAsk: "Desayuno: consulta por WhatsApp",
    },
    includes: {
      title: "Qué incluye",
      body: "Desayuno con panqueques de plátano o huevos revueltos, servido en la terraza con vistas a las montañas (matrimonial y doble). Los baños son compartidos, con agua caliente disponible.",
    },
    policies: {
      title: "Políticas",
      checkIn: "Check-in",
      checkOut: "Check-out",
      cancellation: "Cancelación",
      cancellationValue: "Hasta 24 horas antes",
    },
  },

  services: {
    intro: {
      eyebrow: "Servicios",
      title: "Servicios",
      body: "Lo esencial para descansar y para tu aventura en el Colca.",
    },
    groups: [
      {
        title: "En tu estadía",
        items: [
          {
            name: "Desayuno",
            body: "Panqueques de plátano o huevos revueltos, en la terraza. En las habitaciones matrimonial y doble.",
          },
          { name: "Agua caliente", body: "Disponible." },
          { name: "Wi-Fi", body: "Disponible." },
        ],
      },
      {
        title: "Para tu actividad en el cañón",
        items: [
          { name: "Guardar mochilas", body: "Gratis." },
          {
            name: "Ducha",
            body: "Gratis después de tus actividades en el cañón.",
          },
          { name: "Mapas de trekking", body: "Disponibles." },
          {
            name: "Transporte",
            body: "A Cruz del Cóndor y al cañón. Consulta horarios y tarifas por WhatsApp.",
          },
        ],
      },
      {
        title: "En el hostal",
        items: [
          { name: "Restaurante", body: "Consulta horarios y tarifas por WhatsApp." },
          { name: "Lavandería", body: "Consulta horarios y tarifas por WhatsApp." },
          { name: "Estacionamiento", body: "Afuera del hostal." },
        ],
      },
      {
        title: "Reservas que gestionamos",
        items: [
          {
            name: "Bus Cabanaconde–Puno",
            body: "Resérvalo con nosotros por WhatsApp.",
          },
        ],
      },
    ],
  },

  colca: {
    intro: {
      eyebrow: "Planifica",
      title: "Explora el Cañón del Colca desde Cabanaconde",
      notice:
        "Información de planificación del destino. Cabanaconde Backpackers te orienta, te presta mapas y organiza transporte a Cruz del Cóndor y al cañón; no operamos tours guiados.",
    },
    condor: {
      title: "Cruz del Cóndor",
      body: "Mirador para ver cóndores. Fuentes locales recomiendan ir temprano (aprox. 7:00–10:00); tómalo como orientación.",
    },
    ticket: {
      title: "Boleto turístico y efectivo",
      body: "El ingreso al Colca requiere boleto turístico de AUTOCOLCA: confirma tarifa y condiciones vigentes en la fuente oficial. Lleva efectivo: fuentes locales indican que no hay cajero en Cabanaconde.",
      link: "AUTOCOLCA",
    },
    routes: {
      caption: "Rutas desde Cabanaconde (estimaciones)",
      route: "Ruta",
      difficulty: "Dificultad",
      duration: "Duración estimada",
      items: [
        {
          route: "Cabanaconde – Sangalle (Oasis)",
          difficulty: "Alta",
          duration: "≈ 6–6,5 h",
        },
        {
          route: "Cabanaconde – Llahuar",
          difficulty: "Moderada",
          duration: "≈ 5–5,5 h",
        },
        {
          route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
          difficulty: "Variable",
          duration: "Según ruta",
        },
      ],
      notice: (date: string) =>
        `Duraciones aproximadas; dependen de tu ritmo, la altitud, el clima y el desnivel. Lleva agua, protector solar y capas de abrigo. Revisado: ${date}.`,
    },
  },

  gettingHere: {
    intro: {
      eyebrow: "Ubicación y buses",
      title: "Cómo llegar a Cabanaconde Backpackers",
      body: "Estamos en la Plaza de Armas de Cabanaconde.",
    },
    buses: {
      caption: "Buses Arequipa → Cabanaconde",
      company: "Empresa",
      departure: "Salida",
      /** Nombre visible de cada empresa, indexado por el nombre de site-data. */
      names: {
        Trasandino: "Trasandino",
        Andalucía: "Andalucía",
        "Bus turístico": "Bus turístico",
      },
    },
    columns: {
      puno: {
        title: "Cabanaconde ↔ Puno",
        body: "Puedes reservar el bus a Puno con nosotros.",
        button: "Reservar bus a Puno",
      },
      local: {
        title: "Transporte local",
        body: "Organizamos transporte a Cruz del Cóndor y al cañón. Detalles por WhatsApp.",
      },
      parking: {
        title: "Estacionamiento y efectivo",
        body: "Estacionamiento afuera del hostal. Te recomendamos traer efectivo.",
      },
    },
  },

  book: {
    intro: {
      eyebrow: "Reservar y contacto",
      title: "Reserva por WhatsApp",
    },
    steps: [
      "Escríbenos con tus fechas y número de personas.",
      "Te confirmamos disponibilidad y tarifa.",
      `Llega desde las ${BUSINESS.checkIn}.`,
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Incluye desayuno?",
        a: "Sí, en las habitaciones matrimonial y doble: panqueques de plátano o huevos revueltos en la terraza. Para la simple, consulta por WhatsApp.",
      },
      {
        q: "¿Los baños son compartidos?",
        a: "Sí, todas las habitaciones tienen baño compartido, con agua caliente disponible.",
      },
      {
        q: "¿Puedo guardar mi mochila?",
        a: "Sí, gratis, mientras haces tu trekking en el cañón.",
      },
      {
        q: "¿Puedo ducharme al volver del cañón?",
        a: "Sí, la ducha es gratis después de tus actividades en el cañón.",
      },
      { q: "¿Hay estacionamiento?", a: "Sí, afuera del hostal." },
      {
        q: "¿Cómo llego desde Arequipa?",
        a: "En bus: Trasandino, Andalucía o bus turístico. Revisa horarios en la página Cómo llegar.",
      },
      {
        q: "¿Puedo reservar el bus a Puno?",
        a: "Sí, lo reservamos por ti. Escríbenos por WhatsApp.",
      },
      {
        q: "¿Hasta cuándo puedo cancelar?",
        a: "Hasta 24 horas antes de tu llegada.",
      },
    ],
  },

  notices: {
    rates: (date: string) =>
      `Tarifas informadas por el hostal. Última actualización: ${date}. Confirma tu tarifa final y la disponibilidad por WhatsApp.`,
    buses: (date: string) =>
      `Horarios informados por el hostal. Última actualización: ${date}. Los horarios pueden cambiar: confirma con la empresa antes de viajar.`,
  },

  /** Mensajes que se precargan al abrir WhatsApp. */
  wa: {
    general:
      "Hola, quisiera consultar disponibilidad en Cabanaconde Backpackers. Fechas: __ · Personas: __",
    room: (type: string) =>
      `Hola, me interesa una habitación ${type} del __ al __ para __ persona(s)`,
    puno: "Hola, quisiera reservar el bus Cabanaconde–Puno para el día __",
  },

  errors: {
    notFound: {
      heading: "Página no encontrada",
      body: "La página que buscas no existe o se ha movido.",
      goHome: "Ir al inicio",
    },
    boundary: {
      heading: "Esta página no cargó",
      body: "Algo falló de nuestro lado. Intenta actualizar o vuelve al inicio.",
      retry: "Reintentar",
      goHome: "Ir al inicio",
    },
  },
};
