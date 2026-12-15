import { i as PATHS, l as mapsUrl, n as BUSINESS, o as formatDate, r as LAST_UPDATED, s as getDict, t as BUSES } from "./i18n-B-iZLbA5.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as DataNotice, c as HomeGallery, d as PhoneLink, f as PhotoPromo, h as roomList, i as ColcaPlaces, l as MEDIA_COPY, m as WaButton, n as ArrowIcon, p as SiteLayout, r as ColcaHero, s as HeroPhoto, t as ArrivalFeature, u as PageIntro } from "./media-BkD6F0Fy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-Ce4yFFXn.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage({ lang }) {
	const t = getDict(lang);
	const h = t.home;
	const media = MEDIA_COPY[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-wide pt-10 pb-16 md:pt-16 md:pb-24 grid gap-10 lg:grid-cols-12 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: h.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 text-5xl sm:text-6xl xl:text-8xl font-bold",
							children: [
								h.titleBefore,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: h.titleAccent
								}),
								h.titleAfter
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-lg md:text-xl text-muted-foreground",
							children: h.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
								message: t.wa.general,
								large: true,
								children: t.common.bookWhatsapp
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: PATHS.rooms[lang],
								className: "btn btn-secondary btn-lg",
								children: t.common.seeRooms
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: PATHS.gallery[lang],
								className: "link-arrow",
								children: [
									media.homeGallery.link,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
								]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroPhoto, { lang })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": h.quickFacts.aria,
				className: "border-y bg-secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "container-wide grid grid-cols-2 md:grid-cols-4 divide-x divide-border",
					children: [
						[h.quickFacts.from, h.quickFacts.fromValue],
						[h.quickFacts.checkIn, BUSINESS.checkIn],
						[h.quickFacts.checkOut, BUSINESS.checkOut],
						[h.quickFacts.breakfast, h.quickFacts.breakfastValue]
					].map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-6 md:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "eyebrow",
							children: key
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-2 font-display text-3xl font-bold",
							children: value
						})]
					}, key))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-wide grid gap-12 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: h.trek.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 text-4xl md:text-5xl font-bold",
							children: h.trek.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.services[lang],
							className: "link-arrow mt-6",
							children: [
								t.common.allServices,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "lg:col-span-7 grid sm:grid-cols-2 gap-x-10",
					children: h.trek.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t py-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-primary text-sm font-bold",
								children: step.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-2xl font-bold",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: step.body
							})
						]
					}, step.n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeGallery, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide grid gap-10 md:grid-cols-2 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: h.terrace.eyebrow
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl md:text-5xl font-bold",
						children: h.terrace.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg text-muted-foreground",
						children: h.terrace.body
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-wide",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-4xl md:text-5xl font-bold",
							children: h.roomsSection.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.rooms[lang],
							className: "link-arrow",
							children: [
								t.common.detailsAndRates,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-5 md:grid-cols-3",
						children: roomList(lang).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-room",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-2xl font-bold",
									children: room.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: h.roomCard.describe(room.count)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-6 font-display text-4xl font-bold",
									children: ["S/ ", room.price]
								}),
								room.breakfast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "chip mt-3",
									children: h.roomCard.breakfastChip
								})
							]
						}, room.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
							locale: lang,
							kind: "rates"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide grid gap-10 md:grid-cols-2 items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: h.location.eyebrow
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-4xl md:text-6xl font-bold",
						children: h.location.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-3 md:justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: PATHS.gettingHere[lang],
							className: "btn btn-inverse btn-lg",
							children: t.common.busesAndMap
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, { lang })
		]
	});
}
function FinalCta({ lang }) {
	const t = getDict(lang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section container-lg text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-4xl md:text-6xl font-bold",
				children: t.home.finalCta.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-muted-foreground",
				children: t.home.finalCta.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
					message: t.wa.general,
					large: true,
					children: t.common.bookWhatsapp
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						t.common.orCall,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {})
					]
				})]
			})
		]
	});
}
function RoomsPage({ lang }) {
	const t = getDict(lang);
	const r = t.rooms;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "rooms",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: r.intro.eyebrow,
				title: r.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.intro.body })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg grid gap-6",
				children: [roomList(lang).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card-room grid gap-6 md:grid-cols-12 items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-3xl md:text-4xl font-bold",
								children: room.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-muted-foreground",
								children: r.card.count(room.count)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "md:col-span-4 space-y-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.sharedBathroom }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.hotWater }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r.card.wifi }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: room.breakfast ? r.card.breakfastIncluded : r.card.breakfastAsk })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-3 md:text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-5xl font-bold",
								children: ["S/ ", room.price]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
									message: t.wa.room(room.name.toLowerCase()),
									children: t.common.ask
								})
							})]
						})
					]
				}, room.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
					locale: lang,
					kind: "rates"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section container-lg grid gap-10 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-bold",
					children: r.includes.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: r.includes.body
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Policies, { lang })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoPromo, { lang })
		]
	});
}
function Policies({ lang }) {
	const p = getDict(lang).rooms.policies;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-3xl font-bold",
		children: p.title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "mt-4 divide-y border-y",
		children: [
			[p.checkIn, BUSINESS.checkIn],
			[p.checkOut, BUSINESS.checkOut],
			[p.cancellation, p.cancellationValue]
		].map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-muted-foreground",
				children: key
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "font-semibold",
				children: value
			})]
		}, key))
	})] });
}
function ServicesPage({ lang }) {
	const t = getDict(lang);
	const s = t.services;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "services",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: s.intro.eyebrow,
				title: s.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.intro.body })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-lg pb-20",
				children: [s.groups.map((group, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-6 md:grid-cols-12 border-t py-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-primary font-bold",
							children: ["0", index + 1]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-3xl font-bold",
							children: group.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "md:col-span-8 grid sm:grid-cols-2 gap-6",
						children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-display text-xl font-semibold",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-muted-foreground",
							children: item.body
						})] }, item.name))
					})]
				}, group.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
					message: t.wa.general,
					children: t.common.askWhatsapp
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoPromo, { lang })
		]
	});
}
function ColcaPage({ lang }) {
	const c = getDict(lang).colca;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "colca",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: c.intro.eyebrow,
				title: c.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "notice",
					children: c.intro.notice
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColcaHero, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColcaPlaces, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg grid gap-10 md:grid-cols-2 pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl md:text-4xl font-bold",
					children: c.condor.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: c.condor.body
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl md:text-4xl font-bold",
						children: c.ticket.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground",
						children: c.ticket.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://www.colcaperu.gob.pe/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "link-arrow mt-3",
						children: [
							c.ticket.link,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table-data",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: c.routes.caption }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.route
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.difficulty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									children: c.routes.duration
								})
							] }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: c.routes.items.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "row",
									className: "font-semibold",
									children: row.route
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.difficulty }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.duration })
							] }, row.route)) })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "notice mt-6",
						children: c.routes.notice(formatDate(LAST_UPDATED, lang))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, { lang })
		]
	});
}
function GettingHerePage({ lang }) {
	const t = getDict(lang);
	const g = t.gettingHere;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "gettingHere",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageIntro, {
				eyebrow: g.intro.eyebrow,
				title: g.intro.title,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: g.intro.body }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: mapsUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "btn btn-secondary",
						children: t.common.openMaps
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
						message: t.wa.general,
						children: t.common.bookWhatsapp
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrivalFeature, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container-lg pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "table-data",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: g.buses.caption }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: g.buses.company
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								children: g.buses.departure
							})] }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: BUSES.map((bus) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "row",
								className: "font-semibold",
								children: g.buses.names[bus.company]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: bus.times.join(" · ") })] }, bus.company)) })
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataNotice, {
						locale: lang,
						kind: "buses"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg grid gap-10 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold",
								children: g.columns.puno.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: g.columns.puno.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
									message: t.wa.puno,
									children: g.columns.puno.button
								})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							children: g.columns.local.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: g.columns.local.body
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							children: g.columns.parking.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: g.columns.parking.body
						})] })
					]
				})
			})
		]
	});
}
function BookPage({ lang }) {
	const t = getDict(lang);
	const b = t.book;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "book",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: b.intro.eyebrow,
				title: b.intro.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WaButton, {
						message: t.wa.general,
						large: true,
						children: ["WhatsApp ", BUSINESS.phoneDisplay]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base",
						children: [
							t.common.orCall,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "container-lg pb-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid gap-6 md:grid-cols-3",
					children: b.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "card-room",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl font-bold text-primary",
							children: index + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg",
							children: step
						})]
					}, step))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg grid gap-12 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Policies, { lang })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl font-bold",
							children: b.faqTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "faq mt-4 border-t",
							children: b.faq.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.a })] }, item.q))
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoPromo, { lang })
		]
	});
}
//#endregion
export { RoomsPage as a, HomePage as i, ColcaPage as n, ServicesPage as o, GettingHerePage as r, BookPage as t };
