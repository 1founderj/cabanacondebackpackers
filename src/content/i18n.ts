// Punto único de acceso a los textos (i18n).
//
// Uso en un componente:
//   const t = getDict(lang);
//   <h1>{t.home.titleBefore}</h1>

import { DEFAULT_LOCALE, PUBLIC_LOCALES, isTranslated, type Locale } from "./locale";
import { de } from "./locales/de";
import { en } from "./locales/en";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { pt } from "./locales/pt";
import { PATHS, SITE_URL, type PageKey } from "./site-data";

/** Forma del diccionario: el español es la referencia. */
export type Dict = typeof es;

const DICTS: Record<Locale, Dict> = { es, en, pt, de, fr };

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}

/** Imagen que se comparte al pegar una página en redes o WhatsApp. */
const SOCIAL_IMAGES: Partial<Record<PageKey, string>> = {
  home: "/images/colca-sendero.jpg",
  gallery: "/images/colca-sendero.jpg",
  colca: "/images/colca-viajeros.jpg",
  gettingHere: "/images/plaza-cabanaconde.jpg",
};

/** Metadatos SEO de una página, en el idioma pedido (título, descripción, hreflang). */
export function pageHead(locale: Locale, page: PageKey) {
  const dict = DICTS[locale];
  const { title, description } = dict.meta[page];
  const socialImage = `${SITE_URL}${SOCIAL_IMAGES[page] ?? "/images/oasis-sangalle.jpg"}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: dict.ogLocale },
      { property: "og:image", content: socialImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
      // Un idioma sin traducir no debe indexarse mientras se revisa.
      ...(isTranslated(locale) ? [] : [{ name: "robots", content: "noindex, nofollow" }]),
    ],
    links: [
      ...PUBLIC_LOCALES.map((l) => ({
        rel: "alternate",
        hrefLang: l,
        href: PATHS[page][l],
      })),
      { rel: "alternate", hrefLang: "x-default", href: PATHS[page][DEFAULT_LOCALE] },
    ],
  };
}

/** Enlaces del selector de idioma. Solo ofrece idiomas ya traducidos. */
export function localeLinks(page: PageKey, current: Locale) {
  return PUBLIC_LOCALES.map((locale) => ({
    locale,
    label: DICTS[locale].shortLabel,
    name: DICTS[locale].label,
    href: PATHS[page][locale],
    isCurrent: locale === current,
  }));
}
