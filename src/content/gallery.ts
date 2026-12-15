// Fotos del destino y del cañón. Los textos (título, descripción y alt) viven
// en src/content/locales/<idioma>.ts, bajo la clave `gallery.items`.

export type GalleryCategory = "cabanaconde" | "colca" | "sangalle";

export const GALLERY_IMAGES = [
  {
    id: "oasis",
    file: "oasis-sangalle.jpg",
    thumb: "oasis-sangalle-800.jpg",
    width: 1600,
    height: 1200,
    thumbWidth: 800,
    thumbHeight: 600,
    category: "sangalle",
  },
  {
    id: "sendero",
    file: "colca-sendero.jpg",
    thumb: "colca-sendero-800.jpg",
    width: 1600,
    height: 1200,
    thumbWidth: 800,
    thumbHeight: 600,
    category: "colca",
  },
  {
    id: "plaza",
    file: "plaza-cabanaconde.jpg",
    thumb: null,
    width: 515,
    height: 388,
    thumbWidth: null,
    thumbHeight: null,
    category: "cabanaconde",
  },
  {
    id: "viajeros",
    file: "colca-viajeros.jpg",
    thumb: "colca-viajeros-800.jpg",
    width: 1600,
    height: 1067,
    thumbWidth: 800,
    thumbHeight: 533,
    category: "colca",
  },
  {
    id: "aerea",
    file: "cabanaconde-aerea.jpg",
    thumb: null,
    width: 638,
    height: 480,
    thumbWidth: null,
    thumbHeight: null,
    category: "cabanaconde",
  },
  {
    id: "nubes",
    file: "colca-nubes.jpg",
    thumb: "colca-nubes-800.jpg",
    width: 1600,
    height: 1067,
    thumbWidth: 800,
    thumbHeight: 533,
    category: "colca",
  },
  {
    id: "museo",
    file: "museo-juanita.jpg",
    thumb: null,
    width: 494,
    height: 619,
    thumbWidth: null,
    thumbHeight: null,
    category: "cabanaconde",
  },
  {
    id: "noche",
    file: "cabanaconde-noche.jpg",
    thumb: null,
    width: 515,
    height: 388,
    thumbWidth: null,
    thumbHeight: null,
    category: "cabanaconde",
  },
  {
    id: "miradores",
    file: "colca-miradores.jpg",
    thumb: "colca-miradores-800.jpg",
    width: 1600,
    height: 1067,
    thumbWidth: 800,
    thumbHeight: 533,
    category: "colca",
  },
] as const;

export type GalleryImage = (typeof GALLERY_IMAGES)[number];
export type GalleryId = GalleryImage["id"];

/** Filtros de la galería, en el orden en que se muestran. */
export const GALLERY_FILTERS = ["all", "cabanaconde", "colca", "sangalle"] as const;
export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

/** Selección de fotos que se muestra en la portada. */
export const HOME_GALLERY_IDS: readonly GalleryId[] = [
  "oasis",
  "plaza",
  "sendero",
  "museo",
  "aerea",
  "noche",
];

export function galleryImage(id: GalleryId): GalleryImage {
  const image = GALLERY_IMAGES.find((item) => item.id === id);
  if (!image) throw new Error(`Imagen de galería desconocida: ${id}`);
  return image;
}
