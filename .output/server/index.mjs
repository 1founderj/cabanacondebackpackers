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
		"mtime": "2026-12-15T00:56:20.535Z",
		"size": 104201,
		"path": "../public/1000000737.jpg"
	},
	"/1000142127.jpg": {
		"type": "image/jpeg",
		"etag": "\"338b-X1oMlCMrqyuuP+Fz3ZjGMwvvc/U\"",
		"mtime": "2026-12-15T00:56:20.535Z",
		"size": 13195,
		"path": "../public/1000142127.jpg"
	},
	"/1000250042.jpg": {
		"type": "image/jpeg",
		"etag": "\"6728-ZC2SdpTECMQnFQyPpeA45prZZb8\"",
		"mtime": "2026-12-15T00:56:20.536Z",
		"size": 26408,
		"path": "../public/1000250042.jpg"
	},
	"/1000250044.jpg": {
		"type": "image/jpeg",
		"etag": "\"59cf-jQAr4/4Yot2OSuiR8dmqfwx0YUQ\"",
		"mtime": "2026-12-15T00:56:20.536Z",
		"size": 22991,
		"path": "../public/1000250044.jpg"
	},
	"/1000266176.jpg": {
		"type": "image/jpeg",
		"etag": "\"2e2e9-NQ91i+7/lSqhaqeyLH0AyxL5Y5g\"",
		"mtime": "2026-12-15T00:56:20.537Z",
		"size": 189161,
		"path": "../public/1000266176.jpg"
	},
	"/1000266178.jpg": {
		"type": "image/jpeg",
		"etag": "\"2d224-VLZ6D1wGbk45RG4TDW2s3UsHci8\"",
		"mtime": "2026-12-15T00:56:20.538Z",
		"size": 184868,
		"path": "../public/1000266178.jpg"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"15d-N3WnaUT0YAkGOTN/n0mTEMi3lRU\"",
		"mtime": "2026-12-15T00:27:23.882Z",
		"size": 349,
		"path": "../public/favicon.svg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-12-15T00:56:20.551Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/anreise-CYeUYhCQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-GOOBuqH+CV4If+HpRCGsoH8ERus\"",
		"mtime": "2026-12-15T01:13:27.145Z",
		"size": 144,
		"path": "../public/assets/anreise-CYeUYhCQ.js"
	},
	"/assets/buchen-wo9J9j_Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-1vNlgMWzCCevUM3P69QRXxgeB6c\"",
		"mtime": "2026-12-15T01:13:27.147Z",
		"size": 139,
		"path": "../public/assets/buchen-wo9J9j_Q.js"
	},
	"/assets/book-DTSWDeJi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-O3g5n1fIvqbF8kQPPpBZjZXGOVE\"",
		"mtime": "2026-12-15T01:13:27.145Z",
		"size": 139,
		"path": "../public/assets/book-DTSWDeJi.js"
	},
	"/assets/chambres-CkJTqyjE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-bbMC5Wi0n4NgxAzDhdLbLPGukHk\"",
		"mtime": "2026-12-15T01:13:27.148Z",
		"size": 144,
		"path": "../public/assets/chambres-CkJTqyjE.js"
	},
	"/assets/colca-B1ayPts9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-W58A/zZXxYScP9MhBCAD8FITAhM\"",
		"mtime": "2026-12-15T01:13:27.148Z",
		"size": 144,
		"path": "../public/assets/colca-B1ayPts9.js"
	},
	"/assets/colca-C4yJ-5Xt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-W8ln4A49L/6J1IRVVu5TID9DRQU\"",
		"mtime": "2026-12-15T01:13:27.148Z",
		"size": 144,
		"path": "../public/assets/colca-C4yJ-5Xt.js"
	},
	"/assets/colca-CHVqR7UF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-G4Mf1fczbE+x1hXM2YDeWYF+m1s\"",
		"mtime": "2026-12-15T01:13:27.149Z",
		"size": 144,
		"path": "../public/assets/colca-CHVqR7UF.js"
	},
	"/assets/colca-Ci-fufv-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-ppCjrfFGrixMoxO1CD0BXa5IsTA\"",
		"mtime": "2026-12-15T01:13:27.149Z",
		"size": 144,
		"path": "../public/assets/colca-Ci-fufv-.js"
	},
	"/assets/colca-DwxRKjNX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-+ks99xIfnPdigKw5ZaiFsm4CBeM\"",
		"mtime": "2026-12-15T01:13:27.149Z",
		"size": 144,
		"path": "../public/assets/colca-DwxRKjNX.js"
	},
	"/assets/comment-venir-BQqpc4iH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-vxRV592SLm2Qy76bAzxB+48XGAs\"",
		"mtime": "2026-12-15T01:13:27.150Z",
		"size": 144,
		"path": "../public/assets/comment-venir-BQqpc4iH.js"
	},
	"/assets/como-chegar-O9xTgw1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-ah9nOFJTTTQd8wUl4X8OO5b136k\"",
		"mtime": "2026-12-15T01:13:27.150Z",
		"size": 144,
		"path": "../public/assets/como-chegar-O9xTgw1T.js"
	},
	"/assets/como-llegar-CEoPX1-U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-P9tvoTQ0zhDEvomBlDOcf5mjGeQ\"",
		"mtime": "2026-12-15T01:13:27.150Z",
		"size": 144,
		"path": "../public/assets/como-llegar-CEoPX1-U.js"
	},
	"/assets/de-BP-c9JBk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-sNKiB0lVX8xoJWpFYL+TIfhBW2Q\"",
		"mtime": "2026-12-15T01:13:27.151Z",
		"size": 144,
		"path": "../public/assets/de-BP-c9JBk.js"
	},
	"/assets/fr-BTA4Ljhg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-DaC/MxRST9l0TyFkcnSfuBi+Rn8\"",
		"mtime": "2026-12-15T01:13:27.151Z",
		"size": 144,
		"path": "../public/assets/fr-BTA4Ljhg.js"
	},
	"/assets/galeria-BX0uuvDW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-+M2LOhKJK/ipktt94uCYxvyvdCs\"",
		"mtime": "2026-12-15T01:13:27.151Z",
		"size": 144,
		"path": "../public/assets/galeria-BX0uuvDW.js"
	},
	"/assets/en-BonOoALC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-qcHaKxUwuQf4OkotX8rS1QBhNvg\"",
		"mtime": "2026-12-15T01:13:27.151Z",
		"size": 144,
		"path": "../public/assets/en-BonOoALC.js"
	},
	"/assets/galeria-CYcMIegM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-7BFjAAa/c0gTy4y2aATa3SKmN6M\"",
		"mtime": "2026-12-15T01:13:27.152Z",
		"size": 144,
		"path": "../public/assets/galeria-CYcMIegM.js"
	},
	"/assets/galerie-fMEjExQh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-sJHgH7sdFdtRJCVC2AKN4ox8hAw\"",
		"mtime": "2026-12-15T01:13:27.153Z",
		"size": 144,
		"path": "../public/assets/galerie-fMEjExQh.js"
	},
	"/assets/galerie-XtvrikKB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-kuZFx54vXrGVXnn0V1GxVvx+FX4\"",
		"mtime": "2026-12-15T01:13:27.152Z",
		"size": 144,
		"path": "../public/assets/galerie-XtvrikKB.js"
	},
	"/assets/gallery-DRWjPB1g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-glwS8IkZ0KoKojuQSYgcxE1T+f4\"",
		"mtime": "2026-12-15T01:13:27.153Z",
		"size": 144,
		"path": "../public/assets/gallery-DRWjPB1g.js"
	},
	"/assets/getting-here-C1lGbfVV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-QCk8tLGYjsNBs4kJ6lL7steI944\"",
		"mtime": "2026-12-15T01:13:27.153Z",
		"size": 144,
		"path": "../public/assets/getting-here-C1lGbfVV.js"
	},
	"/assets/index-D5vJz7z-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69016-AwwrnQ2iFo7E60/EdW49KSEb31c\"",
		"mtime": "2026-12-15T01:13:27.145Z",
		"size": 430102,
		"path": "../public/assets/index-D5vJz7z-.js"
	},
	"/assets/habitaciones-oAvIGJIm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-t+olctMBLoEANdZNEAN3O8jVU44\"",
		"mtime": "2026-12-15T01:13:27.154Z",
		"size": 144,
		"path": "../public/assets/habitaciones-oAvIGJIm.js"
	},
	"/assets/leistungen-D9AEEJ7r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-0cHA4RYJO2VphiqkQ0J9rUsTbsY\"",
		"mtime": "2026-12-15T01:13:27.154Z",
		"size": 144,
		"path": "../public/assets/leistungen-D9AEEJ7r.js"
	},
	"/assets/media-CvdjBmLX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29975-ebIgfv9QUbWbVIlXU0ZFg9E1doI\"",
		"mtime": "2026-12-15T01:13:27.155Z",
		"size": 170357,
		"path": "../public/assets/media-CvdjBmLX.js"
	},
	"/assets/pages-DIW5Z8cv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3416-bk0EF7zM478b6vu2UvXyjwsjTRA\"",
		"mtime": "2026-12-15T01:13:27.155Z",
		"size": 13334,
		"path": "../public/assets/pages-DIW5Z8cv.js"
	},
	"/assets/pt-B_-fYXzx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-xOn8rYw5yK8h2fW1OpbFY106ykc\"",
		"mtime": "2026-12-15T01:13:27.155Z",
		"size": 144,
		"path": "../public/assets/pt-B_-fYXzx.js"
	},
	"/assets/quartos-BskHkcAs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-Be7nmOPNzPQ/1LIEV2bti6lEpzA\"",
		"mtime": "2026-12-15T01:13:27.157Z",
		"size": 144,
		"path": "../public/assets/quartos-BskHkcAs.js"
	},
	"/assets/reservar-DCcLXlrw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-bm8VPevagUNfnmhk2WQUGPcnudw\"",
		"mtime": "2026-12-15T01:13:27.157Z",
		"size": 139,
		"path": "../public/assets/reservar-DCcLXlrw.js"
	},
	"/assets/reserver-DKRPU12_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-aiRHNpGqdTQKxBNfUvE67keqdf8\"",
		"mtime": "2026-12-15T01:13:27.158Z",
		"size": 139,
		"path": "../public/assets/reserver-DKRPU12_.js"
	},
	"/assets/reservar-vrG4193M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-deQdVIfJBTK+t4yNTwqtS+B8u7o\"",
		"mtime": "2026-12-15T01:13:27.158Z",
		"size": 139,
		"path": "../public/assets/reservar-vrG4193M.js"
	},
	"/assets/rooms-DS0HylFS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-mOqTgrsF9LTuMuO8uyTqIPUe42E\"",
		"mtime": "2026-12-15T01:13:27.158Z",
		"size": 144,
		"path": "../public/assets/rooms-DS0HylFS.js"
	},
	"/assets/routes-Cwv-dRG4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-w5s7DaJ54xQpmn4V6wnWx0ATFQU\"",
		"mtime": "2026-12-15T01:13:27.159Z",
		"size": 144,
		"path": "../public/assets/routes-Cwv-dRG4.js"
	},
	"/assets/services-DuNgbojN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-hKTxsOLIFB1//XcKV3wXuowEfwg\"",
		"mtime": "2026-12-15T01:13:27.159Z",
		"size": 144,
		"path": "../public/assets/services-DuNgbojN.js"
	},
	"/assets/servicios-Dj5ttRvD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-hupHTEtLU4h6sSstrD46K9pro6U\"",
		"mtime": "2026-12-15T01:13:27.160Z",
		"size": 144,
		"path": "../public/assets/servicios-Dj5ttRvD.js"
	},
	"/assets/services-Cd1hk_uF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-jvXhnHCowCBiUyD0A4YXRdS0/rA\"",
		"mtime": "2026-12-15T01:13:27.159Z",
		"size": 144,
		"path": "../public/assets/services-Cd1hk_uF.js"
	},
	"/assets/servicos-BfXri6Ss.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-DNkejHZksyEADH1wUXxDcgjWC7Q\"",
		"mtime": "2026-12-15T01:13:27.160Z",
		"size": 144,
		"path": "../public/assets/servicos-BfXri6Ss.js"
	},
	"/assets/styles--TqSrVJ5.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"167a9-VBMen7eeDloK0fHZx8GbRPSoLJg\"",
		"mtime": "2026-12-15T01:13:27.161Z",
		"size": 92073,
		"path": "../public/assets/styles--TqSrVJ5.css"
	},
	"/images/cabanaconde-aerea.jpg": {
		"type": "image/jpeg",
		"etag": "\"1469e-u7Ldmn6UnoFxWimc6BYOCXw27S4\"",
		"mtime": "2026-12-15T00:24:29.334Z",
		"size": 83614,
		"path": "../public/images/cabanaconde-aerea.jpg"
	},
	"/assets/zimmer-DokZxNN8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-vyzS1hoJc7JyTO8WdEW+HTVmiiY\"",
		"mtime": "2026-12-15T01:13:27.161Z",
		"size": 144,
		"path": "../public/assets/zimmer-DokZxNN8.js"
	},
	"/images/cabanaconde-noche.jpg": {
		"type": "image/jpeg",
		"etag": "\"85d9-D1L+70vEQIpDBKIofyEzdmNxDjw\"",
		"mtime": "2026-12-15T00:24:29.218Z",
		"size": 34265,
		"path": "../public/images/cabanaconde-noche.jpg"
	},
	"/images/colca-miradores-800.jpg": {
		"type": "image/jpeg",
		"etag": "\"119ba-Y66LaZ+7Nj2TZtc23qAOzLJNWPA\"",
		"mtime": "2026-12-15T00:24:30.625Z",
		"size": 72122,
		"path": "../public/images/colca-miradores-800.jpg"
	},
	"/images/colca-miradores.jpg": {
		"type": "image/jpeg",
		"etag": "\"48441-gvCyGnQDcGKqbm4qSRQMR540iuU\"",
		"mtime": "2026-12-15T00:24:30.549Z",
		"size": 296001,
		"path": "../public/images/colca-miradores.jpg"
	},
	"/images/colca-nubes-800.jpg": {
		"type": "image/jpeg",
		"etag": "\"1100a-alPaVENif0L4j9GYWNfxxbP+dBY\"",
		"mtime": "2026-12-15T00:24:30.339Z",
		"size": 69642,
		"path": "../public/images/colca-nubes-800.jpg"
	},
	"/images/colca-nubes.jpg": {
		"type": "image/jpeg",
		"etag": "\"46e0c-h8UkAUn0qykG8bBravSRY2MA6yY\"",
		"mtime": "2026-12-15T00:24:30.265Z",
		"size": 290316,
		"path": "../public/images/colca-nubes.jpg"
	},
	"/images/colca-sendero-800.jpg": {
		"type": "image/jpeg",
		"etag": "\"1d410-aw90miAYWjZIOgP7LQm9HDgO88g\"",
		"mtime": "2026-12-15T00:24:29.798Z",
		"size": 119824,
		"path": "../public/images/colca-sendero-800.jpg"
	},
	"/images/colca-viajeros-800.jpg": {
		"type": "image/jpeg",
		"etag": "\"ed62-8JvMUz5LEVx7n5y1zfwJjEcLKYI\"",
		"mtime": "2026-12-15T00:24:30.041Z",
		"size": 60770,
		"path": "../public/images/colca-viajeros-800.jpg"
	},
	"/images/colca-viajeros.jpg": {
		"type": "image/jpeg",
		"etag": "\"3608d-Fu53UmBfao1HW1MH40QVMpwN4+U\"",
		"mtime": "2026-12-15T00:24:29.971Z",
		"size": 221325,
		"path": "../public/images/colca-viajeros.jpg"
	},
	"/images/colca-sendero.jpg": {
		"type": "image/jpeg",
		"etag": "\"77c33-1AYFONTht7sTOWiUgKZGt2HTfys\"",
		"mtime": "2026-12-15T00:24:29.672Z",
		"size": 490547,
		"path": "../public/images/colca-sendero.jpg"
	},
	"/images/museo-juanita.jpg": {
		"type": "image/jpeg",
		"etag": "\"dff5-olm18FoZOh4afUZMHjpsXMI3Ua8\"",
		"mtime": "2026-12-15T00:24:29.271Z",
		"size": 57333,
		"path": "../public/images/museo-juanita.jpg"
	},
	"/images/oasis-sangalle-800.jpg": {
		"type": "image/jpeg",
		"etag": "\"16645-U4QfUqKYgN3t7QglV1AmO581V0Y\"",
		"mtime": "2026-12-15T00:24:29.179Z",
		"size": 91717,
		"path": "../public/images/oasis-sangalle-800.jpg"
	},
	"/images/plaza-cabanaconde.jpg": {
		"type": "image/jpeg",
		"etag": "\"8f82-Blw3WOONiDrg/D3YxpidHU/13jY\"",
		"mtime": "2026-12-15T00:24:29.376Z",
		"size": 36738,
		"path": "../public/images/plaza-cabanaconde.jpg"
	},
	"/images/oasis-sangalle.jpg": {
		"type": "image/jpeg",
		"etag": "\"5e428-23tiiU0fveKUNuRUofuzdv0vFKg\"",
		"mtime": "2026-12-15T00:24:29.076Z",
		"size": 386088,
		"path": "../public/images/oasis-sangalle.jpg"
	},
	"/IMG_20260530_064716969_HDR.jpg": {
		"type": "image/jpeg",
		"etag": "\"337023-i6h/X8PGQSB+LLky8HXxqlr3TDA\"",
		"mtime": "2026-12-15T00:56:20.550Z",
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
var _lazy_dgcxjC = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_dgcxjC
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
