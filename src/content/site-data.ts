// Única fuente de verdad de los DATOS: teléfono, tarifas, buses y fecha de actualización.
// Los TEXTOS viven en src/content/locales/<idioma>.ts.
// Edita aquí los datos y toda la web se actualiza en todos los idiomas.

import { DATE_LOCALES, type Locale } from "./locale";

export { DEFAULT_LOCALE, LOCALES, type Locale } from "./locale";

export const LAST_UPDATED = "2026-10-30";

/** Dominio público del hostal, usado para las URLs absolutas de Open Graph. */
export const SITE_URL = "https://www.cabanacondebackpackers.com";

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

/** Empresas de bus. El nombre visible de cada una está en el diccionario (gettingHere.buses.names). */
export type BusCompany = "Trasandino" | "Andalucía" | "Bus turístico";

export const BUSES: { company: BusCompany; times: string[] }[] = [
  { company: "Trasandino", times: ["12:00", "01:00"] },
  { company: "Andalucía", times: ["13:00"] },
  { company: "Bus turístico", times: ["03:00"] },
];

export function formatDate(iso: string, locale: Locale) {
  const [y = 2026, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(DATE_LOCALES[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Rutas por idioma. El `satisfies` obliga a que cada página exista en TODOS los
 * idiomas de LOCALES: si añades un idioma y olvidas una ruta, falla el typecheck.
 */
export const PATHS = {
  home: { es: "/", en: "/en", pt: "/pt", de: "/de", fr: "/fr" },
  rooms: {
    es: "/habitaciones",
    en: "/en/rooms",
    pt: "/pt/quartos",
    de: "/de/zimmer",
    fr: "/fr/chambres",
  },
  services: {
    es: "/servicios",
    en: "/en/services",
    pt: "/pt/servicos",
    de: "/de/leistungen",
    fr: "/fr/services",
  },
  colca: { es: "/colca", en: "/en/colca", pt: "/pt/colca", de: "/de/colca", fr: "/fr/colca" },
  gettingHere: {
    es: "/como-llegar",
    en: "/en/getting-here",
    pt: "/pt/como-chegar",
    de: "/de/anreise",
    fr: "/fr/comment-venir",
  },
  book: {
    es: "/reservar",
    en: "/en/book",
    pt: "/pt/reservar",
    de: "/de/buchen",
    fr: "/fr/reserver",
  },
  gallery: {
    es: "/galeria",
    en: "/en/gallery",
    pt: "/pt/galeria",
    de: "/de/galerie",
    fr: "/fr/galerie",
  },
} satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PATHS;

export function pathTo(page: PageKey, locale: Locale): string {
  return PATHS[page][locale];
}
