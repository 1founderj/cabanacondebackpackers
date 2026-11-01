// Única fuente de verdad: teléfono, tarifas, buses y fecha de actualización.
// Edita aquí y toda la web se actualiza.

export type Lang = "es" | "en";

export const LAST_UPDATED = "2026-10-30";

export const BUSINESS = {
  name: "Cabanaconde Backpackers",
  descriptor: "Plaza de Armas",
  fullName: "Cabanaconde Backpackers – Plaza de Armas",
  phoneDisplay: "+51 901 929 226",
  phoneE164: "+51901929226",
  whatsapp: "51901929226",
  locality: "Cabanaconde, Caylloma, Arequipa, Perú",
  mapsQuery: "Cabanaconde Backpackers Hostel plaza de armas",
  checkIn: "12:00",
  checkOut: "11:00",
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS.mapsQuery,
)}`;

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type RoomId = "matrimonial" | "doble" | "simple";

export const ROOMS: {
  id: RoomId;
  count: number;
  price: number;
  breakfast: boolean | null; // null = por confirmar
}[] = [
  { id: "matrimonial", count: 4, price: 75, breakfast: true },
  { id: "doble", count: 2, price: 75, breakfast: true },
  { id: "simple", count: 1, price: 60, breakfast: null },
];

export const MIN_PRICE = Math.min(...ROOMS.map((r) => r.price));
export const TOTAL_ROOMS = ROOMS.reduce((n, r) => n + r.count, 0);

export const BUSES: { company: string; times: string[] }[] = [
  { company: "Trasandino", times: ["12:00", "01:00"] },
  { company: "Andalucía", times: ["13:00"] },
  { company: "Bus turístico", times: ["03:00"] },
];

export function formatDate(iso: string, lang: Lang) {
  const [y = 2026, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "es" ? "es-PE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const PATHS = {
  home: { es: "/", en: "/en" },
  rooms: { es: "/habitaciones", en: "/en/rooms" },
  services: { es: "/servicios", en: "/en/services" },
  colca: { es: "/colca", en: "/en/colca" },
  gettingHere: { es: "/como-llegar", en: "/en/getting-here" },
  book: { es: "/reservar", en: "/en/book" },
} as const;

export type PageKey = keyof typeof PATHS;

export const WA_MESSAGES = {
  general: {
    es: "Hola, quisiera consultar disponibilidad en Cabanaconde Backpackers. Fechas: __ · Personas: __",
    en: "Hi, I'd like to check availability at Cabanaconde Backpackers. Dates: __ · Guests: __",
  },
  room: {
    es: (type: string) => `Hola, me interesa una habitación ${type} del __ al __ para __ persona(s)`,
    en: (type: string) => `Hi, I'm interested in a ${type} from __ to __ for __ guest(s)`,
  },
  puno: {
    es: "Hola, quisiera reservar el bus Cabanaconde–Puno para el día __",
    en: "Hi, I'd like to book the Cabanaconde–Puno bus for __",
  },
};

export function pageHead(lang: Lang, page: PageKey, title: string, description: string) {
  const other: Lang = lang === "es" ? "en" : "es";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: lang === "es" ? "es_PE" : "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", hrefLang: lang, href: PATHS[page][lang] },
      { rel: "alternate", hrefLang: other, href: PATHS[page][other] },
      { rel: "alternate", hrefLang: "x-default", href: PATHS[page].es },
    ],
  };
}
