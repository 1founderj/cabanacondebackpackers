import { n as PUBLIC_LOCALES, r as isTranslated, t as DATE_LOCALES } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-B-iZLbA5.js
var LAST_UPDATED = "2026-10-30";
/** Dominio público del hostal, usado para las URLs absolutas de Open Graph. */
var SITE_URL = "https://www.cabanacondebackpackers.com";
var BUSINESS = {
	name: "Cabanaconde Backpackers",
	descriptor: "Plaza de Armas",
	fullName: "Cabanaconde Backpackers – Plaza de Armas",
	phoneDisplay: "+51 901 929 226",
	phoneE164: "+51901929226",
	whatsapp: "51901929226",
	locality: "Cabanaconde, Caylloma, Arequipa, Perú",
	mapsQuery: "Cabanaconde Backpackers Hostel plaza de armas",
	checkIn: "12:00",
	checkOut: "11:00"
};
var mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapsQuery)}`;
function waLink(message) {
	return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
var ROOMS = [
	{
		id: "matrimonial",
		count: 4,
		price: 75,
		breakfast: true
	},
	{
		id: "doble",
		count: 2,
		price: 75,
		breakfast: true
	},
	{
		id: "simple",
		count: 1,
		price: 60,
		breakfast: null
	}
];
var MIN_PRICE = Math.min(...ROOMS.map((r) => r.price));
var TOTAL_ROOMS = ROOMS.reduce((n, r) => n + r.count, 0);
var BUSES = [
	{
		company: "Trasandino",
		times: ["12:00", "01:00"]
	},
	{
		company: "Andalucía",
		times: ["13:00"]
	},
	{
		company: "Bus turístico",
		times: ["03:00"]
	}
];
function formatDate(iso, locale) {
	const [y = 2026, m = 1, d = 1] = iso.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(DATE_LOCALES[locale], {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	});
}
/**
* Rutas por idioma. El `satisfies` obliga a que cada página exista en TODOS los
* idiomas de LOCALES: si añades un idioma y olvidas una ruta, falla el typecheck.
*/
var PATHS = {
	home: {
		es: "/",
		en: "/en",
		pt: "/pt",
		de: "/de",
		fr: "/fr"
	},
	rooms: {
		es: "/habitaciones",
		en: "/en/rooms",
		pt: "/pt/quartos",
		de: "/de/zimmer",
		fr: "/fr/chambres"
	},
	services: {
		es: "/servicios",
		en: "/en/services",
		pt: "/pt/servicos",
		de: "/de/leistungen",
		fr: "/fr/services"
	},
	colca: {
		es: "/colca",
		en: "/en/colca",
		pt: "/pt/colca",
		de: "/de/colca",
		fr: "/fr/colca"
	},
	gettingHere: {
		es: "/como-llegar",
		en: "/en/getting-here",
		pt: "/pt/como-chegar",
		de: "/de/anreise",
		fr: "/fr/comment-venir"
	},
	book: {
		es: "/reservar",
		en: "/en/book",
		pt: "/pt/reservar",
		de: "/de/buchen",
		fr: "/fr/reserver"
	},
	gallery: {
		es: "/galeria",
		en: "/en/gallery",
		pt: "/pt/galeria",
		de: "/de/galerie",
		fr: "/fr/galerie"
	}
};
var de = {
	label: "Deutsch",
	shortLabel: "DE",
	htmlLang: "de",
	ogLocale: "de_DE",
	meta: {
		home: {
			title: "Cabanaconde Backpackers | Hostel an der Plaza de Armas, Colca",
			description: "Hostel an der Plaza de Armas von Cabanaconde. Frühstück inklusive in Doppel- und Zweibettzimmern, kostenlose Gepäckaufbewahrung und Transport zur Cruz del Cóndor. Buchung über WhatsApp."
		},
		rooms: {
			title: "Zimmer und Preise | Cabanaconde Backpackers",
			description: "Doppel-, Zweibett- und Einzelzimmer mit Gemeinschaftsbad in Cabanaconde. Preise über WhatsApp anfragen."
		},
		services: {
			title: "Leistungen | Cabanaconde Backpackers",
			description: "Frühstück, Warmwasser, WLAN, kostenlose Gepäckaufbewahrung und Dusche für Trekker, Transport zur Cruz del Cóndor."
		},
		colca: {
			title: "Colca und Ausflüge ab Cabanaconde | Cabanaconde Backpackers",
			description: "Planen Sie Ihren Besuch im Colca-Canyon: Cruz del Cóndor, Routen nach Sangalle und Llahuar, Touristenticket."
		},
		gettingHere: {
			title: "Anreise und Busse | Cabanaconde Backpackers",
			description: "Lage an der Plaza de Armas von Cabanaconde und Buszeiten ab Arequipa."
		},
		book: {
			title: "Buchen und Kontakt | Cabanaconde Backpackers",
			description: "Buchen Sie über WhatsApp unter +51 901 929 226. Richtlinien und FAQ."
		},
		gallery: {
			title: "Fotogalerie Cabanaconde und Colca-Canyon | Cabanaconde Backpackers",
			description: "Fotos von Cabanaconde, der Plaza de Armas, dem Museo Juanita, der Oase Sangalle und den Aussichtspunkten des Colca-Canyons."
		}
	},
	nav: {
		main: "Hauptmenü",
		footer: "Fußzeile",
		language: "Sprache",
		home: "Startseite",
		rooms: "Zimmer",
		services: "Leistungen",
		colca: "Colca",
		gettingHere: "Anreise",
		gallery: "Galerie",
		book: "Buchen und Kontakt",
		bookShort: "Buchen"
	},
	layout: {
		skip: "Zum Inhalt springen",
		openMenu: "Menü öffnen",
		contact: "Kontakt",
		whatsappPhone: "WhatsApp / Telefon:",
		explore: "Entdecken",
		onPlaza: "An der Plaza de Armas von Cabanaconde",
		checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
		disclaimer: "Angaben des Hostels. Preise und Zeiten können sich ändern: Bestätigen Sie über WhatsApp."
	},
	common: {
		bookWhatsapp: "Über WhatsApp buchen",
		seeRooms: "Zimmer ansehen",
		ask: "Anfragen",
		orCall: "oder rufen Sie an unter",
		openMaps: "In Google Maps öffnen",
		allServices: "Alle Leistungen",
		detailsAndRates: "Details und Preise",
		busesAndMap: "Busse und Karte",
		askWhatsapp: "Über WhatsApp anfragen"
	},
	roomNames: {
		matrimonial: "Doppelzimmer",
		doble: "Zweibettzimmer",
		simple: "Einzelzimmer"
	},
	home: {
		eyebrow: "Cabanaconde · Colca-Canyon",
		titleBefore: "Cabanaconde Backpackers, Ihre Basis an der ",
		titleAccent: "Plaza de Armas",
		titleAfter: ".",
		subtitle: "Sieben einfache Zimmer, Frühstück inklusive in den Doppel- und Zweibettzimmern, und alles, was Sie vor und nach dem Canyon brauchen.",
		quickFacts: {
			aria: "Auf einen Blick",
			from: "Ab",
			fromValue: `S/ ${MIN_PRICE}`,
			checkIn: "Check-in",
			checkOut: "Check-out",
			breakfast: "Frühstück Doppel/Zweibett",
			breakfastValue: "Inklusive"
		},
		trek: {
			eyebrow: "Für Canyon-Trekker",
			title: "Vor und nach Ihrem Trekking sind wir für Sie da.",
			steps: [
				{
					n: "01",
					title: "Kostenlose Gepäckaufbewahrung",
					body: "Lassen Sie Ihren Rucksack vor dem Abstieg in den Canyon bei uns, kostenlos."
				},
				{
					n: "02",
					title: "Kostenlose Dusche bei der Rückkehr",
					body: "Erfrischen Sie sich nach Ihrer Aktivität im Canyon."
				},
				{
					n: "03",
					title: "Trekking-Karten",
					body: "Wir beraten Sie mit Karten, bevor Sie losgehen."
				},
				{
					n: "04",
					title: "Transport",
					body: "Zur Cruz del Cóndor und in den Canyon. Zeiten über WhatsApp anfragen."
				}
			]
		},
		terrace: {
			eyebrow: "Frühstück auf der Terrasse",
			title: "Bananenpfannkuchen oder Rührei, mit den Bergen vor sich.",
			body: "Serviert auf der Terrasse mit Bergblick. Inklusive in Doppel- und Zweibettzimmern."
		},
		roomsSection: { title: "Zimmer" },
		roomCard: {
			describe: (count) => `${count} Zimmer · Gemeinschaftsbad`,
			breakfastChip: "Mit Frühstück"
		},
		location: {
			eyebrow: "Anreise",
			title: "An der Plaza de Armas von Cabanaconde."
		},
		finalCta: {
			title: "Sie kommen in den Colca?",
			body: "Schreiben Sie uns mit Ihren Daten und der Personenzahl."
		}
	},
	rooms: {
		intro: {
			eyebrow: "Zimmer",
			title: "Zimmer und Preise",
			body: `${TOTAL_ROOMS} Zimmer, alle mit Gemeinschaftsbad. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`
		},
		card: {
			count: (n) => `${n} Zimmer`,
			sharedBathroom: "Gemeinschaftsbad",
			hotWater: "Warmwasser verfügbar",
			wifi: "WLAN",
			breakfastIncluded: "Frühstück inklusive",
			breakfastAsk: "Frühstück: über WhatsApp anfragen"
		},
		includes: {
			title: "Was inklusive ist",
			body: "Frühstück mit Bananenpfannkuchen oder Rührei, serviert auf der Terrasse mit Bergblick (Doppel- und Zweibettzimmer). Die Bäder sind Gemeinschaftsbäder; Warmwasser ist verfügbar."
		},
		policies: {
			title: "Richtlinien",
			checkIn: "Check-in",
			checkOut: "Check-out",
			cancellation: "Stornierung",
			cancellationValue: "Bis 24 Stunden vorher"
		}
	},
	services: {
		intro: {
			eyebrow: "Leistungen",
			title: "Leistungen",
			body: "Das Wesentliche zum Ausruhen und für Ihr Colca-Abenteuer."
		},
		groups: [
			{
				title: "Während Ihres Aufenthalts",
				items: [
					{
						name: "Frühstück",
						body: "Bananenpfannkuchen oder Rührei, auf der Terrasse. Inklusive in Doppel- und Zweibettzimmern."
					},
					{
						name: "Warmwasser",
						body: "Verfügbar."
					},
					{
						name: "WLAN",
						body: "Verfügbar."
					}
				]
			},
			{
				title: "Für Ihre Aktivität im Canyon",
				items: [
					{
						name: "Gepäckaufbewahrung",
						body: "Kostenlos."
					},
					{
						name: "Dusche",
						body: "Kostenlos nach Ihren Aktivitäten im Canyon."
					},
					{
						name: "Trekking-Karten",
						body: "Verfügbar."
					},
					{
						name: "Transport",
						body: "Zur Cruz del Cóndor und in den Canyon. Zeiten und Preise über WhatsApp anfragen."
					}
				]
			},
			{
				title: "Im Hostel",
				items: [
					{
						name: "Restaurant",
						body: "Zeiten und Preise über WhatsApp anfragen."
					},
					{
						name: "Wäscherei",
						body: "Zeiten und Preise über WhatsApp anfragen."
					},
					{
						name: "Parkplatz",
						body: "Außerhalb des Hostels."
					}
				]
			},
			{
				title: "Buchungen, die wir übernehmen",
				items: [{
					name: "Bus Cabanaconde–Puno",
					body: "Buchen Sie ihn bei uns über WhatsApp."
				}]
			}
		]
	},
	colca: {
		intro: {
			eyebrow: "Planen",
			title: "Entdecken Sie den Colca-Canyon ab Cabanaconde",
			notice: "Informationen zur Reiseplanung. Cabanaconde Backpackers berät Sie, verleiht Karten und organisiert Transport zur Cruz del Cóndor und in den Canyon; wir veranstalten keine geführten Touren."
		},
		condor: {
			title: "Cruz del Cóndor",
			body: "Aussichtspunkt zur Kondorbeobachtung. Einheimische Quellen empfehlen, früh zu gehen (ca. 7:00–10:00 Uhr); bitte nur als Orientierung verstehen."
		},
		ticket: {
			title: "Touristenticket und Bargeld",
			body: "Der Eintritt in den Colca erfordert das Touristenticket von AUTOCOLCA: Bestätigen Sie aktuelle Preise und Bedingungen bei der offiziellen Quelle. Bringen Sie Bargeld mit: Einheimische Quellen geben an, dass es in Cabanaconde keinen Geldautomaten gibt.",
			link: "AUTOCOLCA"
		},
		routes: {
			caption: "Routen ab Cabanaconde (Schätzungen)",
			route: "Route",
			difficulty: "Schwierigkeit",
			duration: "Geschätzte Dauer",
			items: [
				{
					route: "Cabanaconde – Sangalle (Oasis)",
					difficulty: "Hoch",
					duration: "≈ 6–6,5 Std."
				},
				{
					route: "Cabanaconde – Llahuar",
					difficulty: "Mittel",
					duration: "≈ 5–5,5 Std."
				},
				{
					route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
					difficulty: "Variabel",
					duration: "Je nach Route"
				}
			],
			notice: (date) => `Ungefähre Dauer; abhängig von Ihrem Tempo, der Höhe, dem Wetter und dem Höhenunterschied. Nehmen Sie Wasser, Sonnenschutz und warme Schichten mit. Geprüft: ${date}.`
		}
	},
	gettingHere: {
		intro: {
			eyebrow: "Lage und Busse",
			title: "Anreise zum Cabanaconde Backpackers",
			body: "Wir sind an der Plaza de Armas von Cabanaconde."
		},
		buses: {
			caption: "Busse Arequipa → Cabanaconde",
			company: "Unternehmen",
			departure: "Abfahrt",
			names: {
				Trasandino: "Trasandino",
				Andalucía: "Andalucía",
				"Bus turístico": "Touristenbus"
			}
		},
		columns: {
			puno: {
				title: "Cabanaconde ↔ Puno",
				body: "Sie können den Bus nach Puno bei uns buchen.",
				button: "Bus nach Puno buchen"
			},
			local: {
				title: "Lokaler Transport",
				body: "Wir organisieren Transport zur Cruz del Cóndor und in den Canyon. Details über WhatsApp."
			},
			parking: {
				title: "Parkplatz und Bargeld",
				body: "Parkplatz außerhalb des Hostels. Wir empfehlen, Bargeld mitzubringen."
			}
		}
	},
	book: {
		intro: {
			eyebrow: "Buchen und Kontakt",
			title: "Über WhatsApp buchen"
		},
		steps: [
			"Schreiben Sie uns mit Ihren Daten und der Personenzahl.",
			"Wir bestätigen Verfügbarkeit und Preis.",
			`Anreise ab ${BUSINESS.checkIn}.`
		],
		faqTitle: "Häufige Fragen",
		faq: [
			{
				q: "Ist Frühstück inklusive?",
				a: "Ja, in Doppel- und Zweibettzimmern: Bananenpfannkuchen oder Rührei auf der Terrasse. Für das Einzelzimmer über WhatsApp anfragen."
			},
			{
				q: "Haben alle Zimmer ein Gemeinschaftsbad?",
				a: "Ja, alle Zimmer haben ein Gemeinschaftsbad; Warmwasser ist verfügbar."
			},
			{
				q: "Kann ich meinen Rucksack aufbewahren?",
				a: "Ja, kostenlos, während Ihres Treks im Canyon."
			},
			{
				q: "Kann ich nach der Rückkehr aus dem Canyon duschen?",
				a: "Ja, die Dusche ist nach Ihren Aktivitäten im Canyon kostenlos."
			},
			{
				q: "Gibt es einen Parkplatz?",
				a: "Ja, außerhalb des Hostels."
			},
			{
				q: "Wie komme ich von Arequipa hierher?",
				a: "Mit dem Bus: Trasandino, Andalucía oder Touristenbus. Zeiten auf der Seite Anreise."
			},
			{
				q: "Kann ich den Bus nach Puno buchen?",
				a: "Ja, wir buchen ihn für Sie. Schreiben Sie uns über WhatsApp."
			},
			{
				q: "Bis wann kann ich stornieren?",
				a: "Bis 24 Stunden vor Ihrer Ankunft."
			}
		]
	},
	notices: {
		rates: (date) => `Preise vom Hostel. Letzte Aktualisierung: ${date}. Bestätigen Sie Ihren Endpreis und die Verfügbarkeit über WhatsApp.`,
		buses: (date) => `Zeiten vom Hostel. Letzte Aktualisierung: ${date}. Zeiten können sich ändern: Bestätigen Sie vor der Reise beim Busunternehmen.`
	},
	wa: {
		general: "Hallo, ich möchte die Verfügbarkeit im Cabanaconde Backpackers prüfen. Daten: __ · Personen: __",
		room: (type) => `Hallo, ich interessiere mich für ein ${type} vom __ bis __ für __ Person(en)`,
		puno: "Hallo, ich möchte den Bus Cabanaconde–Puno für den __ buchen"
	},
	errors: {
		notFound: {
			heading: "Seite nicht gefunden",
			body: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
			goHome: "Zur Startseite"
		},
		boundary: {
			heading: "Diese Seite wurde nicht geladen",
			body: "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie, die Seite neu zu laden, oder kehren Sie zur Startseite zurück.",
			retry: "Erneut versuchen",
			goHome: "Zur Startseite"
		}
	}
};
var en = {
	label: "English",
	shortLabel: "EN",
	htmlLang: "en",
	ogLocale: "en_US",
	meta: {
		home: {
			title: "Cabanaconde Backpackers | Hostel on the Plaza de Armas, Colca",
			description: "Hostel on Cabanaconde's Plaza de Armas. Breakfast included in double bed and twin rooms, free backpack storage, transport to Cruz del Cóndor. Book on WhatsApp."
		},
		rooms: {
			title: "Rooms and rates | Cabanaconde Backpackers",
			description: "Double bed, twin and single rooms with shared bathroom in Cabanaconde. Ask for rates on WhatsApp."
		},
		services: {
			title: "Services | Cabanaconde Backpackers",
			description: "Breakfast, hot water, Wi-Fi, free backpack storage and shower for trekkers, transport to Cruz del Cóndor."
		},
		colca: {
			title: "Colca Canyon trips from Cabanaconde | Cabanaconde Backpackers",
			description: "Plan your Colca Canyon visit: Cruz del Cóndor, routes to Sangalle and Llahuar, tourist ticket."
		},
		gettingHere: {
			title: "Getting here and buses | Cabanaconde Backpackers",
			description: "Location on Cabanaconde's Plaza de Armas and bus times from Arequipa."
		},
		book: {
			title: "Book and contact | Cabanaconde Backpackers",
			description: "Book on WhatsApp at +51 901 929 226. Policies and FAQ."
		},
		gallery: {
			title: "Photo gallery of Cabanaconde and the Colca Canyon | Cabanaconde Backpackers",
			description: "Photos of Cabanaconde, the Plaza de Armas, the Juanita Museum, Sangalle Oasis and the viewpoints of Colca Canyon."
		}
	},
	nav: {
		main: "Main",
		footer: "Footer",
		language: "Language",
		home: "Home",
		rooms: "Rooms",
		services: "Services",
		colca: "Colca",
		gettingHere: "Getting here",
		gallery: "Gallery",
		book: "Book & contact",
		bookShort: "Book"
	},
	layout: {
		skip: "Skip to content",
		openMenu: "Open menu",
		contact: "Contact",
		whatsappPhone: "WhatsApp / Phone:",
		explore: "Explore",
		onPlaza: "On the Plaza de Armas of Cabanaconde",
		checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
		disclaimer: "Information provided by the hostel. Rates and schedules may change: confirm on WhatsApp."
	},
	common: {
		bookWhatsapp: "Book on WhatsApp",
		seeRooms: "See rooms",
		ask: "Ask",
		orCall: "or call",
		openMaps: "Open in Google Maps",
		allServices: "All services",
		detailsAndRates: "Details and rates",
		busesAndMap: "Buses and map",
		askWhatsapp: "Ask on WhatsApp"
	},
	roomNames: {
		matrimonial: "Double bed room",
		doble: "Twin room",
		simple: "Single room"
	},
	home: {
		eyebrow: "Cabanaconde · Colca Canyon",
		titleBefore: "Cabanaconde Backpackers, your base on the ",
		titleAccent: "Plaza de Armas",
		titleAfter: ".",
		subtitle: "Seven simple rooms, breakfast included in the double bed and twin rooms, and everything you need before and after the canyon.",
		quickFacts: {
			aria: "Quick facts",
			from: "From",
			fromValue: `S/ ${MIN_PRICE}`,
			checkIn: "Check-in",
			checkOut: "Check-out",
			breakfast: "Breakfast in double bed and twin rooms",
			breakfastValue: "Included"
		},
		trek: {
			eyebrow: "For canyon trekkers",
			title: "Before and after your trek, we've got you.",
			steps: [
				{
					n: "01",
					title: "Free backpack storage",
					body: "Leave your backpack with us before heading into the canyon."
				},
				{
					n: "02",
					title: "Free shower when you're back",
					body: "Freshen up after your canyon activity."
				},
				{
					n: "03",
					title: "Trekking maps",
					body: "We help you plan with maps before you set off."
				},
				{
					n: "04",
					title: "Transport",
					body: "To Cruz del Cóndor and the canyon. Ask for times on WhatsApp."
				}
			]
		},
		terrace: {
			eyebrow: "Breakfast on the terrace",
			title: "Banana pancakes or scrambled eggs, with the mountains in front of you.",
			body: "Served on the terrace with mountain views. Included with double bed and twin rooms."
		},
		roomsSection: { title: "Rooms" },
		roomCard: {
			describe: (count) => `${count} ${count > 1 ? "rooms" : "room"} · shared bathroom`,
			breakfastChip: "Breakfast included"
		},
		location: {
			eyebrow: "Getting here",
			title: "On the Plaza de Armas of Cabanaconde."
		},
		finalCta: {
			title: "Coming to the Colca?",
			body: "Message us with your dates and number of guests."
		}
	},
	rooms: {
		intro: {
			eyebrow: "Rooms",
			title: "Rooms and rates",
			body: `${TOTAL_ROOMS} rooms, all with shared bathroom. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`
		},
		card: {
			count: (n) => `${n} ${n > 1 ? "rooms" : "room"}`,
			sharedBathroom: "Shared bathroom",
			hotWater: "Hot water available",
			wifi: "Wi-Fi",
			breakfastIncluded: "Breakfast included",
			breakfastAsk: "Breakfast: ask on WhatsApp"
		},
		includes: {
			title: "What's included",
			body: "Breakfast with banana pancakes or scrambled eggs, served on the terrace with mountain views (double bed and twin rooms). Bathrooms are shared, with hot water available."
		},
		policies: {
			title: "Policies",
			checkIn: "Check-in",
			checkOut: "Check-out",
			cancellation: "Cancellation",
			cancellationValue: "Up to 24 hours before"
		}
	},
	services: {
		intro: {
			eyebrow: "Services",
			title: "Services",
			body: "The essentials for resting and for your Colca adventure."
		},
		groups: [
			{
				title: "During your stay",
				items: [
					{
						name: "Breakfast",
						body: "Banana pancakes or scrambled eggs, on the terrace. Included in double bed and twin rooms."
					},
					{
						name: "Hot water",
						body: "Available."
					},
					{
						name: "Wi-Fi",
						body: "Available."
					}
				]
			},
			{
				title: "For your canyon trip",
				items: [
					{
						name: "Backpack storage",
						body: "Free."
					},
					{
						name: "Shower",
						body: "Free after your canyon activities."
					},
					{
						name: "Trekking maps",
						body: "Available."
					},
					{
						name: "Transport",
						body: "To Cruz del Cóndor and the canyon. Ask for times and rates on WhatsApp."
					}
				]
			},
			{
				title: "At the hostel",
				items: [
					{
						name: "Restaurant",
						body: "Ask for times and rates on WhatsApp."
					},
					{
						name: "Laundry",
						body: "Ask for times and rates on WhatsApp."
					},
					{
						name: "Parking",
						body: "Outside the hostel."
					}
				]
			},
			{
				title: "Bookings we handle",
				items: [{
					name: "Cabanaconde–Puno bus",
					body: "Book it with us on WhatsApp."
				}]
			}
		]
	},
	colca: {
		intro: {
			eyebrow: "Plan your trip",
			title: "Explore the Colca Canyon from Cabanaconde",
			notice: "Destination planning information. Cabanaconde Backpackers helps with directions, lends maps and arranges transport to Cruz del Cóndor and the canyon; we don't run guided tours."
		},
		condor: {
			title: "Cruz del Cóndor",
			body: "Viewpoint to watch condors. Local sources recommend going early (approx. 7:00–10:00); treat this as guidance."
		},
		ticket: {
			title: "Tourist ticket and cash",
			body: "Entering the Colca requires the AUTOCOLCA tourist ticket: check current rates and conditions at the official source. Bring cash: local sources say there's no ATM in Cabanaconde.",
			link: "AUTOCOLCA"
		},
		routes: {
			caption: "Routes from Cabanaconde (estimates)",
			route: "Route",
			difficulty: "Difficulty",
			duration: "Estimated time",
			items: [
				{
					route: "Cabanaconde – Sangalle (Oasis)",
					difficulty: "Hard",
					duration: "≈ 6–6.5 h"
				},
				{
					route: "Cabanaconde – Llahuar",
					difficulty: "Moderate",
					duration: "≈ 5–5.5 h"
				},
				{
					route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
					difficulty: "Varies",
					duration: "Varies"
				}
			],
			notice: (date) => `Approximate times; they depend on your pace, altitude, weather and elevation change. Bring water, sunscreen and warm layers. Reviewed: ${date}.`
		}
	},
	gettingHere: {
		intro: {
			eyebrow: "Location and buses",
			title: "How to get to Cabanaconde Backpackers",
			body: "We're on the Plaza de Armas of Cabanaconde."
		},
		buses: {
			caption: "Buses Arequipa → Cabanaconde",
			company: "Company",
			departure: "Departure",
			names: {
				Trasandino: "Trasandino",
				Andalucía: "Andalucía",
				"Bus turístico": "Tourist bus"
			}
		},
		columns: {
			puno: {
				title: "Cabanaconde ↔ Puno",
				body: "You can book the bus to Puno with us.",
				button: "Book Puno bus"
			},
			local: {
				title: "Local transport",
				body: "We arrange transport to Cruz del Cóndor and the canyon. Details on WhatsApp."
			},
			parking: {
				title: "Parking and cash",
				body: "Parking outside the hostel. We recommend bringing cash."
			}
		}
	},
	book: {
		intro: {
			eyebrow: "Book & contact",
			title: "Book on WhatsApp"
		},
		steps: [
			"Message us with your dates and number of guests.",
			"We confirm availability and rate.",
			`Arrive from ${BUSINESS.checkIn}.`
		],
		faqTitle: "FAQ",
		faq: [
			{
				q: "Is breakfast included?",
				a: "Yes, with double bed and twin rooms: banana pancakes or scrambled eggs on the terrace. For the single room, ask on WhatsApp."
			},
			{
				q: "Are bathrooms shared?",
				a: "Yes, all rooms share bathrooms, with hot water available."
			},
			{
				q: "Can I store my backpack?",
				a: "Yes, free of charge, while you trek in the canyon."
			},
			{
				q: "Can I shower when I'm back from the canyon?",
				a: "Yes, the shower is free after your canyon activities."
			},
			{
				q: "Is there parking?",
				a: "Yes, outside the hostel."
			},
			{
				q: "How do I get here from Arequipa?",
				a: "By bus: Trasandino, Andalucía or tourist bus. See times on the Getting here page."
			},
			{
				q: "Can I book the bus to Puno?",
				a: "Yes, we book it for you. Message us on WhatsApp."
			},
			{
				q: "How late can I cancel?",
				a: "Up to 24 hours before arrival."
			}
		]
	},
	notices: {
		rates: (date) => `Rates provided by the hostel. Last updated: ${date}. Confirm your final rate and availability on WhatsApp.`,
		buses: (date) => `Schedules provided by the hostel. Last updated: ${date}. Times may change: confirm with the bus company before you travel.`
	},
	wa: {
		general: "Hi, I'd like to check availability at Cabanaconde Backpackers. Dates: __ · Guests: __",
		room: (type) => `Hi, I'm interested in a ${type} from __ to __ for __ guest(s)`,
		puno: "Hi, I'd like to book the Cabanaconde–Puno bus for __"
	},
	errors: {
		notFound: {
			heading: "Page not found",
			body: "The page you're looking for doesn't exist or has been moved.",
			goHome: "Go home"
		},
		boundary: {
			heading: "This page didn't load",
			body: "Something went wrong on our end. You can try refreshing or head back home.",
			retry: "Try again",
			goHome: "Go home"
		}
	}
};
var es = {
	/** Nombre del idioma en su propio idioma. */
	label: "Español",
	/** Etiqueta corta para el selector. */
	shortLabel: "ES",
	htmlLang: "es",
	ogLocale: "es_PE",
	meta: {
		home: {
			title: "Cabanaconde Backpackers | Hostal en la Plaza de Armas, Colca",
			description: "Hostal en la Plaza de Armas de Cabanaconde. Desayuno incluido en las habitaciones matrimonial y doble, mochilas gratis y transporte a Cruz del Cóndor. Reserva por WhatsApp."
		},
		rooms: {
			title: "Habitaciones y tarifas | Cabanaconde Backpackers",
			description: "Habitaciones matrimonial, doble y simple con baño compartido en Cabanaconde. Consulta tarifas por WhatsApp."
		},
		services: {
			title: "Servicios | Cabanaconde Backpackers",
			description: "Desayuno, agua caliente, Wi-Fi, mochilas y ducha gratis para trekkers, transporte a Cruz del Cóndor."
		},
		colca: {
			title: "Colca y excursiones desde Cabanaconde | Cabanaconde Backpackers",
			description: "Planifica tu visita al Cañón del Colca: Cruz del Cóndor, rutas a Sangalle y Llahuar, boleto turístico."
		},
		gettingHere: {
			title: "Cómo llegar y buses | Cabanaconde Backpackers",
			description: "Ubicación en la Plaza de Armas de Cabanaconde y horarios de buses desde Arequipa."
		},
		book: {
			title: "Reservar y contacto | Cabanaconde Backpackers",
			description: "Reserva por WhatsApp al +51 901 929 226. Políticas y preguntas frecuentes."
		},
		gallery: {
			title: "Galería de fotos de Cabanaconde y el Colca | Cabanaconde Backpackers",
			description: "Fotos de Cabanaconde, la Plaza de Armas, el Museo Juanita, el Oasis de Sangalle y los miradores del Cañón del Colca."
		}
	},
	nav: {
		main: "Principal",
		footer: "Pie de página",
		language: "Idioma",
		home: "Inicio",
		rooms: "Habitaciones",
		services: "Servicios",
		colca: "Colca",
		gettingHere: "Cómo llegar",
		gallery: "Galería",
		book: "Reservar y contacto",
		bookShort: "Reservar"
	},
	layout: {
		skip: "Saltar al contenido",
		openMenu: "Abrir menú",
		contact: "Contacto",
		whatsappPhone: "WhatsApp / Teléfono:",
		explore: "Explora",
		onPlaza: "En la Plaza de Armas de Cabanaconde",
		checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
		disclaimer: "Datos informados por el hostal. Tarifas y horarios pueden cambiar: confirma por WhatsApp."
	},
	common: {
		bookWhatsapp: "Reservar por WhatsApp",
		seeRooms: "Ver habitaciones",
		ask: "Consultar",
		orCall: "o llama al",
		openMaps: "Abrir en Google Maps",
		allServices: "Todos los servicios",
		detailsAndRates: "Ver detalles y tarifas",
		busesAndMap: "Ver buses y mapa",
		askWhatsapp: "Consultar por WhatsApp"
	},
	roomNames: {
		matrimonial: "Matrimonial",
		doble: "Doble",
		simple: "Simple"
	},
	home: {
		eyebrow: "Cabanaconde · Cañón del Colca",
		titleBefore: "Cabanaconde Backpackers, tu base en la ",
		titleAccent: "Plaza de Armas",
		titleAfter: ".",
		subtitle: "Siete habitaciones sencillas, desayuno incluido en las habitaciones matrimonial y doble, y todo lo que necesitas antes y después del cañón.",
		quickFacts: {
			aria: "Datos rápidos",
			from: "Desde",
			fromValue: `S/ ${MIN_PRICE}`,
			checkIn: "Check-in",
			checkOut: "Check-out",
			breakfast: "Desayuno en matrimonial y doble",
			breakfastValue: "Incluido"
		},
		trek: {
			eyebrow: "Para quienes van al cañón",
			title: "Antes y después del trekking, aquí te esperamos.",
			steps: [
				{
					n: "01",
					title: "Mochilas gratis",
					body: "Deja tu mochila antes de bajar al cañón, sin costo."
				},
				{
					n: "02",
					title: "Ducha gratis al volver",
					body: "Después de tu actividad en el cañón, date una ducha."
				},
				{
					n: "03",
					title: "Mapas de trekking",
					body: "Te orientamos con mapas antes de salir."
				},
				{
					n: "04",
					title: "Transporte",
					body: "A Cruz del Cóndor y al cañón. Consulta horarios por WhatsApp."
				}
			]
		},
		terrace: {
			eyebrow: "Desayuno en la terraza",
			title: "Panqueques de plátano o huevos revueltos, con las montañas enfrente.",
			body: "Servido en la terraza con vistas a las montañas. Incluido en las habitaciones matrimonial y doble."
		},
		roomsSection: { title: "Habitaciones" },
		roomCard: {
			describe: (count) => `${count} ${count > 1 ? "habitaciones" : "habitación"} · baño compartido`,
			breakfastChip: "Con desayuno"
		},
		location: {
			eyebrow: "Cómo llegar",
			title: "En la Plaza de Armas de Cabanaconde."
		},
		finalCta: {
			title: "¿Vienes al Colca?",
			body: "Escríbenos con tus fechas y número de personas."
		}
	},
	rooms: {
		intro: {
			eyebrow: "Habitaciones",
			title: "Habitaciones y tarifas",
			body: `${TOTAL_ROOMS} habitaciones, todas con baño compartido. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`
		},
		card: {
			count: (n) => `${n} ${n > 1 ? "habitaciones" : "habitación"}`,
			sharedBathroom: "Baño compartido",
			hotWater: "Agua caliente disponible",
			wifi: "Wi-Fi",
			breakfastIncluded: "Desayuno incluido",
			breakfastAsk: "Desayuno: consulta por WhatsApp"
		},
		includes: {
			title: "Qué incluye",
			body: "Desayuno con panqueques de plátano o huevos revueltos, servido en la terraza con vistas a las montañas (matrimonial y doble). Los baños son compartidos, con agua caliente disponible."
		},
		policies: {
			title: "Políticas",
			checkIn: "Check-in",
			checkOut: "Check-out",
			cancellation: "Cancelación",
			cancellationValue: "Hasta 24 horas antes"
		}
	},
	services: {
		intro: {
			eyebrow: "Servicios",
			title: "Servicios",
			body: "Lo esencial para descansar y para tu aventura en el Colca."
		},
		groups: [
			{
				title: "En tu estadía",
				items: [
					{
						name: "Desayuno",
						body: "Panqueques de plátano o huevos revueltos, en la terraza. En las habitaciones matrimonial y doble."
					},
					{
						name: "Agua caliente",
						body: "Disponible."
					},
					{
						name: "Wi-Fi",
						body: "Disponible."
					}
				]
			},
			{
				title: "Para tu actividad en el cañón",
				items: [
					{
						name: "Guardar mochilas",
						body: "Gratis."
					},
					{
						name: "Ducha",
						body: "Gratis después de tus actividades en el cañón."
					},
					{
						name: "Mapas de trekking",
						body: "Disponibles."
					},
					{
						name: "Transporte",
						body: "A Cruz del Cóndor y al cañón. Consulta horarios y tarifas por WhatsApp."
					}
				]
			},
			{
				title: "En el hostal",
				items: [
					{
						name: "Restaurante",
						body: "Consulta horarios y tarifas por WhatsApp."
					},
					{
						name: "Lavandería",
						body: "Consulta horarios y tarifas por WhatsApp."
					},
					{
						name: "Estacionamiento",
						body: "Afuera del hostal."
					}
				]
			},
			{
				title: "Reservas que gestionamos",
				items: [{
					name: "Bus Cabanaconde–Puno",
					body: "Resérvalo con nosotros por WhatsApp."
				}]
			}
		]
	},
	colca: {
		intro: {
			eyebrow: "Planifica",
			title: "Explora el Cañón del Colca desde Cabanaconde",
			notice: "Información de planificación del destino. Cabanaconde Backpackers te orienta, te presta mapas y organiza transporte a Cruz del Cóndor y al cañón; no operamos tours guiados."
		},
		condor: {
			title: "Cruz del Cóndor",
			body: "Mirador para ver cóndores. Fuentes locales recomiendan ir temprano (aprox. 7:00–10:00); tómalo como orientación."
		},
		ticket: {
			title: "Boleto turístico y efectivo",
			body: "El ingreso al Colca requiere boleto turístico de AUTOCOLCA: confirma tarifa y condiciones vigentes en la fuente oficial. Lleva efectivo: fuentes locales indican que no hay cajero en Cabanaconde.",
			link: "AUTOCOLCA"
		},
		routes: {
			caption: "Rutas desde Cabanaconde (estimaciones)",
			route: "Ruta",
			difficulty: "Dificultad",
			duration: "Duración estimada",
			items: [
				{
					route: "Cabanaconde – Sangalle (Oasis)",
					difficulty: "Alta",
					duration: "≈ 6–6,5 h"
				},
				{
					route: "Cabanaconde – Llahuar",
					difficulty: "Moderada",
					duration: "≈ 5–5,5 h"
				},
				{
					route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
					difficulty: "Variable",
					duration: "Según ruta"
				}
			],
			notice: (date) => `Duraciones aproximadas; dependen de tu ritmo, la altitud, el clima y el desnivel. Lleva agua, protector solar y capas de abrigo. Revisado: ${date}.`
		}
	},
	gettingHere: {
		intro: {
			eyebrow: "Ubicación y buses",
			title: "Cómo llegar a Cabanaconde Backpackers",
			body: "Estamos en la Plaza de Armas de Cabanaconde."
		},
		buses: {
			caption: "Buses Arequipa → Cabanaconde",
			company: "Empresa",
			departure: "Salida",
			/** Nombre visible de cada empresa, indexado por el nombre de site-data. */
			names: {
				Trasandino: "Trasandino",
				Andalucía: "Andalucía",
				"Bus turístico": "Bus turístico"
			}
		},
		columns: {
			puno: {
				title: "Cabanaconde ↔ Puno",
				body: "Puedes reservar el bus a Puno con nosotros.",
				button: "Reservar bus a Puno"
			},
			local: {
				title: "Transporte local",
				body: "Organizamos transporte a Cruz del Cóndor y al cañón. Detalles por WhatsApp."
			},
			parking: {
				title: "Estacionamiento y efectivo",
				body: "Estacionamiento afuera del hostal. Te recomendamos traer efectivo."
			}
		}
	},
	book: {
		intro: {
			eyebrow: "Reservar y contacto",
			title: "Reserva por WhatsApp"
		},
		steps: [
			"Escríbenos con tus fechas y número de personas.",
			"Te confirmamos disponibilidad y tarifa.",
			`Llega desde las ${BUSINESS.checkIn}.`
		],
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Incluye desayuno?",
				a: "Sí, en las habitaciones matrimonial y doble: panqueques de plátano o huevos revueltos en la terraza. Para la simple, consulta por WhatsApp."
			},
			{
				q: "¿Los baños son compartidos?",
				a: "Sí, todas las habitaciones tienen baño compartido, con agua caliente disponible."
			},
			{
				q: "¿Puedo guardar mi mochila?",
				a: "Sí, gratis, mientras haces tu trekking en el cañón."
			},
			{
				q: "¿Puedo ducharme al volver del cañón?",
				a: "Sí, la ducha es gratis después de tus actividades en el cañón."
			},
			{
				q: "¿Hay estacionamiento?",
				a: "Sí, afuera del hostal."
			},
			{
				q: "¿Cómo llego desde Arequipa?",
				a: "En bus: Trasandino, Andalucía o bus turístico. Revisa horarios en la página Cómo llegar."
			},
			{
				q: "¿Puedo reservar el bus a Puno?",
				a: "Sí, lo reservamos por ti. Escríbenos por WhatsApp."
			},
			{
				q: "¿Hasta cuándo puedo cancelar?",
				a: "Hasta 24 horas antes de tu llegada."
			}
		]
	},
	notices: {
		rates: (date) => `Tarifas informadas por el hostal. Última actualización: ${date}. Confirma tu tarifa final y la disponibilidad por WhatsApp.`,
		buses: (date) => `Horarios informados por el hostal. Última actualización: ${date}. Los horarios pueden cambiar: confirma con la empresa antes de viajar.`
	},
	/** Mensajes que se precargan al abrir WhatsApp. */
	wa: {
		general: "Hola, quisiera consultar disponibilidad en Cabanaconde Backpackers. Fechas: __ · Personas: __",
		room: (type) => `Hola, me interesa una habitación ${type} del __ al __ para __ persona(s)`,
		puno: "Hola, quisiera reservar el bus Cabanaconde–Puno para el día __"
	},
	errors: {
		notFound: {
			heading: "Página no encontrada",
			body: "La página que buscas no existe o se ha movido.",
			goHome: "Ir al inicio"
		},
		boundary: {
			heading: "Esta página no cargó",
			body: "Algo falló de nuestro lado. Intenta actualizar o vuelve al inicio.",
			retry: "Reintentar",
			goHome: "Ir al inicio"
		}
	}
};
var fr = {
	label: "Français",
	shortLabel: "FR",
	htmlLang: "fr",
	ogLocale: "fr_FR",
	meta: {
		home: {
			title: "Cabanaconde Backpackers | Auberge sur la Plaza de Armas, Colca",
			description: "Auberge sur la Plaza de Armas de Cabanaconde. Petit-déjeuner inclus dans les chambres lit double et twin, bagagerie gratuite et transport à Cruz del Cóndor. Réservez par WhatsApp."
		},
		rooms: {
			title: "Chambres et tarifs | Cabanaconde Backpackers",
			description: "Chambres lit double, twin et individuelle avec salle de bain partagée à Cabanaconde. Tarifs par WhatsApp."
		},
		services: {
			title: "Services de l'auberge | Cabanaconde Backpackers",
			description: "Petit-déjeuner, eau chaude, Wi-Fi, bagagerie et douche gratuites pour les randonneurs, transport à Cruz del Cóndor."
		},
		colca: {
			title: "Colca et excursions depuis Cabanaconde | Cabanaconde Backpackers",
			description: "Planifiez votre visite du canyon de Colca : Cruz del Cóndor, itinéraires vers Sangalle et Llahuar, billet touristique."
		},
		gettingHere: {
			title: "Comment venir et bus | Cabanaconde Backpackers",
			description: "Emplacement sur la Plaza de Armas de Cabanaconde et horaires de bus depuis Arequipa."
		},
		book: {
			title: "Réserver et contact | Cabanaconde Backpackers",
			description: "Réservez par WhatsApp au +51 901 929 226. Politiques et questions fréquentes."
		},
		gallery: {
			title: "Galerie photo de Cabanaconde et du canyon de Colca | Cabanaconde Backpackers",
			description: "Photos de Cabanaconde, de la Plaza de Armas, du musée Juanita, de l'oasis de Sangalle et des belvédères du canyon de Colca."
		}
	},
	nav: {
		main: "Principal",
		footer: "Pied de page",
		language: "Langue",
		home: "Accueil",
		rooms: "Chambres",
		services: "Services",
		colca: "Colca",
		gettingHere: "Comment venir",
		gallery: "Galerie",
		book: "Réserver et contact",
		bookShort: "Réserver"
	},
	layout: {
		skip: "Aller au contenu",
		openMenu: "Ouvrir le menu",
		contact: "Contact",
		whatsappPhone: "WhatsApp / Téléphone :",
		explore: "Explorer",
		onPlaza: "Sur la Plaza de Armas de Cabanaconde",
		checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
		disclaimer: "Informations fournies par l'auberge. Tarifs et horaires peuvent changer : confirmez par WhatsApp."
	},
	common: {
		bookWhatsapp: "Réserver par WhatsApp",
		seeRooms: "Voir les chambres",
		ask: "Demander",
		orCall: "ou appeler le",
		openMaps: "Ouvrir dans Google Maps",
		allServices: "Tous les services",
		detailsAndRates: "Détails et tarifs",
		busesAndMap: "Bus et carte",
		askWhatsapp: "Demander par WhatsApp"
	},
	roomNames: {
		matrimonial: "Chambre lit double",
		doble: "Chambre twin",
		simple: "Chambre individuelle"
	},
	home: {
		eyebrow: "Cabanaconde · Canyon de Colca",
		titleBefore: "Cabanaconde Backpackers, votre base sur la ",
		titleAccent: "Plaza de Armas",
		titleAfter: ".",
		subtitle: "Sept chambres simples, petit-déjeuner inclus dans les chambres lit double et twin, et tout ce dont vous avez besoin avant et après le canyon.",
		quickFacts: {
			aria: "Informations rapides",
			from: "À partir de",
			fromValue: `S/ ${MIN_PRICE}`,
			checkIn: "Check-in",
			checkOut: "Check-out",
			breakfast: "Petit-déjeuner (lit double/twin)",
			breakfastValue: "Inclus"
		},
		trek: {
			eyebrow: "Pour les randonneurs du canyon",
			title: "Avant et après votre trek, nous sommes là.",
			steps: [
				{
					n: "01",
					title: "Bagagerie gratuite",
					body: "Laissez votre sac avant de descendre dans le canyon, sans frais."
				},
				{
					n: "02",
					title: "Douche gratuite au retour",
					body: "Après votre activité dans le canyon, prenez une douche."
				},
				{
					n: "03",
					title: "Cartes de randonnée",
					body: "Nous vous orientons avec des cartes avant de partir."
				},
				{
					n: "04",
					title: "Transport",
					body: "Vers Cruz del Cóndor et le canyon. Demandez les horaires par WhatsApp."
				}
			]
		},
		terrace: {
			eyebrow: "Petit-déjeuner sur la terrasse",
			title: "Crêpes à la banane ou œufs brouillés, avec les montagnes en face.",
			body: "Servi sur la terrasse avec vue sur les montagnes. Inclus dans les chambres lit double et twin."
		},
		roomsSection: { title: "Chambres" },
		roomCard: {
			describe: (count) => `${count} ${count > 1 ? "chambres" : "chambre"} · salle de bain partagée`,
			breakfastChip: "Avec petit-déjeuner"
		},
		location: {
			eyebrow: "Comment venir",
			title: "Sur la Plaza de Armas de Cabanaconde."
		},
		finalCta: {
			title: "Vous venez au Colca ?",
			body: "Écrivez-nous avec vos dates et le nombre de personnes."
		}
	},
	rooms: {
		intro: {
			eyebrow: "Chambres",
			title: "Chambres et tarifs",
			body: `${TOTAL_ROOMS} chambres, toutes avec salle de bain partagée. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`
		},
		card: {
			count: (n) => `${n} ${n > 1 ? "chambres" : "chambre"}`,
			sharedBathroom: "Salle de bain partagée",
			hotWater: "Eau chaude disponible",
			wifi: "Wi-Fi",
			breakfastIncluded: "Petit-déjeuner inclus",
			breakfastAsk: "Petit-déjeuner : demandez par WhatsApp"
		},
		includes: {
			title: "Ce qui est inclus",
			body: "Petit-déjeuner avec crêpes à la banane ou œufs brouillés, servi sur la terrasse avec vue sur les montagnes (lit double et twin). Les salles de bain sont partagées, avec eau chaude disponible."
		},
		policies: {
			title: "Politiques",
			checkIn: "Check-in",
			checkOut: "Check-out",
			cancellation: "Annulation",
			cancellationValue: "Jusqu'à 24 heures avant"
		}
	},
	services: {
		intro: {
			eyebrow: "Services",
			title: "Services",
			body: "L'essentiel pour se reposer et pour votre aventure au Colca."
		},
		groups: [
			{
				title: "Pendant votre séjour",
				items: [
					{
						name: "Petit-déjeuner",
						body: "Crêpes à la banane ou œufs brouillés, sur la terrasse. Inclus dans les chambres lit double et twin."
					},
					{
						name: "Eau chaude",
						body: "Disponible."
					},
					{
						name: "Wi-Fi",
						body: "Disponible."
					}
				]
			},
			{
				title: "Pour votre activité dans le canyon",
				items: [
					{
						name: "Bagagerie",
						body: "Gratuite."
					},
					{
						name: "Douche",
						body: "Gratuite après vos activités dans le canyon."
					},
					{
						name: "Cartes de randonnée",
						body: "Disponibles."
					},
					{
						name: "Transport",
						body: "Vers Cruz del Cóndor et le canyon. Demandez horaires et tarifs par WhatsApp."
					}
				]
			},
			{
				title: "À l'auberge",
				items: [
					{
						name: "Restaurant",
						body: "Demandez horaires et tarifs par WhatsApp."
					},
					{
						name: "Blanchisserie",
						body: "Demandez horaires et tarifs par WhatsApp."
					},
					{
						name: "Parking",
						body: "À l'extérieur de l'auberge."
					}
				]
			},
			{
				title: "Réservations que nous gérons",
				items: [{
					name: "Bus Cabanaconde–Puno",
					body: "Réservez-le avec nous par WhatsApp."
				}]
			}
		]
	},
	colca: {
		intro: {
			eyebrow: "Planifier",
			title: "Explorez le canyon de Colca depuis Cabanaconde",
			notice: "Informations de planification de la destination. Cabanaconde Backpackers vous oriente, prête des cartes et organise le transport vers Cruz del Cóndor et le canyon ; nous n'opérons pas de visites guidées."
		},
		condor: {
			title: "Cruz del Cóndor",
			body: "Point de vue pour observer les condors. Les sources locales recommandent d'y aller tôt (env. 7h00–10h00) ; à titre indicatif."
		},
		ticket: {
			title: "Billet touristique et espèces",
			body: "L'entrée au Colca nécessite le billet touristique d'AUTOCOLCA : confirmez tarifs et conditions en vigueur à la source officielle. Emportez des espèces : les sources locales indiquent qu'il n'y a pas de distributeur à Cabanaconde.",
			link: "AUTOCOLCA"
		},
		routes: {
			caption: "Itinéraires depuis Cabanaconde (estimations)",
			route: "Itinéraire",
			difficulty: "Difficulté",
			duration: "Durée estimée",
			items: [
				{
					route: "Cabanaconde – Sangalle (Oasis)",
					difficulty: "Élevée",
					duration: "≈ 6–6,5 h"
				},
				{
					route: "Cabanaconde – Llahuar",
					difficulty: "Modérée",
					duration: "≈ 5–5,5 h"
				},
				{
					route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
					difficulty: "Variable",
					duration: "Selon l'itinéraire"
				}
			],
			notice: (date) => `Durées approximatives ; elles dépendent de votre rythme, de l'altitude, de la météo et du dénivelé. Emportez de l'eau, de la crème solaire et des couches chaudes. Vérifié : ${date}.`
		}
	},
	gettingHere: {
		intro: {
			eyebrow: "Emplacement et bus",
			title: "Comment venir à Cabanaconde Backpackers",
			body: "Nous sommes sur la Plaza de Armas de Cabanaconde."
		},
		buses: {
			caption: "Bus Arequipa → Cabanaconde",
			company: "Compagnie",
			departure: "Départ",
			names: {
				Trasandino: "Trasandino",
				Andalucía: "Andalucía",
				"Bus turístico": "Bus touristique"
			}
		},
		columns: {
			puno: {
				title: "Cabanaconde ↔ Puno",
				body: "Vous pouvez réserver le bus pour Puno avec nous.",
				button: "Réserver le bus pour Puno"
			},
			local: {
				title: "Transport local",
				body: "Nous organisons le transport vers Cruz del Cóndor et le canyon. Détails par WhatsApp."
			},
			parking: {
				title: "Parking et espèces",
				body: "Parking à l'extérieur de l'auberge. Nous vous recommandons d'apporter des espèces."
			}
		}
	},
	book: {
		intro: {
			eyebrow: "Réserver et contact",
			title: "Réservez par WhatsApp"
		},
		steps: [
			"Écrivez-nous avec vos dates et le nombre de personnes.",
			"Nous confirmons la disponibilité et le tarif.",
			`Arrivez à partir de ${BUSINESS.checkIn}.`
		],
		faqTitle: "Questions fréquentes",
		faq: [
			{
				q: "Le petit-déjeuner est-il inclus ?",
				a: "Oui, dans les chambres lit double et twin : crêpes à la banane ou œufs brouillés sur la terrasse. Pour l'individuelle, demandez par WhatsApp."
			},
			{
				q: "Les salles de bain sont-elles partagées ?",
				a: "Oui, toutes les chambres ont une salle de bain partagée, avec eau chaude disponible."
			},
			{
				q: "Puis-je laisser mon sac ?",
				a: "Oui, gratuitement, pendant votre trek dans le canyon."
			},
			{
				q: "Puis-je prendre une douche au retour du canyon ?",
				a: "Oui, la douche est gratuite après vos activités dans le canyon."
			},
			{
				q: "Y a-t-il un parking ?",
				a: "Oui, à l'extérieur de l'auberge."
			},
			{
				q: "Comment venir depuis Arequipa ?",
				a: "En bus : Trasandino, Andalucía ou bus touristique. Voir les horaires sur la page Comment venir."
			},
			{
				q: "Puis-je réserver le bus pour Puno ?",
				a: "Oui, nous le réservons pour vous. Écrivez-nous par WhatsApp."
			},
			{
				q: "Jusqu'à quand puis-je annuler ?",
				a: "Jusqu'à 24 heures avant votre arrivée."
			}
		]
	},
	notices: {
		rates: (date) => `Tarifs fournis par l'auberge. Dernière mise à jour : ${date}. Confirmez votre tarif final et la disponibilité par WhatsApp.`,
		buses: (date) => `Horaires fournis par l'auberge. Dernière mise à jour : ${date}. Les horaires peuvent changer : confirmez avec la compagnie avant de voyager.`
	},
	wa: {
		general: "Bonjour, je souhaiterais vérifier la disponibilité au Cabanaconde Backpackers. Dates : __ · Personnes : __",
		room: (type) => `Bonjour, je suis intéressé(e) par une chambre ${type} du __ au __ pour __ personne(s)`,
		puno: "Bonjour, je souhaiterais réserver le bus Cabanaconde–Puno pour le __"
	},
	errors: {
		notFound: {
			heading: "Page non trouvée",
			body: "La page que vous cherchez n'existe pas ou a été déplacée.",
			goHome: "Retour à l'accueil"
		},
		boundary: {
			heading: "Cette page n'a pas chargé",
			body: "Une erreur s'est produite de notre côté. Essayez d'actualiser ou retournez à l'accueil.",
			retry: "Réessayer",
			goHome: "Retour à l'accueil"
		}
	}
};
var DICTS = {
	es,
	en,
	pt: {
		label: "Português",
		shortLabel: "PT",
		htmlLang: "pt",
		ogLocale: "pt_BR",
		meta: {
			home: {
				title: "Cabanaconde Backpackers | Hostel na Plaza de Armas, Colca",
				description: "Hostel na Plaza de Armas de Cabanaconde. Café da manhã incluso nos quartos de casal e duplo, armazenamento de mochilas grátis e transporte para Cruz del Cóndor. Reserve pelo WhatsApp."
			},
			rooms: {
				title: "Quartos e tarifas | Cabanaconde Backpackers",
				description: "Quartos de casal, duplo e individual com banheiro compartilhado em Cabanaconde. Consulte tarifas pelo WhatsApp."
			},
			services: {
				title: "Serviços | Cabanaconde Backpackers",
				description: "Café da manhã, água quente, Wi-Fi, armazenamento de mochilas e ducha grátis para trekkers, transporte para Cruz del Cóndor."
			},
			colca: {
				title: "Colca e passeios a partir de Cabanaconde | Cabanaconde Backpackers",
				description: "Planeje sua visita ao Cânion do Colca: Cruz del Cóndor, rotas para Sangalle e Llahuar, ingresso turístico."
			},
			gettingHere: {
				title: "Como chegar e ônibus | Cabanaconde Backpackers",
				description: "Localização na Plaza de Armas de Cabanaconde e horários de ônibus a partir de Arequipa."
			},
			book: {
				title: "Reservar e contato | Cabanaconde Backpackers",
				description: "Reserve pelo WhatsApp no +51 901 929 226. Políticas e perguntas frequentes."
			},
			gallery: {
				title: "Galeria de fotos de Cabanaconde e do Colca | Cabanaconde Backpackers",
				description: "Fotos de Cabanaconde, da Plaza de Armas, do Museu Juanita, do Oásis de Sangalle e dos mirantes do Cânion do Colca."
			}
		},
		nav: {
			main: "Principal",
			footer: "Rodapé",
			language: "Idioma",
			home: "Início",
			rooms: "Quartos",
			services: "Serviços",
			colca: "Colca",
			gettingHere: "Como chegar",
			gallery: "Galeria",
			book: "Reservar e contato",
			bookShort: "Reservar"
		},
		layout: {
			skip: "Pular para o conteúdo",
			openMenu: "Abrir menu",
			contact: "Contato",
			whatsappPhone: "WhatsApp / Telefone:",
			explore: "Explore",
			onPlaza: "Na Plaza de Armas de Cabanaconde",
			checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
			disclaimer: "Dados informados pelo hostel. Tarifas e horários podem mudar: confirme pelo WhatsApp."
		},
		common: {
			bookWhatsapp: "Reservar pelo WhatsApp",
			seeRooms: "Ver quartos",
			ask: "Consultar",
			orCall: "ou ligue para",
			openMaps: "Abrir no Google Maps",
			allServices: "Todos os serviços",
			detailsAndRates: "Ver detalhes e tarifas",
			busesAndMap: "Ver ônibus e mapa",
			askWhatsapp: "Consultar pelo WhatsApp"
		},
		roomNames: {
			matrimonial: "Quarto de casal",
			doble: "Quarto duplo",
			simple: "Quarto individual"
		},
		home: {
			eyebrow: "Cabanaconde · Cânion do Colca",
			titleBefore: "Cabanaconde Backpackers, sua base na ",
			titleAccent: "Plaza de Armas",
			titleAfter: ".",
			subtitle: "Sete quartos simples, café da manhã incluso nos quartos de casal e duplo, e tudo o que você precisa antes e depois do cânion.",
			quickFacts: {
				aria: "Informações rápidas",
				from: "A partir de",
				fromValue: `S/ ${MIN_PRICE}`,
				checkIn: "Check-in",
				checkOut: "Check-out",
				breakfast: "Café da manhã em casal e duplo",
				breakfastValue: "Incluso"
			},
			trek: {
				eyebrow: "Para quem vai ao cânion",
				title: "Antes e depois do trekking, aqui estamos te esperando.",
				steps: [
					{
						n: "01",
						title: "Mochilas grátis",
						body: "Deixe sua mochila antes de descer ao cânion, sem custo."
					},
					{
						n: "02",
						title: "Ducha grátis ao voltar",
						body: "Depois da sua atividade no cânion, tome uma ducha."
					},
					{
						n: "03",
						title: "Mapas de trekking",
						body: "Orientamos você com mapas antes de sair."
					},
					{
						n: "04",
						title: "Transporte",
						body: "Para Cruz del Cóndor e para o cânion. Consulte horários pelo WhatsApp."
					}
				]
			},
			terrace: {
				eyebrow: "Café da manhã no terraço",
				title: "Panquecas de banana ou ovos mexidos, com as montanhas na frente.",
				body: "Servido no terraço com vista para as montanhas. Incluso nos quartos de casal e duplo."
			},
			roomsSection: { title: "Quartos" },
			roomCard: {
				describe: (count) => `${count} ${count > 1 ? "quartos" : "quarto"} · banheiro compartilhado`,
				breakfastChip: "Com café da manhã"
			},
			location: {
				eyebrow: "Como chegar",
				title: "Na Plaza de Armas de Cabanaconde."
			},
			finalCta: {
				title: "Vem para o Colca?",
				body: "Escreva para nós com suas datas e número de pessoas."
			}
		},
		rooms: {
			intro: {
				eyebrow: "Quartos",
				title: "Quartos e tarifas",
				body: `${TOTAL_ROOMS} quartos, todos com banheiro compartilhado. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`
			},
			card: {
				count: (n) => `${n} ${n > 1 ? "quartos" : "quarto"}`,
				sharedBathroom: "Banheiro compartilhado",
				hotWater: "Água quente disponível",
				wifi: "Wi-Fi",
				breakfastIncluded: "Café da manhã incluso",
				breakfastAsk: "Café da manhã: consulte pelo WhatsApp"
			},
			includes: {
				title: "O que está incluso",
				body: "Café da manhã com panquecas de banana ou ovos mexidos, servido no terraço com vista para as montanhas (casal e duplo). Os banheiros são compartilhados, com água quente disponível."
			},
			policies: {
				title: "Políticas",
				checkIn: "Check-in",
				checkOut: "Check-out",
				cancellation: "Cancelamento",
				cancellationValue: "Até 24 horas antes"
			}
		},
		services: {
			intro: {
				eyebrow: "Serviços",
				title: "Serviços",
				body: "O essencial para descansar e para sua aventura no Colca."
			},
			groups: [
				{
					title: "Na sua estadia",
					items: [
						{
							name: "Café da manhã",
							body: "Panquecas de banana ou ovos mexidos, no terraço. Incluso nos quartos de casal e duplo."
						},
						{
							name: "Água quente",
							body: "Disponível."
						},
						{
							name: "Wi-Fi",
							body: "Disponível."
						}
					]
				},
				{
					title: "Para sua atividade no cânion",
					items: [
						{
							name: "Armazenar mochilas",
							body: "Grátis."
						},
						{
							name: "Ducha",
							body: "Grátis após suas atividades no cânion."
						},
						{
							name: "Mapas de trekking",
							body: "Disponíveis."
						},
						{
							name: "Transporte",
							body: "Para Cruz del Cóndor e para o cânion. Consulte horários e tarifas pelo WhatsApp."
						}
					]
				},
				{
					title: "No hostel",
					items: [
						{
							name: "Restaurante",
							body: "Consulte horários e tarifas pelo WhatsApp."
						},
						{
							name: "Lavanderia",
							body: "Consulte horários e tarifas pelo WhatsApp."
						},
						{
							name: "Estacionamento",
							body: "Fora do hostel."
						}
					]
				},
				{
					title: "Reservas que gerenciamos",
					items: [{
						name: "Ônibus Cabanaconde–Puno",
						body: "Reserve com a gente pelo WhatsApp."
					}]
				}
			]
		},
		colca: {
			intro: {
				eyebrow: "Planeje",
				title: "Explore o Cânion do Colca a partir de Cabanaconde",
				notice: "Informações de planejamento do destino. O Cabanaconde Backpackers orienta você, empresta mapas e organiza transporte para Cruz del Cóndor e para o cânion; não operamos tours guiados."
			},
			condor: {
				title: "Cruz del Cóndor",
				body: "Mirante para ver condores. Fontes locais recomendam ir cedo (aprox. 7:00–10:00); considere como orientação."
			},
			ticket: {
				title: "Ingresso turístico e dinheiro em espécie",
				body: "A entrada no Colca requer o ingresso turístico da AUTOCOLCA: confirme tarifas e condições vigentes na fonte oficial. Leve dinheiro em espécie: fontes locais indicam que não há caixa eletrônico em Cabanaconde.",
				link: "AUTOCOLCA"
			},
			routes: {
				caption: "Rotas a partir de Cabanaconde (estimativas)",
				route: "Rota",
				difficulty: "Dificuldade",
				duration: "Duração estimada",
				items: [
					{
						route: "Cabanaconde – Sangalle (Oasis)",
						difficulty: "Alta",
						duration: "≈ 6–6,5 h"
					},
					{
						route: "Cabanaconde – Llahuar",
						difficulty: "Moderada",
						duration: "≈ 5–5,5 h"
					},
					{
						route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
						difficulty: "Variável",
						duration: "Conforme a rota"
					}
				],
				notice: (date) => `Durações aproximadas; dependem do seu ritmo, da altitude, do clima e do desnível. Leve água, protetor solar e camadas de agasalho. Revisado: ${date}.`
			}
		},
		gettingHere: {
			intro: {
				eyebrow: "Localização e ônibus",
				title: "Como chegar ao Cabanaconde Backpackers",
				body: "Estamos na Plaza de Armas de Cabanaconde."
			},
			buses: {
				caption: "Ônibus Arequipa → Cabanaconde",
				company: "Empresa",
				departure: "Partida",
				names: {
					Trasandino: "Trasandino",
					Andalucía: "Andalucía",
					"Bus turístico": "Ônibus turístico"
				}
			},
			columns: {
				puno: {
					title: "Cabanaconde ↔ Puno",
					body: "Você pode reservar o ônibus para Puno com a gente.",
					button: "Reservar ônibus para Puno"
				},
				local: {
					title: "Transporte local",
					body: "Organizamos transporte para Cruz del Cóndor e para o cânion. Detalhes pelo WhatsApp."
				},
				parking: {
					title: "Estacionamento e dinheiro em espécie",
					body: "Estacionamento fora do hostel. Recomendamos trazer dinheiro em espécie."
				}
			}
		},
		book: {
			intro: {
				eyebrow: "Reservar e contato",
				title: "Reserve pelo WhatsApp"
			},
			steps: [
				"Escreva para nós com suas datas e número de pessoas.",
				"Confirmamos disponibilidade e tarifa.",
				`Chegue a partir das ${BUSINESS.checkIn}.`
			],
			faqTitle: "Perguntas frequentes",
			faq: [
				{
					q: "Inclui café da manhã?",
					a: "Sim, nos quartos de casal e duplo: panquecas de banana ou ovos mexidos no terraço. Para o individual, consulte pelo WhatsApp."
				},
				{
					q: "Os banheiros são compartilhados?",
					a: "Sim, todos os quartos têm banheiro compartilhado, com água quente disponível."
				},
				{
					q: "Posso armazenar minha mochila?",
					a: "Sim, grátis, enquanto você faz seu trekking no cânion."
				},
				{
					q: "Posso tomar ducha ao voltar do cânion?",
					a: "Sim, a ducha é grátis após suas atividades no cânion."
				},
				{
					q: "Há estacionamento?",
					a: "Sim, fora do hostel."
				},
				{
					q: "Como chego a partir de Arequipa?",
					a: "De ônibus: Trasandino, Andalucía ou ônibus turístico. Veja os horários na página Como chegar."
				},
				{
					q: "Posso reservar o ônibus para Puno?",
					a: "Sim, reservamos para você. Escreva para nós pelo WhatsApp."
				},
				{
					q: "Até quando posso cancelar?",
					a: "Até 24 horas antes da sua chegada."
				}
			]
		},
		notices: {
			rates: (date) => `Tarifas informadas pelo hostel. Última atualização: ${date}. Confirme sua tarifa final e a disponibilidade pelo WhatsApp.`,
			buses: (date) => `Horários informados pelo hostel. Última atualização: ${date}. Os horários podem mudar: confirme com a empresa antes de viajar.`
		},
		wa: {
			general: "Olá, gostaria de consultar disponibilidade no Cabanaconde Backpackers. Datas: __ · Pessoas: __",
			room: (type) => `Olá, tenho interesse em um ${type} de __ a __ para __ pessoa(s)`,
			puno: "Olá, gostaria de reservar o ônibus Cabanaconde–Puno para o dia __"
		},
		errors: {
			notFound: {
				heading: "Página não encontrada",
				body: "A página que você procura não existe ou foi movida.",
				goHome: "Ir ao início"
			},
			boundary: {
				heading: "Esta página não carregou",
				body: "Algo falhou do nosso lado. Tente atualizar ou volte ao início.",
				retry: "Tentar novamente",
				goHome: "Ir ao início"
			}
		}
	},
	de,
	fr
};
function getDict(locale) {
	return DICTS[locale];
}
/** Imagen que se comparte al pegar una página en redes o WhatsApp. */
var SOCIAL_IMAGES = {
	home: "/images/colca-sendero.jpg",
	gallery: "/images/colca-sendero.jpg",
	colca: "/images/colca-viajeros.jpg",
	gettingHere: "/images/plaza-cabanaconde.jpg"
};
/** Metadatos SEO de una página, en el idioma pedido (título, descripción, hreflang). */
function pageHead(locale, page) {
	const dict = DICTS[locale];
	const { title, description } = dict.meta[page];
	const socialImage = `${SITE_URL}${SOCIAL_IMAGES[page] ?? "/images/oasis-sangalle.jpg"}`;
	return {
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:locale",
				content: dict.ogLocale
			},
			{
				property: "og:image",
				content: socialImage
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			},
			{
				name: "twitter:image",
				content: socialImage
			},
			...isTranslated(locale) ? [] : [{
				name: "robots",
				content: "noindex, nofollow"
			}]
		],
		links: [...PUBLIC_LOCALES.map((l) => ({
			rel: "alternate",
			hrefLang: l,
			href: PATHS[page][l]
		})), {
			rel: "alternate",
			hrefLang: "x-default",
			href: PATHS[page]["es"]
		}]
	};
}
/** Enlaces del selector de idioma. Solo ofrece idiomas ya traducidos. */
function localeLinks(page, current) {
	return PUBLIC_LOCALES.map((locale) => ({
		locale,
		label: DICTS[locale].shortLabel,
		name: DICTS[locale].label,
		href: PATHS[page][locale],
		isCurrent: locale === current
	}));
}
//#endregion
export { ROOMS as a, localeLinks as c, waLink as d, PATHS as i, mapsUrl as l, BUSINESS as n, formatDate as o, LAST_UPDATED as r, getDict as s, BUSES as t, pageHead as u };
