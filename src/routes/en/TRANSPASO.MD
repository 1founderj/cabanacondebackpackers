# TRASPASO — Publicar los 5 idiomas

Estado guardado: sesión interrumpida deliberadamente para continuar en otra.
**Objetivo:** `es`, `en`, `pt`, `de`, `fr` publicados y navegables en localhost.

---

## TL;DR (qué falta)

El sitio hoy sirve **3 idiomas: `es`, `en`, `pt`**.
`de` y `fr` **ya tienen traducción completa** pero **no están conectados** a la
aplicación.

Faltan 6 pasos mecánicos (detalle abajo):

1. Verificar `fr.ts` → `roomNames` (posible edición a medias).
2. `LOCALES` + `DATE_LOCALES` + `TRANSLATED_LOCALES` en `src/content/locale.ts`.
3. `DICTS` en `src/content/i18n.ts`.
4. `PATHS` en `src/content/site-data.ts`.
5. Crear 12 rutas: `src/routes/de/*` y `src/routes/fr/*`.
6. Validar (`tsc`, tests, build) y reiniciar el dev server.

---

## ⚠️ Punto 1 — Verificar `fr.ts` (hacer PRIMERO)

Dos ediciones a `fr.ts` devolvieron salida ambigua y **no se confirmaron**.
Comprobar:

```shell
cd /Users/userthink/Documents/5.cabanaconde-backpackers
sed -n '/roomNames: {/,/^  },/p' src/content/locales/fr.ts
```

Debe quedar (si no, aplicar el cambio):

```ts src/content/locales/fr.ts
  roomNames: {
    matrimonial: "Chambre lit double",
    doble: "Chambre twin",
    simple: "Chambre individuelle",
  },
```

**Por qué importa:** `roomNames` se usa como título de tarjeta *y* dentro del
mensaje de WhatsApp (`t.wa.room(room.name.toLowerCase())`). Con los valores
antiguos (`Lit double`, `Twin`, `Individuelle`) el mensaje decía
«une chambre lit double», y en alemán con `Einzel` decía «für ein einzel»
(no es una palabra).

Igual de importante: revisar que `de.ts` no tenga una línea rota. Debe leerse así:

```ts src/content/locales/de.ts
    room: (type) =>
      `Hallo, ich interessiere mich für ein ${type} vom __ bis __ für __ Person(en)`,
    puno: "Hallo, ich möchte den Bus Cabanaconde–Puno für den __ buchen",
```

---

## ✅ Ya hecho y verificado

### Diccionarios

| Archivo | Idioma | `TODO` | Estado |
| --- | --- | --- | --- |
| `src/content/locales/es.ts` | Español | 0 | ✅ referencia |
| `src/content/locales/en.ts` | Inglés | 0 | ✅ publicado |
| `src/content/locales/pt.ts` | Portugués | 0 | ✅ publicado |
| `src/content/locales/de.ts` | Alemán | 0 | ⚠️ traducido, **sin conectar** |
| `src/content/locales/fr.ts` | Francés | 0 | ⚠️ traducido, **sin conectar** |

`npx tsc --noEmit` dio `exit=0` con los 5 archivos presentes: **todos respetan la
forma `Dict`** (claves completas, funciones con la firma correcta).

### Correcciones de traducción ya aplicadas

| Archivo | Qué se cambió |
| --- | --- |
| `pt.ts` | `roomNames` → `Quarto de casal` / `Quarto duplo` / `Quarto individual`; `wa.room` → `um ${type}` (antes `um quarto ${type}`, duplicaba «quarto») |
| `de.ts` | `roomNames` → `Doppelzimmer` / `Zweibettzimmer` / `Einzelzimmer`; `includes.body` → «Die Bäder sind Gemeinschaftsbäder; Warmwasser ist verfügbar.»; `condor.body` → «bitte nur als Orientierung verstehen»; FAQ baños → «Haben alle Zimmer ein Gemeinschaftsbad?» |
| `fr.ts` | `roomNames` → ver punto 1 (sin confirmar) |

### Infraestructura de i18n (ya funcionando para `pt`)

- `src/content/locale.ts`
  - `LOCALES = ["es", "en", "pt"]`
  - `DATE_LOCALES` con `pt: "pt-BR"`
  - `TRANSLATED_LOCALES = ["es", "en"]` ← **aquí se publica un idioma**
  - `PUBLIC_LOCALES` (filtro de los publicados), `isTranslated()`
  - `localeFromPathname()` deduce el idioma del primer segmento de la URL (ya
    soporta `de`/`fr` sin tocar nada).
- `src/content/i18n.ts`
  - `DICTS = { es, en, pt }`
  - `pageHead()` añade `robots: noindex, nofollow` a los idiomas **no**
    publicados y `hreflang` solo de los publicados.
  - `localeLinks()` alimenta el selector con los publicados.
- `src/content/site-data.ts` → `PATHS` con `es`/`en`/`pt`.
- `src/lib/error-page.ts` → bloque `pt` añadido (la página de error de último
  recurso no usa diccionario a propósito).
- `src/components/site/LanguageMenu.tsx` → selector desplegable Radix (globo,
  check, teclado). **No hay que tocarlo**: lista `PUBLIC_LOCALES` solo.
- `src/components/site/SiteLayout.tsx` → usa `LanguageMenu`; el antiguo
  `LangSwitch` con `ES | EN` fue eliminado.
- `src/test/setup.ts` → polyfills de `ResizeObserver` / `pointerCapture` para Radix.
- Tests: `src/test/i18n.test.ts` (11) + `src/test/language-menu.test.tsx` (5) +
  `src/test/app-routing.test.tsx` (1) = **17 en verde** en ese momento.

---

## Paso 2 — `src/content/locale.ts`

```ts src/content/locale.ts
export const LOCALES = ["es", "en", "pt", "de", "fr"] as const;

export const TRANSLATED_LOCALES: readonly Locale[] = ["es", "en", "pt", "de", "fr"];

export const DATE_LOCALES: Record<Locale, string> = {
  es: "es-PE",
  en: "en-GB",
  pt: "pt-BR",
  de: "de-DE",
  fr: "fr-FR",
};
```

> Publicar = añadir el código a `TRANSLATED_LOCALES`. Mientras un idioma esté
> fuera, sus URLs funcionan pero llevan `noindex` y no salen en el selector.

## Paso 3 — `src/content/i18n.ts`

```ts src/content/i18n.ts
import { de } from "./locales/de";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { pt } from "./locales/pt";
// ...
const DICTS: Record<Locale, Dict> = { es, en, pt, de, fr };
```

## Paso 4 — `src/content/site-data.ts` (`PATHS`)

```ts src/content/site-data.ts
export const PATHS = {
  home: { es: "/", en: "/en", pt: "/pt", de: "/de", fr: "/fr" },
  rooms: { es: "/habitaciones", en: "/en/rooms", pt: "/pt/quartos", de: "/de/zimmer", fr: "/fr/chambres" },
  services: { es: "/servicios", en: "/en/services", pt: "/pt/servicos", de: "/de/leistungen", fr: "/fr/services" },
  colca: { es: "/colca", en: "/en/colca", pt: "/pt/colca", de: "/de/colca", fr: "/fr/colca" },
  gettingHere: { es: "/como-llegar", en: "/en/getting-here", pt: "/pt/como-chegar", de: "/de/anreise", fr: "/fr/comment-venir" },
  book: { es: "/reservar", en: "/en/book", pt: "/pt/reservar", de: "/de/buchen", fr: "/fr/reserver" },
} satisfies Record<string, Record<Locale, string>>;
```

Las `satisfies` obligan a que ningún idioma se quede sin ruta: si falta una,
`tsc` falla y sirve de checklist.

## Paso 5 — Rutas (12 archivos)

Copiar el patrón de `src/routes/pt/*.tsx` cambiando idioma y componente.

**Alemán** — `src/routes/de/`: `index.tsx`, `zimmer.tsx`, `leistungen.tsx`,
`colca.tsx`, `anreise.tsx`, `buchen.tsx`

**Francés** — `src/routes/fr/`: `index.tsx`, `chambres.tsx`, `services.tsx`,
`colca.tsx`, `comment-venir.tsx`, `reserver.tsx`

```tsx src/routes/de/zimmer.tsx
import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/zimmer")({
  head: () => pageHead("de", "rooms"),
  component: () => <RoomsPage lang="de" />,
});
```

```tsx src/routes/fr/chambres.tsx
import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/chambres")({
  head: () => pageHead("fr", "rooms"),
  component: () => <RoomsPage lang="fr" />,
});
```

El resto es idéntico cambiando `pageHead(<lang>, "<page>")` y
`<XxxPage lang="<lang>" />`. Mapa página → componente:

| `PageKey` | Componente |
| --- | --- |
| `home` | `HomePage` |
| `rooms` | `RoomsPage` |
| `services` | `ServicesPage` |
| `colca` | `ColcaPage` |
| `gettingHere` | `GettingHerePage` |
| `book` | `BookPage` |

> El route tree se regenera solo al arrancar el dev server.

---

## Paso 6 — Validar

```shell
cd /Users/userthink/Documents/5.cabanaconde-backpackers
npx tsc --noEmit
npx vitest run
npm run build
```

Esperado: 0 errores de tipos, **17+ tests en verde** (los tests recorren
`LOCALES` y `PUBLIC_LOCALES` dinámicamente, así que cubren `de`/`fr` solos).

Tests que deben pasar sí o sí con 5 idiomas:

- `no quedan textos sin traducir` → falla si un idioma publicado conserva `TODO:`.
- `mantienen la estructura del diccionario de referencia` → compara la forma de
  cada diccionario con `es.ts`.
- `las rutas no colisionan entre idiomas` → URLs completas únicas.
- `el selector de idioma solo ofrece idiomas publicados` → 5 opciones.
- `marca los idiomas en preparación como noindex` → ninguno lleva `robots` si
  los 5 están publicados.

Reiniciar el servidor (el anterior puede seguir vivo):

```shell
pkill -f vite
cd /Users/userthink/Documents/5.cabanaconde-backpackers && nohup npm run dev > /tmp/dev.log 2>&1 &
```

Comprobar las 30 rutas (6 páginas × 5 idiomas):

```shell
for p in / /habitaciones /en/rooms /pt/quartos /de/zimmer /fr/chambres \
         /de/leistungen /fr/services /de/colca /fr/colca \
         /de/anreise /fr/comment-venir /de/buchen /fr/reserver; do
  printf "%s  %s\n" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:8080$p)" "$p"
done
```

Todas deben devolver `200`, con `lang="de"` / `lang="fr"` en el `<html>`.

---

## Detalles / decisiones a respetar

- **Nombres propios sin traducir:** Cabanaconde, Colca, Cruz del Cóndor,
  Sangalle, Llahuar, San Juan de Chuccho, Tapay, Cosñirhua, Malata, AUTOCOLCA,
  Trasandino, Andalucía, Wi-Fi. Moneda: `S/`.
- **Huecos `__`**: los rellena el cliente en el mensaje de WhatsApp (fechas,
  personas). Los 5 idiomas tienen 6 cada uno; no deben perderse.
- **`wa.room`** recibe el nombre de la habitación en minúsculas y lo inserta con
  artículo propio (`um`, `ein`, `une`…). Si se toca `roomNames`, revisar ese
  mensaje.
- **`errors.notFound` / `errors.boundary`** están traducidos a propósito: un
  mensaje de error nunca debe mostrar un `TODO`.
- No existe sitemap (`public/robots.txt` es estático y permisivo). Si se quiere
  SEO multi-idioma completo, el siguiente paso sería generar `/sitemap.xml` con
  `hreflang` para las 30 URLs.

---

## Comandos rápidos de diagnóstico

```shell
# ¿quedan textos sin traducir en algún idioma?
for f in es en pt de fr; do echo "$f: $(grep -o 'TODO:' src/content/locales/$f.ts | wc -l | tr -d ' ')"; done

# ¿está de/fr conectados?
grep -n "de\b\|fr\b" src/content/locale.ts src/content/i18n.ts | head

# ¿existen las rutas?
ls src/routes/de src/routes/fr
```

---

## Riesgo conocido

La única incógnita es el **punto 1** (`roomNames` en `fr.ts` y la línea
`wa.room`/`puno` en `de.ts`). Si algo se aplicó a medias, `tsc` lo cantará como
error de sintaxis. Resolver eso primero y el resto es copiar y pegar.

Applying
⌘ ⌫ Cancel
