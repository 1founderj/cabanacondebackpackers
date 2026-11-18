# Traducciones

Cada idioma es **un solo archivo** en esta carpeta. El español (`es.ts`) es la
referencia: define la forma del diccionario, y TypeScript obliga a los demás a
tener exactamente las mismas claves.

| Archivo | Idioma | Estado |
| --- | --- | --- |
| `es.ts` | Español (por defecto) | ✅ Publicado |
| `en.ts` | Inglés | ✅ Publicado |
| `pt.ts` | Portugués (pt-BR) | 🚧 Estructura lista, 179 `TODO:` |

Los **datos** (teléfono, precios, buses, fecha de actualización) no se traducen:
viven en `../site-data.ts` y los diccionarios solo los interpolan.

## Estado de publicación

`TRANSLATED_LOCALES` en `../locale.ts` decide qué idiomas se **publican**:

- **En la lista** → aparece en el selector, recibe `hreflang` y se indexa.
- **Fuera de la lista** → sus URLs funcionan (para revisar en local) pero se
  sirven con `robots: noindex, nofollow` y no aparecen en el selector.

## Traducir `pt.ts` (portugués)

Es el caso actual: la estructura está completa y el archivo compila. Solo faltan
los textos.

1. Abre `src/content/locales/pt.ts`.
2. Sustituye cada valor `TODO: ...` por la traducción.
3. **No renombres ni borres claves.** Si falta una, `tsc` falla.
4. Respeta los huecos:
   - `__` → lo rellena el cliente en el mensaje de WhatsApp (ej. fechas).
   - `${...}` dentro de funciones → no lo traduzcas, sustitúyelo por su valor.
   - Las funciones (`count`, `room`, `rates`…) deben devolver un `string`.
5. Mide el avance (cuenta ocurrencias, no líneas):
   ```shell
   grep -o "TODO:" src/content/locales/pt.ts | wc -l    # 179 → 0
   ```
6. Revisa en local: http://localhost:8080/pt/quartos
7. Cuando queden 0, **publica el idioma**: añade `"pt"` a `TRANSLATED_LOCALES`
   en `../locale.ts`. Ese es el único cambio necesario.

### No traducir

Nombres propios y marcas: `Cabanaconde`, `Colca`, `Cruz del Cóndor`, `Sangalle`,
`Llahuar`, `San Juan de Chuccho`, `Tapay`, `Cosñirhua`, `Malata`, `AUTOCOLCA`,
`Trasandino`, `Andalucía`, `Wi-Fi`. Tampoco la moneda: `S/`.

### Ya traducido a propósito

- `label`, `shortLabel`, `htmlLang`, `ogLocale` (metadatos del idioma).
- `colca.ticket.link`, `colca.routes.items.*.route`, `gettingHere.buses.names`
  (excepto `Bus turístico`).
- `errors.notFound` y `errors.boundary`: un mensaje de error nunca debe mostrar
  un marcador `TODO` al usuario.

## Añadir otro idioma (ej. francés `fr`)

1. **`../locale.ts`** → añade `"fr"` a `LOCALES` y su locale de fecha a
   `DATE_LOCALES`.
2. **Copia** `es.ts` a `locales/fr.ts` y traduce.
3. **`../i18n.ts`** → añade `fr` a `DICTS`.
4. **`../site-data.ts`** → añade `fr` a cada página de `PATHS` (ej.
   `rooms: { es: "/habitaciones", en: "/en/rooms", fr: "/fr/chambres" }`).
5. **Rutas**: crea `src/routes/fr/<pagina>.tsx` copiando una ruta existente y
   cambiando `pageHead("fr", "rooms")` y `<RoomsPage lang="fr" />`.

`npx tsc --noEmit` te dice exactamente qué falta tras cada paso: los errores son
intencionales y actúan como checklist.

El selector de idioma, `<html lang>`, `hreflang`, la página 404 y los errores se
adaptan solos: no hay ningún `if (lang === "es")` que tocar.

## Reglas de calidad

- Los `<title>` deben estar traducidos de verdad, no copiados (hay un test que lo
  comprueba: `src/test/i18n.test.ts`).
- Un idioma **publicado** no puede contener ningún `TODO:` (también lo comprueba
  el test: falla si añades `"pt"` a `TRANSLATED_LOCALES` antes de terminar).
- No dupliques cadenas: si un texto se repite en 3 páginas, debe estar en
  `common`, no copiado 3 veces.
- Mantén el tono: frases cortas, tuteo en español, inglés directo.
