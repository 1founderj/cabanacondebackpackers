import { n as __exportAll } from "../_runtime.mjs";
//#region node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll({
	a: () => localeFromPathname,
	default: () => server_default,
	i: () => isTranslated,
	n: () => DATE_LOCALES,
	r: () => PUBLIC_LOCALES,
	t: () => renderErrorPage
});
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
var LOCALES = [
	"es",
	"en",
	"pt",
	"de",
	"fr"
];
/**
* Idiomas 100 % traducidos. Solo estos se ofrecen en el selector de idioma y en
* `hreflang`. Los demás existen (rutas y diccionario) pero se sirven con
* `noindex` para poder revisarlos en local sin publicarlos.
*
* Hoy están los cinco completos. Para añadir uno nuevo, termínalo primero y
* luego agrégalo aquí: es el único cambio necesario para publicarlo.
*/
var TRANSLATED_LOCALES = [
	"es",
	"en",
	"pt",
	"de",
	"fr"
];
function isTranslated(locale) {
	return TRANSLATED_LOCALES.includes(locale);
}
/** Idiomas visibles para el usuario (selector + hreflang). */
var PUBLIC_LOCALES = LOCALES.filter(isTranslated);
/** Locale BCP 47 usado para formatear fechas. */
var DATE_LOCALES = {
	es: "es-PE",
	en: "en-GB",
	pt: "pt-BR",
	de: "de-DE",
	fr: "fr-FR"
};
function isLocale(value) {
	return LOCALES.includes(value);
}
/** Deducir el idioma de una URL: /en/rooms → "en", /habitaciones → "es". */
function localeFromPathname(pathname) {
	const first = pathname.split("/")[1]?.toLowerCase() ?? "";
	return isLocale(first) ? first : "es";
}
var TEXT = {
	es: {
		lang: "es",
		title: "Esta página no cargó",
		heading: "Esta página no cargó",
		body: "Algo falló de nuestro lado. Puedes intentar actualizar o volver al inicio.",
		retry: "Reintentar",
		home: "Ir al inicio"
	},
	en: {
		lang: "en",
		title: "This page didn't load",
		heading: "This page didn't load",
		body: "Something went wrong on our end. You can try refreshing or head back home.",
		retry: "Try again",
		home: "Go home"
	},
	pt: {
		lang: "pt",
		title: "Esta página não carregou",
		heading: "Esta página não carregou",
		body: "Algo falhou do nosso lado. Tente atualizar ou volte ao início.",
		retry: "Tentar novamente",
		home: "Ir ao início"
	},
	de: {
		lang: "de",
		title: "Diese Seite wurde nicht geladen",
		heading: "Diese Seite wurde nicht geladen",
		body: "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie, die Seite neu zu laden, oder kehren Sie zur Startseite zurück.",
		retry: "Erneut versuchen",
		home: "Zur Startseite"
	},
	fr: {
		lang: "fr",
		title: "Cette page n'a pas chargé",
		heading: "Cette page n'a pas chargé",
		body: "Une erreur s'est produite de notre côté. Essayez d'actualiser ou retournez à l'accueil.",
		retry: "Réessayer",
		home: "Retour à l'accueil"
	}
};
function renderErrorPage(locale = "es") {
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
function requestLocale(request) {
	try {
		return localeFromPathname(new URL(request.url).pathname);
	} catch {
		return localeFromPathname("/");
	}
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-C9nNxVK2.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response, locale) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(locale), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	const locale = requestLocale(request);
	try {
		return await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx), locale);
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(locale), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { renderErrorPage as a, localeFromPathname as i, PUBLIC_LOCALES as n, ssr_exports as o, isTranslated as r, DATE_LOCALES as t };
