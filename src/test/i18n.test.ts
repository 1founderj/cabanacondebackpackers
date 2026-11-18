import { describe, expect, it } from "vitest";
import { getDict, localeLinks, pageHead } from "@/content/i18n";
import { isTranslated, PUBLIC_LOCALES, TRANSLATED_LOCALES } from "@/content/locale";
import { LOCALES, PATHS, type PageKey } from "@/content/site-data";

const PAGES = Object.keys(PATHS) as PageKey[];

/** Texto aún sin traducir en los diccionarios en preparación. */
const TODO = "TODO:";

describe("i18n · todos los idiomas", () => {
  it("cada idioma tiene ruta y metadatos para todas las páginas", () => {
    for (const locale of LOCALES) {
      for (const page of PAGES) {
        const { title, description } = getDict(locale).meta[page];
        expect(title.length, `${locale}/${page} title`).toBeGreaterThan(0);
        expect(description.length, `${locale}/${page} description`).toBeGreaterThan(0);
        expect(PATHS[page][locale]).toMatch(/^\//);
      }
    }
  });

  it("las rutas no colisionan dentro de un mismo idioma", () => {
    for (const locale of LOCALES) {
      const paths = PAGES.map((page) => PATHS[page][locale]);
      expect(new Set(paths).size, `rutas duplicadas en ${locale}`).toBe(PAGES.length);
    }
  });

  it("las rutas no colisionan entre idiomas", () => {
    const all = LOCALES.flatMap((locale) => PAGES.map((page) => PATHS[page][locale]));
    expect(new Set(all).size, "dos páginas comparten URL").toBe(all.length);
  });
});

describe("i18n · idiomas publicados", () => {
  it("no quedan textos sin traducir", () => {
    for (const locale of TRANSLATED_LOCALES) {
      const dict = getDict(locale);
      expect(JSON.stringify(dict), `${locale} tiene TODO pendientes`).not.toContain(TODO);
    }
  });

  it("los metadatos tienen longitud suficiente para buscadores", () => {
    for (const locale of TRANSLATED_LOCALES) {
      for (const page of PAGES) {
        const { title, description } = getDict(locale).meta[page];
        expect(title.length, `${locale}/${page} title corto`).toBeGreaterThan(10);
        expect(description.length, `${locale}/${page} description corta`).toBeGreaterThan(40);
      }
    }
  });

  it("los títulos SEO están traducidos de verdad, no copiados", () => {
    for (const page of PAGES) {
      const titles = PUBLIC_LOCALES.map((locale) => getDict(locale).meta[page].title);
      expect(new Set(titles).size, `${page} repite título`).toBe(PUBLIC_LOCALES.length);
    }
  });

  it("hreflang incluye todos los idiomas publicados más x-default", () => {
    const langs = pageHead("es", "rooms").links.map((link) => link.hrefLang);
    expect(langs).toContain("x-default");
    for (const locale of PUBLIC_LOCALES) expect(langs).toContain(locale);
  });

  it("no se anuncian idiomas sin traducir", () => {
    const langs = pageHead("es", "rooms").links.map((link) => link.hrefLang);
    for (const locale of LOCALES) {
      if (!isTranslated(locale)) {
        expect(langs, `${locale} no debe estar en hreflang`).not.toContain(locale);
      }
    }
  });

  it("el selector de idioma solo ofrece idiomas publicados", () => {
    const offered = localeLinks("rooms", "es").map((link) => link.locale);
    expect(offered).toEqual([...PUBLIC_LOCALES]);
    for (const link of localeLinks("rooms", "es")) {
      expect(link.href).toBe(PATHS.rooms[link.locale]);
    }
  });

  it("marca los idiomas en preparación como noindex", () => {
    for (const locale of LOCALES) {
      const robots = pageHead(locale, "home").meta.find(
        (meta) => "name" in meta && meta.name === "robots",
      );
      if (isTranslated(locale)) {
        expect(robots, `${locale} no debe ser noindex`).toBeUndefined();
      } else {
        expect(robots?.content, `${locale} debe ser noindex`).toContain("noindex");
      }
    }
  });
});

describe("i18n · diccionarios en preparación", () => {
  const pending = LOCALES.filter((locale) => !isTranslated(locale));

  it("mantienen la estructura del diccionario de referencia", () => {
    const shape = (value: unknown): unknown =>
      Array.isArray(value)
        ? value.map(shape)
        : value && typeof value === "object"
          ? Object.fromEntries(
              Object.keys(value)
                .sort()
                .map((key) => [key, shape((value as Record<string, unknown>)[key])]),
            )
          : typeof value;

    for (const locale of pending) {
      expect(shape(getDict(locale)), `${locale} no coincide con es.ts`).toEqual(
        shape(getDict("es")),
      );
    }
  });
});
