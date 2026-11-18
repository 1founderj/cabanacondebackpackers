// Página de error de último recurso (SSR catastrófico). No importa el
// diccionario completo a propósito: si i18n falla, esta página debe seguir
// renderizando. Por eso lleva sus textos mínimos inline.
import { DEFAULT_LOCALE, type Locale } from "../content/locale";

const TEXT = {
  es: {
    lang: "es",
    title: "Esta página no cargó",
    heading: "Esta página no cargó",
    body: "Algo falló de nuestro lado. Puedes intentar actualizar o volver al inicio.",
    retry: "Reintentar",
    home: "Ir al inicio",
  },
  en: {
    lang: "en",
    title: "This page didn't load",
    heading: "This page didn't load",
    body: "Something went wrong on our end. You can try refreshing or head back home.",
    retry: "Try again",
    home: "Go home",
  },
  pt: {
    lang: "pt",
    title: "Esta página não carregou",
    heading: "Esta página não carregou",
    body: "Algo falhou do nosso lado. Tente atualizar ou volte ao início.",
    retry: "Tentar novamente",
    home: "Ir ao início",
  },
  de: {
    lang: "de",
    title: "Diese Seite wurde nicht geladen",
    heading: "Diese Seite wurde nicht geladen",
    body: "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie, die Seite neu zu laden, oder kehren Sie zur Startseite zurück.",
    retry: "Erneut versuchen",
    home: "Zur Startseite",
  },
  fr: {
    lang: "fr",
    title: "Cette page n'a pas chargé",
    heading: "Cette page n'a pas chargé",
    body: "Une erreur s'est produite de notre côté. Essayez d'actualiser ou retournez à l'accueil.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
  },
} satisfies Record<Locale, Record<string, string>>;

export function renderErrorPage(locale: Locale = DEFAULT_LOCALE): string {
  const t = TEXT[locale];
  return `<!doctype html>
<html lang="${t.lang}">
  <head>
    <meta charset="utf-8" />
    <title>${t.title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>${t.heading}</h1>
      <p>${t.body}</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">${t.retry}</button>
        <a class="secondary" href="/">${t.home}</a>
      </div>
    </div>
  </body>
</html>`;
}
