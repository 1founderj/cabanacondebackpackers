// Idiomas soportados por la web.
//
// Para añadir un idioma:
//   1. agrégalo a LOCALES y a DATE_LOCALES aquí abajo,
//   2. crea src/content/locales/<codigo>.ts copiando es.ts y traduciendo,
//   3. regístralo en DICTS de src/content/i18n.ts,
//   4. añade su ruta a cada entrada de PATHS en src/content/site-data.ts,
//   5. crea sus rutas en src/routes/<codigo>/.
// TypeScript te marcará cada uno de esos pasos si falta. Al terminar, añade el
// idioma a TRANSLATED_LOCALES para que se publique (selector, hreflang, index).

export const LOCALES = ["es", "en", "pt", "de", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

/**
 * Idiomas 100 % traducidos. Solo estos se ofrecen en el selector de idioma y en
 * `hreflang`. Los demás existen (rutas y diccionario) pero se sirven con
 * `noindex` para poder revisarlos en local sin publicarlos.
 *
 * Hoy están los cinco completos. Para añadir uno nuevo, termínalo primero y
 * luego agrégalo aquí: es el único cambio necesario para publicarlo.
 */
export const TRANSLATED_LOCALES: readonly Locale[] = ["es", "en", "pt", "de", "fr"];

export function isTranslated(locale: Locale): boolean {
  return TRANSLATED_LOCALES.includes(locale);
}

/** Idiomas visibles para el usuario (selector + hreflang). */
export const PUBLIC_LOCALES: readonly Locale[] = LOCALES.filter(isTranslated);

/** Locale BCP 47 usado para formatear fechas. */
export const DATE_LOCALES: Record<Locale, string> = {
  es: "es-PE",
  en: "en-GB",
  pt: "pt-BR",
  de: "de-DE",
  fr: "fr-FR",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Deducir el idioma de una URL: /en/rooms → "en", /habitaciones → "es". */
export function localeFromPathname(pathname: string): Locale {
  const first = pathname.split("/")[1]?.toLowerCase() ?? "";
  return isLocale(first) ? first : DEFAULT_LOCALE;
}
