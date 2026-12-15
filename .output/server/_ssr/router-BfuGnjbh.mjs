import { r as __toESM } from "../_runtime.mjs";
import { i as localeFromPathname } from "./ssr.mjs";
import { i as PATHS, s as getDict, u as pageHead } from "./i18n-B-iZLbA5.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BfuGnjbh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles--TqSrVJ5.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
/** Idioma de la página actual, deducido de la URL (/en/... → inglés). */
function useLocale() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return localeFromPathname(pathname);
}
function NotFoundComponent() {
	const locale = useLocale();
	const text = getDict(locale).errors.notFound;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: text.heading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: text.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: PATHS.home[locale],
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: text.goHome
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const locale = useLocale();
	const text = getDict(locale).errors.boundary;
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: text.heading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: text.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: text.retry
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: PATHS.home[locale],
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: text.goHome
					})]
				})
			]
		})
	});
}
var Route$35 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Cabanaconde Backpackers" },
			{
				name: "description",
				content: "Hostal en la Plaza de Armas de Cabanaconde"
			},
			{
				name: "author",
				content: "Cabanaconde Backpackers"
			},
			{
				name: "theme-color",
				content: "#f7f2ea"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=Inter:wght@400;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	const locale = useLocale();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: getDict(locale).htmlLang,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$35.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$34 = () => import("./routes-BvZba9Yn.mjs");
var Route$34 = createFileRoute("/")({
	head: () => pageHead("es", "home"),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./colca-DFDNgXZ0.mjs");
var Route$33 = createFileRoute("/colca")({
	head: () => pageHead("es", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$33, "component")
});
var $$splitComponentImporter$32 = () => import("./como-llegar-DlYGz6_Z.mjs");
var Route$32 = createFileRoute("/como-llegar")({
	head: () => pageHead("es", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./galeria-CCqEXcIh.mjs");
var Route$31 = createFileRoute("/galeria")({
	head: () => pageHead("es", "gallery"),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./habitaciones-C68QqpAB.mjs");
var Route$30 = createFileRoute("/habitaciones")({
	head: () => pageHead("es", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./reservar-B8gowFkn.mjs");
var Route$29 = createFileRoute("/reservar")({
	head: () => pageHead("es", "book"),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./servicios-DA_EGwkQ.mjs");
var Route$28 = createFileRoute("/servicios")({
	head: () => pageHead("es", "services"),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("./de-Bn3F5qBD.mjs");
var Route$27 = createFileRoute("/de/")({
	head: () => pageHead("de", "home"),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./anreise-CUG93JPV.mjs");
var Route$26 = createFileRoute("/de/anreise")({
	head: () => pageHead("de", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./buchen-Cq96Us6c.mjs");
var Route$25 = createFileRoute("/de/buchen")({
	head: () => pageHead("de", "book"),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./colca-BklCO6DR.mjs");
var Route$24 = createFileRoute("/de/colca")({
	head: () => pageHead("de", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./galerie-yUD6cbW4.mjs");
var Route$23 = createFileRoute("/de/galerie")({
	head: () => pageHead("de", "gallery"),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./leistungen-CyYGVadS.mjs");
var Route$22 = createFileRoute("/de/leistungen")({
	head: () => pageHead("de", "services"),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./zimmer-CLrhEcV7.mjs");
var Route$21 = createFileRoute("/de/zimmer")({
	head: () => pageHead("de", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./en-DwSqMBdL.mjs");
var Route$20 = createFileRoute("/en/")({
	head: () => pageHead("en", "home"),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./book-CYzWwagk.mjs");
var Route$19 = createFileRoute("/en/book")({
	head: () => pageHead("en", "book"),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./colca-DDneydFJ.mjs");
var Route$18 = createFileRoute("/en/colca")({
	head: () => pageHead("en", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./gallery--2sb8F8i.mjs");
var Route$17 = createFileRoute("/en/gallery")({
	head: () => pageHead("en", "gallery"),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./getting-here-DwbU79zj.mjs");
var Route$16 = createFileRoute("/en/getting-here")({
	head: () => pageHead("en", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./rooms-Dk_KNEUq.mjs");
var Route$15 = createFileRoute("/en/rooms")({
	head: () => pageHead("en", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./services-DS4H-g0h.mjs");
var Route$14 = createFileRoute("/en/services")({
	head: () => pageHead("en", "services"),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./fr-C6XMGqHC.mjs");
var Route$13 = createFileRoute("/fr/")({
	head: () => pageHead("fr", "home"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./chambres-C4AlgT_b.mjs");
var Route$12 = createFileRoute("/fr/chambres")({
	head: () => pageHead("fr", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./colca-CgqbqVDQ.mjs");
var Route$11 = createFileRoute("/fr/colca")({
	head: () => pageHead("fr", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./comment-venir-Da1LLadk.mjs");
var Route$10 = createFileRoute("/fr/comment-venir")({
	head: () => pageHead("fr", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./galerie-BUAp3JsJ.mjs");
var Route$9 = createFileRoute("/fr/galerie")({
	head: () => pageHead("fr", "gallery"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./reserver-7VA99uGK.mjs");
var Route$8 = createFileRoute("/fr/reserver")({
	head: () => pageHead("fr", "book"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./services-CGXyC8_9.mjs");
var Route$7 = createFileRoute("/fr/services")({
	head: () => pageHead("fr", "services"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./pt-DDqwEJdv.mjs");
var Route$6 = createFileRoute("/pt/")({
	head: () => pageHead("pt", "home"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./colca-B0mLW2k9.mjs");
var Route$5 = createFileRoute("/pt/colca")({
	head: () => pageHead("pt", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./como-chegar-CrkX4mKg.mjs");
var Route$4 = createFileRoute("/pt/como-chegar")({
	head: () => pageHead("pt", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./galeria-WwrkLCin.mjs");
var Route$3 = createFileRoute("/pt/galeria")({
	head: () => pageHead("pt", "gallery"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./quartos-jomxZfk6.mjs");
var Route$2 = createFileRoute("/pt/quartos")({
	head: () => pageHead("pt", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./reservar-C4ZaEbon.mjs");
var Route$1 = createFileRoute("/pt/reservar")({
	head: () => pageHead("pt", "book"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./servicos-CcH5eDBK.mjs");
var Route = createFileRoute("/pt/servicos")({
	head: () => pageHead("pt", "services"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$34.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$35
});
var ColcaRoute = Route$33.update({
	id: "/colca",
	path: "/colca",
	getParentRoute: () => Route$35
});
var ComoLlegarRoute = Route$32.update({
	id: "/como-llegar",
	path: "/como-llegar",
	getParentRoute: () => Route$35
});
var GaleriaRoute = Route$31.update({
	id: "/galeria",
	path: "/galeria",
	getParentRoute: () => Route$35
});
var HabitacionesRoute = Route$30.update({
	id: "/habitaciones",
	path: "/habitaciones",
	getParentRoute: () => Route$35
});
var ReservarRoute = Route$29.update({
	id: "/reservar",
	path: "/reservar",
	getParentRoute: () => Route$35
});
var ServiciosRoute = Route$28.update({
	id: "/servicios",
	path: "/servicios",
	getParentRoute: () => Route$35
});
var DeIndexRoute = Route$27.update({
	id: "/de/",
	path: "/de/",
	getParentRoute: () => Route$35
});
var DeAnreiseRoute = Route$26.update({
	id: "/de/anreise",
	path: "/de/anreise",
	getParentRoute: () => Route$35
});
var DeBuchenRoute = Route$25.update({
	id: "/de/buchen",
	path: "/de/buchen",
	getParentRoute: () => Route$35
});
var DeColcaRoute = Route$24.update({
	id: "/de/colca",
	path: "/de/colca",
	getParentRoute: () => Route$35
});
var DeGalerieRoute = Route$23.update({
	id: "/de/galerie",
	path: "/de/galerie",
	getParentRoute: () => Route$35
});
var DeLeistungenRoute = Route$22.update({
	id: "/de/leistungen",
	path: "/de/leistungen",
	getParentRoute: () => Route$35
});
var DeZimmerRoute = Route$21.update({
	id: "/de/zimmer",
	path: "/de/zimmer",
	getParentRoute: () => Route$35
});
var EnIndexRoute = Route$20.update({
	id: "/en/",
	path: "/en/",
	getParentRoute: () => Route$35
});
var EnBookRoute = Route$19.update({
	id: "/en/book",
	path: "/en/book",
	getParentRoute: () => Route$35
});
var EnColcaRoute = Route$18.update({
	id: "/en/colca",
	path: "/en/colca",
	getParentRoute: () => Route$35
});
var EnGalleryRoute = Route$17.update({
	id: "/en/gallery",
	path: "/en/gallery",
	getParentRoute: () => Route$35
});
var EnGettingHereRoute = Route$16.update({
	id: "/en/getting-here",
	path: "/en/getting-here",
	getParentRoute: () => Route$35
});
var EnRoomsRoute = Route$15.update({
	id: "/en/rooms",
	path: "/en/rooms",
	getParentRoute: () => Route$35
});
var EnServicesRoute = Route$14.update({
	id: "/en/services",
	path: "/en/services",
	getParentRoute: () => Route$35
});
var FrIndexRoute = Route$13.update({
	id: "/fr/",
	path: "/fr/",
	getParentRoute: () => Route$35
});
var FrChambresRoute = Route$12.update({
	id: "/fr/chambres",
	path: "/fr/chambres",
	getParentRoute: () => Route$35
});
var FrColcaRoute = Route$11.update({
	id: "/fr/colca",
	path: "/fr/colca",
	getParentRoute: () => Route$35
});
var FrCommentVenirRoute = Route$10.update({
	id: "/fr/comment-venir",
	path: "/fr/comment-venir",
	getParentRoute: () => Route$35
});
var FrGalerieRoute = Route$9.update({
	id: "/fr/galerie",
	path: "/fr/galerie",
	getParentRoute: () => Route$35
});
var FrReserverRoute = Route$8.update({
	id: "/fr/reserver",
	path: "/fr/reserver",
	getParentRoute: () => Route$35
});
var FrServicesRoute = Route$7.update({
	id: "/fr/services",
	path: "/fr/services",
	getParentRoute: () => Route$35
});
var PtIndexRoute = Route$6.update({
	id: "/pt/",
	path: "/pt/",
	getParentRoute: () => Route$35
});
var rootRouteChildren = {
	IndexRoute,
	ColcaRoute,
	ComoLlegarRoute,
	GaleriaRoute,
	HabitacionesRoute,
	ReservarRoute,
	ServiciosRoute,
	DeAnreiseRoute,
	DeBuchenRoute,
	DeColcaRoute,
	DeGalerieRoute,
	DeLeistungenRoute,
	DeZimmerRoute,
	EnBookRoute,
	EnColcaRoute,
	EnGalleryRoute,
	EnGettingHereRoute,
	EnRoomsRoute,
	EnServicesRoute,
	FrChambresRoute,
	FrColcaRoute,
	FrCommentVenirRoute,
	FrGalerieRoute,
	FrReserverRoute,
	FrServicesRoute,
	PtColcaRoute: Route$5.update({
		id: "/pt/colca",
		path: "/pt/colca",
		getParentRoute: () => Route$35
	}),
	PtComoChegarRoute: Route$4.update({
		id: "/pt/como-chegar",
		path: "/pt/como-chegar",
		getParentRoute: () => Route$35
	}),
	PtGaleriaRoute: Route$3.update({
		id: "/pt/galeria",
		path: "/pt/galeria",
		getParentRoute: () => Route$35
	}),
	PtQuartosRoute: Route$2.update({
		id: "/pt/quartos",
		path: "/pt/quartos",
		getParentRoute: () => Route$35
	}),
	PtReservarRoute: Route$1.update({
		id: "/pt/reservar",
		path: "/pt/reservar",
		getParentRoute: () => Route$35
	}),
	PtServicosRoute: Route.update({
		id: "/pt/servicos",
		path: "/pt/servicos",
		getParentRoute: () => Route$35
	}),
	DeIndexRoute,
	EnIndexRoute,
	FrIndexRoute,
	PtIndexRoute
};
var routeTree = Route$35._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
