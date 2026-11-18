globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.o)) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/1000000737.jpg": {
		"type": "image/jpeg",
		"etag": "\"19709-LNSSIc1z2y1itDpywfU4nX5Z6/o\"",
		"mtime": "2026-11-04T22:53:08.140Z",
		"size": 104201,
		"path": "../public/1000000737.jpg"
	},
	"/1000142127.jpg": {
		"type": "image/jpeg",
		"etag": "\"338b-X1oMlCMrqyuuP+Fz3ZjGMwvvc/U\"",
		"mtime": "2026-11-04T22:53:08.139Z",
		"size": 13195,
		"path": "../public/1000142127.jpg"
	},
	"/1000250044.jpg": {
		"type": "image/jpeg",
		"etag": "\"59cf-jQAr4/4Yot2OSuiR8dmqfwx0YUQ\"",
		"mtime": "2026-11-04T22:53:08.140Z",
		"size": 22991,
		"path": "../public/1000250044.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-11-04T22:53:08.142Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/book-DeVj0fhy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-9a7tQOLGa0Rky2v0Iu5k5nsbQ94\"",
		"mtime": "2026-11-04T22:53:06.398Z",
		"size": 139,
		"path": "../public/assets/book-DeVj0fhy.js"
	},
	"/assets/colca-Bk3FRJrv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-ErKenvTBJ7BgTn3acrgpX1pwJv4\"",
		"mtime": "2026-11-04T22:53:06.398Z",
		"size": 144,
		"path": "../public/assets/colca-Bk3FRJrv.js"
	},
	"/assets/colca-CbF9cLq8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-vocONZEf3sI7QEk0Pe8O4fxVafo\"",
		"mtime": "2026-11-04T22:53:06.398Z",
		"size": 144,
		"path": "../public/assets/colca-CbF9cLq8.js"
	},
	"/assets/colca-Y4ULWnvK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-Kv7Z4jSoK4kyYOdLGUlfVIG5JRs\"",
		"mtime": "2026-11-04T22:53:06.398Z",
		"size": 144,
		"path": "../public/assets/colca-Y4ULWnvK.js"
	},
	"/assets/como-chegar-DqZKaPW0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-XvkX03N9QfDDF53n5heQG6qbQZY\"",
		"mtime": "2026-11-04T22:53:06.398Z",
		"size": 144,
		"path": "../public/assets/como-chegar-DqZKaPW0.js"
	},
	"/assets/como-llegar-BcdqAGrL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-SpF+qWD9HBY0MYYsMpfsjqRB38U\"",
		"mtime": "2026-11-04T22:53:06.399Z",
		"size": 144,
		"path": "../public/assets/como-llegar-BcdqAGrL.js"
	},
	"/assets/en-BtZ0-Jer.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-mrFqiMxzftGOh8bn5JSRx7S6fqs\"",
		"mtime": "2026-11-04T22:53:06.399Z",
		"size": 144,
		"path": "../public/assets/en-BtZ0-Jer.js"
	},
	"/assets/getting-here-Dq7LeAzh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-8vj2K5bFePKgqRwx2Hh36sT5A9M\"",
		"mtime": "2026-11-04T22:53:06.399Z",
		"size": 144,
		"path": "../public/assets/getting-here-Dq7LeAzh.js"
	},
	"/assets/pages-Cy2a5HMc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25125-xAkq5AVYSpi9iLgpkJo217hAyk0\"",
		"mtime": "2026-11-04T22:53:06.400Z",
		"size": 151845,
		"path": "../public/assets/pages-Cy2a5HMc.js"
	},
	"/1000250042.jpg": {
		"type": "image/jpeg",
		"etag": "\"6728-ZC2SdpTECMQnFQyPpeA45prZZb8\"",
		"mtime": "2026-11-04T22:53:08.139Z",
		"size": 26408,
		"path": "../public/1000250042.jpg"
	},
	"/assets/pt-D7KeTsyf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-ISorjA+xAgob+DRZWry679DdBxM\"",
		"mtime": "2026-11-04T22:53:06.401Z",
		"size": 144,
		"path": "../public/assets/pt-D7KeTsyf.js"
	},
	"/assets/quartos-wgdEanJx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-f+jGuAnWxD+U+P83wBOHsMulqGc\"",
		"mtime": "2026-11-04T22:53:06.401Z",
		"size": 144,
		"path": "../public/assets/quartos-wgdEanJx.js"
	},
	"/assets/reservar-DlBxYk0W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-E1EGeN5yNETtTIUY6EmOwktpBEA\"",
		"mtime": "2026-11-04T22:53:06.402Z",
		"size": 139,
		"path": "../public/assets/reservar-DlBxYk0W.js"
	},
	"/assets/reservar-DwlWN4cP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-qRY/Yzso6A9yHXQS/VE9lPbcYWA\"",
		"mtime": "2026-11-04T22:53:06.402Z",
		"size": 139,
		"path": "../public/assets/reservar-DwlWN4cP.js"
	},
	"/assets/rooms-CCvL9QSo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-fEfOgEbi3p9aHtGwdI4RVCdAE30\"",
		"mtime": "2026-11-04T22:53:06.402Z",
		"size": 144,
		"path": "../public/assets/rooms-CCvL9QSo.js"
	},
	"/assets/routes-LzTQco97.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-KwooZPQvrF4qnJQHFJJ4eTebQ+s\"",
		"mtime": "2026-11-04T22:53:06.403Z",
		"size": 144,
		"path": "../public/assets/routes-LzTQco97.js"
	},
	"/assets/habitaciones-Chx8E5pp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-8C0lucIPgakG9KaeBgRhGxzxd+U\"",
		"mtime": "2026-11-04T22:53:06.400Z",
		"size": 144,
		"path": "../public/assets/habitaciones-Chx8E5pp.js"
	},
	"/assets/index-DRB26OrE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"629a4-6ytz6GOzDtO8IqnMSTPqDFHZOuE\"",
		"mtime": "2026-11-04T22:53:06.397Z",
		"size": 403876,
		"path": "../public/assets/index-DRB26OrE.js"
	},
	"/1000266178.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d224-VLZ6D1wGbk45RG4TDW2s3UsHci8\"",
		"mtime": "2026-11-04T22:53:08.142Z",
		"size": 184868,
		"path": "../public/1000266178.jpg"
	},
	"/1000266176.jpg": {
		"type": "image/jpeg",
		"etag": "\"2e2e9-NQ91i+7/lSqhaqeyLH0AyxL5Y5g\"",
		"mtime": "2026-11-04T22:53:08.142Z",
		"size": 189161,
		"path": "../public/1000266176.jpg"
	},
	"/assets/services-BoHEE4AH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-3cxmgk4We7Nml7tzn8xfvHo0YWo\"",
		"mtime": "2026-11-04T22:53:06.404Z",
		"size": 144,
		"path": "../public/assets/services-BoHEE4AH.js"
	},
	"/assets/servicios-DOZ8ruc1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-NiCGpSW84g5wSTFwciagEvXrFvU\"",
		"mtime": "2026-11-04T22:53:06.404Z",
		"size": 144,
		"path": "../public/assets/servicios-DOZ8ruc1.js"
	},
	"/assets/servicos-BV8AITqG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-gmLhpbmR2j6uSfHn/awfeHfn1OY\"",
		"mtime": "2026-11-04T22:53:06.404Z",
		"size": 144,
		"path": "../public/assets/servicos-BV8AITqG.js"
	},
	"/assets/styles-CkYkWYOV.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"14403-bGUvvnicheJsmLG9beDJVXyTkzo\"",
		"mtime": "2026-11-04T22:53:06.405Z",
		"size": 82947,
		"path": "../public/assets/styles-CkYkWYOV.css"
	},
	"/IMG_20260530_064716969_HDR.jpg": {
		"type": "image/jpeg",
		"etag": "\"337023-i6h/X8PGQSB+LLky8HXxqlr3TDA\"",
		"mtime": "2026-11-04T22:53:08.153Z",
		"size": 3371043,
		"path": "../public/IMG_20260530_064716969_HDR.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_jOjAyZ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_jOjAyZ
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
