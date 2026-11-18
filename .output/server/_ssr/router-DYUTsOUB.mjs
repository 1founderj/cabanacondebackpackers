import { r as __toESM } from "../_runtime.mjs";
import { i as localeFromPathname } from "./ssr.mjs";
import { i as PATHS, s as getDict, u as pageHead } from "./i18n-CLAnqQVp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DYUTsOUB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CkYkWYOV.css";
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
var Route$18 = createRootRouteWithContext()({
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
				content: "Lovable"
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
				href: "/favicon.ico",
				type: "image/x-icon"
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
	const { queryClient } = Route$18.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$17 = () => import("./routes-DIs51B7C.mjs");
var Route$17 = createFileRoute("/")({
	head: () => pageHead("es", "home"),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./colca-DLiNjCzC.mjs");
var Route$16 = createFileRoute("/colca")({
	head: () => pageHead("es", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./como-llegar-CW8yG-Re.mjs");
var Route$15 = createFileRoute("/como-llegar")({
	head: () => pageHead("es", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./habitaciones-vy1SnDj8.mjs");
var Route$14 = createFileRoute("/habitaciones")({
	head: () => pageHead("es", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./reservar-Dw_KyRYg.mjs");
var Route$13 = createFileRoute("/reservar")({
	head: () => pageHead("es", "book"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./servicios-BOS86qrp.mjs");
var Route$12 = createFileRoute("/servicios")({
	head: () => pageHead("es", "services"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./en-BC88wdpt.mjs");
var Route$11 = createFileRoute("/en/")({
	head: () => pageHead("en", "home"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./book-qeQIbldO.mjs");
var Route$10 = createFileRoute("/en/book")({
	head: () => pageHead("en", "book"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./colca-CoKBOu4T.mjs");
var Route$9 = createFileRoute("/en/colca")({
	head: () => pageHead("en", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./getting-here-DHXdbfQQ.mjs");
var Route$8 = createFileRoute("/en/getting-here")({
	head: () => pageHead("en", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./rooms-tbHnYCJe.mjs");
var Route$7 = createFileRoute("/en/rooms")({
	head: () => pageHead("en", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./services-CRWC832X.mjs");
var Route$6 = createFileRoute("/en/services")({
	head: () => pageHead("en", "services"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./pt-DlG67kLw.mjs");
var Route$5 = createFileRoute("/pt/")({
	head: () => pageHead("pt", "home"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./colca-B_WPsSpm.mjs");
var Route$4 = createFileRoute("/pt/colca")({
	head: () => pageHead("pt", "colca"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./como-chegar-D60kDhn9.mjs");
var Route$3 = createFileRoute("/pt/como-chegar")({
	head: () => pageHead("pt", "gettingHere"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./quartos-UEXOkFmR.mjs");
var Route$2 = createFileRoute("/pt/quartos")({
	head: () => pageHead("pt", "rooms"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./reservar-DLlJ9o57.mjs");
var Route$1 = createFileRoute("/pt/reservar")({
	head: () => pageHead("pt", "book"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./servicos-u9P9uKfO.mjs");
var Route = createFileRoute("/pt/servicos")({
	head: () => pageHead("pt", "services"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$17.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$18
});
var ColcaRoute = Route$16.update({
	id: "/colca",
	path: "/colca",
	getParentRoute: () => Route$18
});
var ComoLlegarRoute = Route$15.update({
	id: "/como-llegar",
	path: "/como-llegar",
	getParentRoute: () => Route$18
});
var HabitacionesRoute = Route$14.update({
	id: "/habitaciones",
	path: "/habitaciones",
	getParentRoute: () => Route$18
});
var ReservarRoute = Route$13.update({
	id: "/reservar",
	path: "/reservar",
	getParentRoute: () => Route$18
});
var ServiciosRoute = Route$12.update({
	id: "/servicios",
	path: "/servicios",
	getParentRoute: () => Route$18
});
var EnIndexRoute = Route$11.update({
	id: "/en/",
	path: "/en/",
	getParentRoute: () => Route$18
});
var EnBookRoute = Route$10.update({
	id: "/en/book",
	path: "/en/book",
	getParentRoute: () => Route$18
});
var EnColcaRoute = Route$9.update({
	id: "/en/colca",
	path: "/en/colca",
	getParentRoute: () => Route$18
});
var EnGettingHereRoute = Route$8.update({
	id: "/en/getting-here",
	path: "/en/getting-here",
	getParentRoute: () => Route$18
});
var EnRoomsRoute = Route$7.update({
	id: "/en/rooms",
	path: "/en/rooms",
	getParentRoute: () => Route$18
});
var EnServicesRoute = Route$6.update({
	id: "/en/services",
	path: "/en/services",
	getParentRoute: () => Route$18
});
var PtIndexRoute = Route$5.update({
	id: "/pt/",
	path: "/pt/",
	getParentRoute: () => Route$18
});
var rootRouteChildren = {
	IndexRoute,
	ColcaRoute,
	ComoLlegarRoute,
	HabitacionesRoute,
	ReservarRoute,
	ServiciosRoute,
	EnBookRoute,
	EnColcaRoute,
	EnGettingHereRoute,
	EnRoomsRoute,
	EnServicesRoute,
	PtColcaRoute: Route$4.update({
		id: "/pt/colca",
		path: "/pt/colca",
		getParentRoute: () => Route$18
	}),
	PtComoChegarRoute: Route$3.update({
		id: "/pt/como-chegar",
		path: "/pt/como-chegar",
		getParentRoute: () => Route$18
	}),
	PtQuartosRoute: Route$2.update({
		id: "/pt/quartos",
		path: "/pt/quartos",
		getParentRoute: () => Route$18
	}),
	PtReservarRoute: Route$1.update({
		id: "/pt/reservar",
		path: "/pt/reservar",
		getParentRoute: () => Route$18
	}),
	PtServicosRoute: Route.update({
		id: "/pt/servicos",
		path: "/pt/servicos",
		getParentRoute: () => Route$18
	}),
	EnIndexRoute,
	PtIndexRoute
};
var routeTree = Route$18._addFileChildren(rootRouteChildren)._addFileTypes();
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
