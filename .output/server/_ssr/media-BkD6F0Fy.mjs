import { r as __toESM } from "../_runtime.mjs";
import { a as ROOMS, c as localeLinks, d as waLink, i as PATHS, n as BUSINESS, o as formatDate, r as LAST_UPDATED, s as getDict } from "./i18n-B-iZLbA5.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ChevronLeft, i as ChevronRight, n as Globe, o as ChevronDown, r as Circle, s as Check, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, c as DialogTrigger, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-BkD6F0Fy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MEDIA_COPY = {
	es: {
		homeGallery: {
			eyebrow: "Galería",
			title: "Así se ven Cabanaconde y el cañón",
			intro: "El pueblo, la plaza, Sangalle y los miradores. Toca una foto para abrir la galería completa.",
			link: "Ver la galería completa"
		},
		colca: {
			heroCaption: "El Cañón del Colca desde un mirador de Cabanaconde.",
			places: {
				eyebrow: "Lugares imprescindibles",
				title: "Cuatro paradas para entender Cabanaconde",
				intro: "El pueblo es la puerta de entrada al cañón. Estas son las paradas que más nos preguntan.",
				cta: "Ver más fotos en la galería",
				items: {
					oasis: {
						title: "Oasis de Sangalle",
						body: "El clásico: bajada exigente, piscina y palmeras al fondo del cañón. Calcula 6–6,5 h de ida y vuelta."
					},
					sendero: {
						title: "Cruz del Cóndor y miradores",
						body: "Madruga para ver cóndores y disfrutar del amanecer sobre el cañón. Podemos ayudarte con el transporte."
					},
					plaza: {
						title: "Plaza de Armas",
						body: "El corazón de Cabanaconde y el punto de referencia para encontrar el hostal."
					},
					museo: {
						title: "Museo Juanita",
						body: "Una torre de piedra con historia y vistas del valle. Consulta horarios antes de subir."
					}
				}
			}
		},
		gettingHere: { arrival: {
			eyebrow: "Llegar en bus",
			title: "La plaza es tu punto de llegada",
			body: "Los buses desde Arequipa te dejan en Cabanaconde. Desde la Plaza de Armas, el hostal queda a pocos pasos: usa la plaza y su letrero como referencia.",
			link: "Ver fotos de la plaza"
		} },
		promo: {
			eyebrow: "Destino",
			title: "El cañón empieza en la plaza",
			body: "Sangalle, la Cruz del Cóndor y los miradores están a tu alrededor. Mira las fotos y planifica tu ruta.",
			primary: "Explorar el Colca",
			secondary: "Ver galería"
		},
		gallery: {
			eyebrow: "Galería",
			heading: "Cabanaconde, el cañón y Sangalle en imágenes",
			intro: "Un recorrido visual por el pueblo, la Plaza de Armas, Sangalle y los miradores que rodean al hostal. Toca una foto para verla en grande.",
			filterLabel: "Filtrar fotos por lugar",
			filters: {
				all: "Todo",
				cabanaconde: "Cabanaconde",
				colca: "Cañón del Colca",
				sangalle: "Sangalle"
			},
			count: (n) => `Mostrando ${n} ${n === 1 ? "foto" : "fotos"}`,
			credit: "Fotografías del cañón: Daniel Reynaga y Ernesto Rosas / Pexels.",
			ctaTitle: "¿Te gusta lo que ves?",
			ctaBody: "Escríbenos con tus fechas y número de personas. Te ayudamos a organizar la estadía.",
			gettingLink: "Cómo llegar",
			lightbox: {
				close: "Cerrar imagen",
				prev: "Imagen anterior",
				next: "Imagen siguiente"
			},
			items: {
				oasis: {
					title: "Oasis de Sangalle",
					body: "Piscina y palmeras al fondo del cañón, a unas 6 horas de trekking ida y vuelta.",
					alt: "Piscina y palmeras del Oasis de Sangalle con las paredes del Cañón del Colca al fondo"
				},
				sendero: {
					title: "Sendero y miradores del Colca",
					body: "Pasarelas de piedra y zonas de sombra sobre el cañón.",
					alt: "Pasarelas curvas de piedra y zonas con techo de paja sobre el Cañón del Colca"
				},
				plaza: {
					title: "Plaza de Armas de Cabanaconde",
					body: "El punto de encuentro del pueblo y la referencia para llegar al hostal.",
					alt: "Letrero colorido de Cabanaconde con un monumento al cóndor en la Plaza de Armas"
				},
				viajeros: {
					title: "Dos viajeros frente al cañón",
					body: "Vistas profundas y cambiantes entre nubes y montañas.",
					alt: "Dos viajeros con chaquetas de colores contemplan el Cañón del Colca entre nubes"
				},
				aerea: {
					title: "Cabanaconde desde el aire",
					body: "El pueblo y su plaza, rodeados por los andenes y montañas del Colca.",
					alt: "Vista aérea de Cabanaconde con su plaza, iglesia y montañas alrededor"
				},
				nubes: {
					title: "El cañón entre nubes",
					body: "Un mirador en Cabanaconde con el valle cubierto de nubes.",
					alt: "Mirador con pasarelas amarillas sobre el Cañón del Colca cubierto de nubes"
				},
				museo: {
					title: "Museo Juanita",
					body: "Torre de piedra dedicada a la historia de la momia Juanita, a unos minutos del pueblo.",
					alt: "Torre de piedra de dos niveles del Museo Juanita bajo un cielo azul"
				},
				noche: {
					title: "La Plaza de Armas al anochecer",
					body: "Cabanaconde se ilumina al caer el sol; el hostal está en la plaza.",
					alt: "Vista aérea nocturna de la Plaza de Armas de Cabanaconde iluminada"
				},
				miradores: {
					title: "Miradores sobre el cañón",
					body: "Paredes de roca, niebla y senderos que bajan hacia el río.",
					alt: "Visitantes en un mirador con barandas de madera frente al Cañón del Colca cubierto de nubes"
				}
			}
		}
	},
	en: {
		homeGallery: {
			eyebrow: "Gallery",
			title: "Cabanaconde and the canyon in pictures",
			intro: "The village, the plaza, Sangalle and the viewpoints. Tap a photo to open the full gallery.",
			link: "See the full gallery"
		},
		colca: {
			heroCaption: "Colca Canyon from a viewpoint in Cabanaconde.",
			places: {
				eyebrow: "Must-see places",
				title: "Four stops to understand Cabanaconde",
				intro: "The village is the gateway to the canyon. These are the stops guests ask about most.",
				cta: "See more photos in the gallery",
				items: {
					oasis: {
						title: "Sangalle Oasis",
						body: "The classic: a demanding descent, a pool and palm trees at the bottom of the canyon. Allow 6–6.5 hours round trip."
					},
					sendero: {
						title: "Cruz del Cóndor and viewpoints",
						body: "Get an early start to see condors and sunrise over the canyon. We can help arrange transport."
					},
					plaza: {
						title: "Plaza de Armas",
						body: "The heart of Cabanaconde and the landmark for finding the hostel."
					},
					museo: {
						title: "Juanita Museum",
						body: "A stone tower with history and valley views. Check opening hours before going up."
					}
				}
			}
		},
		gettingHere: { arrival: {
			eyebrow: "Arriving by bus",
			title: "The plaza is your arrival point",
			body: "Buses from Arequipa drop you in Cabanaconde. From the Plaza de Armas, the hostel is just steps away: use the plaza and its sign as your landmark.",
			link: "See photos of the plaza"
		} },
		promo: {
			eyebrow: "Destination",
			title: "The canyon starts at the plaza",
			body: "Sangalle, Cruz del Cóndor and the viewpoints are all around you. Browse the photos and plan your route.",
			primary: "Explore the Colca",
			secondary: "See the gallery"
		},
		gallery: {
			eyebrow: "Gallery",
			heading: "Cabanaconde, the canyon and Sangalle in pictures",
			intro: "A visual tour of the village, the Plaza de Armas, Sangalle and the viewpoints around the hostel. Tap a photo to view it larger.",
			filterLabel: "Filter photos by place",
			filters: {
				all: "All",
				cabanaconde: "Cabanaconde",
				colca: "Colca Canyon",
				sangalle: "Sangalle"
			},
			count: (n) => `Showing ${n} ${n === 1 ? "photo" : "photos"}`,
			credit: "Canyon photographs: Daniel Reynaga and Ernesto Rosas / Pexels.",
			ctaTitle: "Like what you see?",
			ctaBody: "Send us your dates and number of guests. We will help you plan your stay.",
			gettingLink: "Getting here",
			lightbox: {
				close: "Close image",
				prev: "Previous image",
				next: "Next image"
			},
			items: {
				oasis: {
					title: "Sangalle Oasis",
					body: "Pool and palm trees at the bottom of the canyon, about 6 hours of trekking round trip.",
					alt: "Swimming pool and palm trees at Sangalle Oasis with the walls of Colca Canyon behind"
				},
				sendero: {
					title: "Trail and viewpoints of the Colca",
					body: "Stone walkways and shaded rest areas above the canyon.",
					alt: "Curving stone walkways and thatched shade structures above Colca Canyon"
				},
				plaza: {
					title: "Plaza de Armas, Cabanaconde",
					body: "The village meeting point and the landmark for finding the hostel.",
					alt: "Colourful Cabanaconde sign and condor monument on the Plaza de Armas"
				},
				viajeros: {
					title: "Two travellers facing the canyon",
					body: "Deep, ever-changing views between clouds and mountains.",
					alt: "Two travellers in colourful jackets looking out over Colca Canyon between clouds"
				},
				aerea: {
					title: "Cabanaconde from above",
					body: "The village and its plaza, surrounded by Colca's terraces and mountains.",
					alt: "Aerial view of Cabanaconde with its plaza, church and surrounding mountains"
				},
				nubes: {
					title: "The canyon among the clouds",
					body: "A viewpoint in Cabanaconde with the valley wrapped in cloud.",
					alt: "Yellow walkways at a viewpoint over Colca Canyon covered in clouds"
				},
				museo: {
					title: "Juanita Museum",
					body: "A stone tower devoted to the story of the Juanita mummy, a few minutes from town.",
					alt: "Two-tier stone tower of the Juanita Museum under a blue sky"
				},
				noche: {
					title: "The Plaza de Armas at dusk",
					body: "Cabanaconde lights up at sunset; the hostel is on the plaza.",
					alt: "Aerial night view of the illuminated Plaza de Armas in Cabanaconde"
				},
				miradores: {
					title: "Viewpoints over the canyon",
					body: "Rock walls, mist and trails leading down to the river.",
					alt: "Visitors at a wooden-railed viewpoint facing the cloud-covered Colca Canyon"
				}
			}
		}
	},
	pt: {
		homeGallery: {
			eyebrow: "Galeria",
			title: "Cabanaconde e o cânion em imagens",
			intro: "O povoado, a praça, Sangalle e os mirantes. Toque em uma foto para abrir a galeria completa.",
			link: "Ver a galeria completa"
		},
		colca: {
			heroCaption: "O Cânion do Colca visto de um mirante em Cabanaconde.",
			places: {
				eyebrow: "Lugares imperdíveis",
				title: "Quatro paradas para entender Cabanaconde",
				intro: "O povoado é a porta de entrada do cânion. Estas são as paradas que mais nos perguntam.",
				cta: "Ver mais fotos na galeria",
				items: {
					oasis: {
						title: "Oásis de Sangalle",
						body: "O clássico: descida exigente, piscina e palmeiras no fundo do cânion. Calcule 6–6,5 h de ida e volta."
					},
					sendero: {
						title: "Cruz del Cóndor e mirantes",
						body: "Levante cedo para ver condores e o nascer do sol sobre o cânion. Podemos ajudar com o transporte."
					},
					plaza: {
						title: "Plaza de Armas",
						body: "O coração de Cabanaconde e a referência para encontrar o hostel."
					},
					museo: {
						title: "Museu Juanita",
						body: "Uma torre de pedra com história e vista do vale. Confirme os horários antes de subir."
					}
				}
			}
		},
		gettingHere: { arrival: {
			eyebrow: "Chegando de ônibus",
			title: "A praça é o seu ponto de chegada",
			body: "Os ônibus de Arequipa deixam você em Cabanaconde. A partir da Plaza de Armas, o hostel fica a poucos passos: use a praça e sua placa como referência.",
			link: "Ver fotos da praça"
		} },
		promo: {
			eyebrow: "Destino",
			title: "O cânion começa na praça",
			body: "Sangalle, a Cruz del Cóndor e os mirantes estão ao seu redor. Veja as fotos e planeje sua rota.",
			primary: "Explorar o Colca",
			secondary: "Ver galeria"
		},
		gallery: {
			eyebrow: "Galeria",
			heading: "Cabanaconde, o cânion e Sangalle em imagens",
			intro: "Um passeio visual pelo povoado, a Plaza de Armas, Sangalle e os mirantes ao redor do hostel. Toque em uma foto para ampliá-la.",
			filterLabel: "Filtrar fotos por lugar",
			filters: {
				all: "Tudo",
				cabanaconde: "Cabanaconde",
				colca: "Cânion do Colca",
				sangalle: "Sangalle"
			},
			count: (n) => `Mostrando ${n} ${n === 1 ? "foto" : "fotos"}`,
			credit: "Fotografias do cânion: Daniel Reynaga e Ernesto Rosas / Pexels.",
			ctaTitle: "Gostou do que viu?",
			ctaBody: "Envie suas datas e o número de pessoas. Ajudamos você a organizar a estadia.",
			gettingLink: "Como chegar",
			lightbox: {
				close: "Fechar imagem",
				prev: "Imagem anterior",
				next: "Próxima imagem"
			},
			items: {
				oasis: {
					title: "Oásis de Sangalle",
					body: "Piscina e palmeiras no fundo do cânion, a cerca de 6 horas de trekking ida e volta.",
					alt: "Piscina e palmeiras do Oásis de Sangalle com as paredes do Cânion do Colca ao fundo"
				},
				sendero: {
					title: "Trilha e mirantes do Colca",
					body: "Passarelas de pedra e áreas de sombra sobre o cânion.",
					alt: "Passarelas curvas de pedra e coberturas de palha sobre o Cânion do Colca"
				},
				plaza: {
					title: "Plaza de Armas de Cabanaconde",
					body: "O ponto de encontro do povoado e a referência para chegar ao hostel.",
					alt: "Placa colorida de Cabanaconde com monumento ao condor na Plaza de Armas"
				},
				viajeros: {
					title: "Dois viajantes diante do cânion",
					body: "Vistas profundas e mutáveis entre nuvens e montanhas.",
					alt: "Dois viajantes com jaquetas coloridas observam o Cânion do Colca entre nuvens"
				},
				aerea: {
					title: "Cabanaconde vista do alto",
					body: "O povoado e sua praça, cercados pelos terraços e montanhas do Colca.",
					alt: "Vista aérea de Cabanaconde com sua praça, igreja e montanhas ao redor"
				},
				nubes: {
					title: "O cânion entre nuvens",
					body: "Um mirante em Cabanaconde com o vale coberto de nuvens.",
					alt: "Mirante com passarelas amarelas sobre o Cânion do Colca coberto de nuvens"
				},
				museo: {
					title: "Museu Juanita",
					body: "Torre de pedra dedicada à história da múmia Juanita, a poucos minutos do povoado.",
					alt: "Torre de pedra de dois níveis do Museu Juanita sob um céu azul"
				},
				noche: {
					title: "A Plaza de Armas ao anoitecer",
					body: "Cabanaconde se ilumina ao pôr do sol; o hostel fica na praça.",
					alt: "Vista aérea noturna da Plaza de Armas de Cabanaconde iluminada"
				},
				miradores: {
					title: "Mirantes sobre o cânion",
					body: "Paredes de rocha, névoa e trilhas que descem em direção ao rio.",
					alt: "Visitantes em um mirante com corrimãos de madeira diante do Cânion do Colca coberto de nuvens"
				}
			}
		}
	},
	de: {
		homeGallery: {
			eyebrow: "Galerie",
			title: "Cabanaconde und der Canyon in Bildern",
			intro: "Das Dorf, der Platz, Sangalle und die Aussichtspunkte. Tippen Sie auf ein Foto, um die ganze Galerie zu öffnen.",
			link: "Ganze Galerie ansehen"
		},
		colca: {
			heroCaption: "Der Colca-Canyon von einem Aussichtspunkt in Cabanaconde.",
			places: {
				eyebrow: "Sehenswürdigkeiten",
				title: "Vier Stationen, um Cabanaconde zu verstehen",
				intro: "Das Dorf ist das Tor zum Canyon. Diese Orte fragen unsere Gäste am häufigsten nach.",
				cta: "Mehr Fotos in der Galerie",
				items: {
					oasis: {
						title: "Oase Sangalle",
						body: "Der Klassiker: anspruchsvoller Abstieg, Pool und Palmen am Grund des Canyons. Rechnen Sie mit 6–6,5 Stunden hin und zurück."
					},
					sendero: {
						title: "Cruz del Cóndor und Aussichtspunkte",
						body: "Früh aufstehen, um Kondore und den Sonnenaufgang über dem Canyon zu erleben. Beim Transport helfen wir gern."
					},
					plaza: {
						title: "Plaza de Armas",
						body: "Das Herz von Cabanaconde und der Orientierungspunkt für das Hostal."
					},
					museo: {
						title: "Museo Juanita",
						body: "Ein Steinturm mit Geschichte und Blick ins Tal. Prüfen Sie die Öffnungszeiten, bevor Sie hinaufgehen."
					}
				}
			}
		},
		gettingHere: { arrival: {
			eyebrow: "Ankunft mit dem Bus",
			title: "Der Platz ist Ihr Ankunftspunkt",
			body: "Busse aus Arequipa bringen Sie nach Cabanaconde. Von der Plaza de Armas aus ist das Hostal nur wenige Schritte entfernt: Nutzen Sie den Platz und sein Schild als Orientierung.",
			link: "Fotos des Platzes ansehen"
		} },
		promo: {
			eyebrow: "Reiseziel",
			title: "Der Canyon beginnt am Platz",
			body: "Sangalle, Cruz del Cóndor und die Aussichtspunkte liegen direkt vor Ihnen. Sehen Sie sich die Fotos an und planen Sie Ihre Route.",
			primary: "Den Colca entdecken",
			secondary: "Zur Galerie"
		},
		gallery: {
			eyebrow: "Galerie",
			heading: "Cabanaconde, der Canyon und Sangalle in Bildern",
			intro: "Ein visueller Rundgang durch das Dorf, die Plaza de Armas, Sangalle und die Aussichtspunkte rund um das Hostal. Tippen Sie auf ein Foto, um es zu vergrößern.",
			filterLabel: "Fotos nach Ort filtern",
			filters: {
				all: "Alle",
				cabanaconde: "Cabanaconde",
				colca: "Colca-Canyon",
				sangalle: "Sangalle"
			},
			count: (n) => `Zeige ${n} ${n === 1 ? "Foto" : "Fotos"}`,
			credit: "Canyon-Fotos: Daniel Reynaga und Ernesto Rosas / Pexels.",
			ctaTitle: "Gefällt Ihnen, was Sie sehen?",
			ctaBody: "Schreiben Sie uns Ihre Daten und die Personenzahl. Wir helfen Ihnen, Ihren Aufenthalt zu planen.",
			gettingLink: "Anreise",
			lightbox: {
				close: "Bild schließen",
				prev: "Vorheriges Bild",
				next: "Nächstes Bild"
			},
			items: {
				oasis: {
					title: "Oase Sangalle",
					body: "Pool und Palmen am Grund des Canyons, etwa 6 Stunden Trekking hin und zurück.",
					alt: "Pool und Palmen der Oase Sangalle mit den Felswänden des Colca-Canyons im Hintergrund"
				},
				sendero: {
					title: "Weg und Aussichtspunkte des Colca",
					body: "Steinwege und schattige Rastplätze über dem Canyon.",
					alt: "Geschwungene Steinwege und Schattenplätze mit Strohdächern über dem Colca-Canyon"
				},
				plaza: {
					title: "Plaza de Armas von Cabanaconde",
					body: "Der Treffpunkt des Dorfes und die Orientierungshilfe zum Hostal.",
					alt: "Buntes Cabanaconde-Schild mit Kondordenkmal auf der Plaza de Armas"
				},
				viajeros: {
					title: "Zwei Reisende vor dem Canyon",
					body: "Tiefe, wechselnde Ausblicke zwischen Wolken und Bergen.",
					alt: "Zwei Reisende in bunten Jacken blicken zwischen Wolken über den Colca-Canyon"
				},
				aerea: {
					title: "Cabanaconde von oben",
					body: "Das Dorf und sein Platz, umgeben von Terrassen und Bergen des Colca.",
					alt: "Luftaufnahme von Cabanaconde mit Platz, Kirche und umliegenden Bergen"
				},
				nubes: {
					title: "Der Canyon in den Wolken",
					body: "Ein Aussichtspunkt in Cabanaconde mit wolkenverhangenem Tal.",
					alt: "Gelbe Wege an einem Aussichtspunkt über dem wolkenverhangenen Colca-Canyon"
				},
				museo: {
					title: "Museo Juanita",
					body: "Ein Steinturm über die Geschichte der Mumie Juanita, wenige Minuten vom Ort entfernt.",
					alt: "Zweistöckiger Steinturm des Museo Juanita unter blauem Himmel"
				},
				noche: {
					title: "Die Plaza de Armas in der Abenddämmerung",
					body: "Cabanaconde leuchtet bei Sonnenuntergang; das Hostal liegt am Platz.",
					alt: "Nächtliche Luftaufnahme der beleuchteten Plaza de Armas von Cabanaconde"
				},
				miradores: {
					title: "Aussichtspunkte über dem Canyon",
					body: "Felswände, Nebel und Wege hinunter zum Fluss.",
					alt: "Besucher an einem Aussichtspunkt mit Holzgeländer vor dem wolkenverhangenen Colca-Canyon"
				}
			}
		}
	},
	fr: {
		homeGallery: {
			eyebrow: "Galerie",
			title: "Cabanaconde et le canyon en images",
			intro: "Le village, la place, Sangalle et les belvédères. Touchez une photo pour ouvrir la galerie complète.",
			link: "Voir toute la galerie"
		},
		colca: {
			heroCaption: "Le canyon de Colca vu depuis un belvédère de Cabanaconde.",
			places: {
				eyebrow: "Incontournables",
				title: "Quatre étapes pour comprendre Cabanaconde",
				intro: "Le village est la porte d'entrée du canyon. Voici les étapes que nos hôtes demandent le plus.",
				cta: "Voir plus de photos dans la galerie",
				items: {
					oasis: {
						title: "Oasis de Sangalle",
						body: "Le classique : descente exigeante, piscine et palmiers au fond du canyon. Comptez 6 à 6,5 heures aller-retour."
					},
					sendero: {
						title: "Cruz del Cóndor et belvédères",
						body: "Levez-vous tôt pour voir les condors et le lever du soleil sur le canyon. Nous pouvons vous aider avec le transport."
					},
					plaza: {
						title: "Plaza de Armas",
						body: "Le cœur de Cabanaconde et le repère pour trouver l'auberge."
					},
					museo: {
						title: "Musée Juanita",
						body: "Une tour de pierre chargée d'histoire avec vue sur la vallée. Vérifiez les horaires avant de monter."
					}
				}
			}
		},
		gettingHere: { arrival: {
			eyebrow: "Arrivée en bus",
			title: "La place est votre point d'arrivée",
			body: "Les bus d'Arequipa vous déposent à Cabanaconde. Depuis la Plaza de Armas, l'auberge est à quelques pas : servez-vous de la place et de son panneau comme repère.",
			link: "Voir les photos de la place"
		} },
		promo: {
			eyebrow: "Destination",
			title: "Le canyon commence sur la place",
			body: "Sangalle, Cruz del Cóndor et les belvédères sont tout autour de vous. Parcourez les photos et préparez votre itinéraire.",
			primary: "Explorer le Colca",
			secondary: "Voir la galerie"
		},
		gallery: {
			eyebrow: "Galerie",
			heading: "Cabanaconde, le canyon et Sangalle en images",
			intro: "Une visite visuelle du village, de la Plaza de Armas, de Sangalle et des belvédères autour de l'auberge. Touchez une photo pour l'agrandir.",
			filterLabel: "Filtrer les photos par lieu",
			filters: {
				all: "Tous",
				cabanaconde: "Cabanaconde",
				colca: "Canyon de Colca",
				sangalle: "Sangalle"
			},
			count: (n) => `Affichage de ${n} ${n === 1 ? "photo" : "photos"}`,
			credit: "Photographies du canyon : Daniel Reynaga et Ernesto Rosas / Pexels.",
			ctaTitle: "Cela vous plaît ?",
			ctaBody: "Envoyez-nous vos dates et le nombre de personnes. Nous vous aidons à organiser votre séjour.",
			gettingLink: "Comment venir",
			lightbox: {
				close: "Fermer l'image",
				prev: "Image précédente",
				next: "Image suivante"
			},
			items: {
				oasis: {
					title: "Oasis de Sangalle",
					body: "Piscine et palmiers au fond du canyon, environ 6 heures de randonnée aller-retour.",
					alt: "Piscine et palmiers de l'oasis de Sangalle avec les parois du canyon de Colca en arrière-plan"
				},
				sendero: {
					title: "Sentier et belvédères du Colca",
					body: "Passerelles en pierre et zones d'ombre au-dessus du canyon.",
					alt: "Passerelles de pierre courbes et abris en chaume au-dessus du canyon de Colca"
				},
				plaza: {
					title: "Plaza de Armas de Cabanaconde",
					body: "Le point de rencontre du village et le repère pour trouver l'auberge.",
					alt: "Panneau coloré de Cabanaconde avec un monument au condor sur la Plaza de Armas"
				},
				viajeros: {
					title: "Deux voyageurs face au canyon",
					body: "Des vues profondes et changeantes entre nuages et montagnes.",
					alt: "Deux voyageurs en veste colorée contemplent le canyon de Colca entre les nuages"
				},
				aerea: {
					title: "Cabanaconde vue du ciel",
					body: "Le village et sa place, entourés des terrasses et des montagnes du Colca.",
					alt: "Vue aérienne de Cabanaconde avec sa place, son église et les montagnes alentour"
				},
				nubes: {
					title: "Le canyon dans les nuages",
					body: "Un belvédère à Cabanaconde avec la vallée couverte de nuages.",
					alt: "Passerelles jaunes d'un belvédère au-dessus du canyon de Colca couvert de nuages"
				},
				museo: {
					title: "Musée Juanita",
					body: "Une tour de pierre consacrée à l'histoire de la momie Juanita, à quelques minutes du village.",
					alt: "Tour de pierre à deux niveaux du musée Juanita sous un ciel bleu"
				},
				noche: {
					title: "La Plaza de Armas au crépuscule",
					body: "Cabanaconde s'illumine au coucher du soleil ; l'auberge est sur la place.",
					alt: "Vue aérienne nocturne de la Plaza de Armas de Cabanaconde illuminée"
				},
				miradores: {
					title: "Belvédères sur le canyon",
					body: "Parois rocheuses, brume et sentiers qui descendent vers la rivière.",
					alt: "Visiteurs à un belvédère avec garde-corps en bois face au canyon de Colca couvert de nuages"
				}
			}
		}
	}
};
var GALLERY_IMAGES = [
	{
		id: "oasis",
		file: "oasis-sangalle.jpg",
		thumb: "oasis-sangalle-800.jpg",
		width: 1600,
		height: 1200,
		thumbWidth: 800,
		thumbHeight: 600,
		category: "sangalle"
	},
	{
		id: "sendero",
		file: "colca-sendero.jpg",
		thumb: "colca-sendero-800.jpg",
		width: 1600,
		height: 1200,
		thumbWidth: 800,
		thumbHeight: 600,
		category: "colca"
	},
	{
		id: "plaza",
		file: "plaza-cabanaconde.jpg",
		thumb: null,
		width: 515,
		height: 388,
		thumbWidth: null,
		thumbHeight: null,
		category: "cabanaconde"
	},
	{
		id: "viajeros",
		file: "colca-viajeros.jpg",
		thumb: "colca-viajeros-800.jpg",
		width: 1600,
		height: 1067,
		thumbWidth: 800,
		thumbHeight: 533,
		category: "colca"
	},
	{
		id: "aerea",
		file: "cabanaconde-aerea.jpg",
		thumb: null,
		width: 638,
		height: 480,
		thumbWidth: null,
		thumbHeight: null,
		category: "cabanaconde"
	},
	{
		id: "nubes",
		file: "colca-nubes.jpg",
		thumb: "colca-nubes-800.jpg",
		width: 1600,
		height: 1067,
		thumbWidth: 800,
		thumbHeight: 533,
		category: "colca"
	},
	{
		id: "museo",
		file: "museo-juanita.jpg",
		thumb: null,
		width: 494,
		height: 619,
		thumbWidth: null,
		thumbHeight: null,
		category: "cabanaconde"
	},
	{
		id: "noche",
		file: "cabanaconde-noche.jpg",
		thumb: null,
		width: 515,
		height: 388,
		thumbWidth: null,
		thumbHeight: null,
		category: "cabanaconde"
	},
	{
		id: "miradores",
		file: "colca-miradores.jpg",
		thumb: "colca-miradores-800.jpg",
		width: 1600,
		height: 1067,
		thumbWidth: 800,
		thumbHeight: 533,
		category: "colca"
	}
];
/** Filtros de la galería, en el orden en que se muestran. */
var GALLERY_FILTERS = [
	"all",
	"cabanaconde",
	"colca",
	"sangalle"
];
/** Selección de fotos que se muestra en la portada. */
var HOME_GALLERY_IDS = [
	"oasis",
	"plaza",
	"sendero",
	"museo",
	"aerea",
	"noche"
];
function galleryImage(id) {
	const image = GALLERY_IMAGES.find((item) => item.id === id);
	if (!image) throw new Error(`Imagen de galería desconocida: ${id}`);
	return image;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
/**
* Selector de idioma: botón con menú desplegable accesible (Radix).
*
* - Solo lista los idiomas publicados (`PUBLIC_LOCALES`), así el portugués no
*   aparece hasta que el traductor termine.
* - Cada opción navega a la MISMA página en el otro idioma (`localeLinks`).
* - Teclado completo: Enter/Espacio abre, flechas navegan, Esc cierra y
*   devuelve el foco al botón.
*/
function LanguageMenu({ locale, page, align = "end", className }) {
	const t = getDict(locale);
	const options = localeLinks(page, locale);
	if (options.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-label": `${t.nav.language}: ${t.label}`,
			className: cn("language-menu__button group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border/80", "bg-card/50 px-3 text-sm font-semibold text-foreground/90", "transition-[background-color,border-color,box-shadow,transform] duration-200", "hover:-translate-y-px hover:border-primary/40 hover:bg-card hover:text-foreground", "data-[state=open]:border-primary/50 data-[state=open]:bg-card", className),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
					"aria-hidden": "true",
					className: "size-4 text-primary transition-transform duration-300 group-data-[state=open]:rotate-[18deg]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: locale,
					className: "language-menu__label hidden sm:inline",
					children: t.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "language-menu__label sm:hidden",
					children: t.shortLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					"aria-hidden": "true",
					className: "language-menu__chevron size-3.5 opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180"
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align,
		sideOffset: 10,
		className: cn("min-w-[14rem] rounded-2xl border-border bg-popover/95 p-1.5", "shadow-[0_18px_40px_-12px_oklch(0.19_0.012_70/0.28)] backdrop-blur-md"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, {
			className: "px-3 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground",
			children: t.nav.language
		}), options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			asChild: true,
			className: cn("cursor-pointer gap-3 rounded-xl px-2.5 py-2 outline-none", "focus:bg-secondary focus:text-foreground", option.isCurrent && "bg-secondary/60"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: option.href,
				hrefLang: option.locale,
				lang: option.locale,
				"aria-current": option.isCurrent ? "true" : void 0,
				"aria-label": option.name,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: cn("grid size-7 shrink-0 place-items-center rounded-md text-[0.62rem] font-bold uppercase tracking-wider", option.isCurrent ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
						children: option.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold leading-tight",
						children: option.name
					}),
					option.isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						"aria-hidden": "true",
						className: "ml-auto size-4 text-primary"
					})
				]
			})
		}, option.locale))]
	})] });
}
function roomList(locale) {
	const t = getDict(locale);
	return ROOMS.map((r) => ({
		...r,
		name: t.roomNames[r.id]
	}));
}
function WhatsAppIcon({ className = "size-5" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		className,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" })
	});
}
function ArrowIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 20 20",
		"aria-hidden": "true",
		className: "size-4",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4 10h12M11 5l5 5-5 5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function WaButton({ message, children, variant = "btn", large }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: waLink(message),
		target: "_blank",
		rel: "noopener noreferrer",
		className: `${variant === "btn" ? "btn" : variant}${large ? " btn-lg" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}), children]
	});
}
function PhoneLink({ className = "font-semibold underline underline-offset-4" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: `tel:${BUSINESS.phoneE164}`,
		className,
		children: BUSINESS.phoneDisplay
	});
}
function DataNotice({ locale, kind }) {
	const t = getDict(locale);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "notice",
		children: t.notices[kind](formatDate(LAST_UPDATED, locale))
	});
}
function PageIntro({ eyebrow, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "container-lg pt-14 pb-10 md:pt-20 md:pb-14 reveal",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 max-w-4xl text-5xl md:text-7xl font-bold",
				children: title
			}),
			children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 max-w-2xl text-lg text-muted-foreground",
				children
			})
		]
	});
}
/** Páginas del menú principal; la etiqueta visible sale de t.nav. */
var NAV = [
	"rooms",
	"services",
	"colca",
	"gettingHere",
	"gallery"
];
var NAV_WITH_BOOK = [...NAV, "book"];
function SiteLayout({ lang, page, children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const t = getDict(lang);
	const wa = waLink(t.wa.general);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		lang,
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "skip-link",
				children: t.layout.skip
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 bg-background/90 backdrop-blur border-b",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-wide flex items-center justify-between gap-4",
					style: { height: "var(--nav-height)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.home[lang],
							className: "site-brand flex min-w-0 flex-col leading-none min-h-[44px] justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "site-brand-name font-display font-bold text-lg md:text-xl tracking-tight",
								children: BUSINESS.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[0.7rem] uppercase tracking-[0.18em] text-primary font-semibold mt-1",
								children: BUSINESS.descriptor
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": t.nav.main,
							className: "hidden xl:flex items-center gap-5",
							children: [
								NAV.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: PATHS[key][lang],
									className: "text-sm font-medium hover:text-primary data-[status=active]:text-primary",
									activeProps: { "aria-current": "page" },
									children: t.nav[key]
								}, key)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenu, {
									locale: lang,
									page
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: wa,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "btn",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
										" ",
										t.common.bookWhatsapp
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex xl:hidden items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenu, {
								locale: lang,
								page
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
								open,
								onOpenChange: setOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
									"aria-label": t.layout.openMenu,
									"aria-expanded": open,
									className: "inline-flex size-11 items-center justify-center rounded-full border",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										className: "size-5",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M4 7h16M4 12h16M4 17h16",
											strokeLinecap: "round"
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
									side: "right",
									className: "bg-background w-[85vw] max-w-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
											className: "font-display text-xl",
											children: BUSINESS.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
											className: "mt-8 flex flex-col",
											children: NAV_WITH_BOOK.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: PATHS[key][lang],
												onClick: () => setOpen(false),
												className: "font-display text-2xl font-semibold py-3 border-b min-h-[44px]",
												children: t.nav[key]
											}, key))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: wa,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "btn mt-8 w-full",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
												" ",
												t.common.bookWhatsapp
											]
										})
									]
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				className: "flex-1 pb-20 lg:pb-0",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { lang }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 lg:hidden p-3 bg-background/95 backdrop-blur border-t",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: wa,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "btn w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
						" ",
						t.common.bookWhatsapp
					]
				})
			})
		]
	});
}
function Footer({ lang }) {
	const t = getDict(lang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "section-dark pb-[4.75rem] lg:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-wide py-14 grid gap-10 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl font-bold",
							children: BUSINESS.fullName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 opacity-80",
							children: BUSINESS.locality
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 opacity-80",
							children: t.layout.onPlaza
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: t.layout.contact
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [
							t.layout.whatsappPhone,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, { className: "font-semibold underline underline-offset-4 inline-block py-2" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm opacity-80",
						children: t.layout.checkInOut(BUSINESS.checkIn, BUSINESS.checkOut)
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": t.nav.footer,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: t.layout.explore
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1",
						children: NAV_WITH_BOOK.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: PATHS[key][lang],
							className: "inline-block py-1.5 hover:text-ochre",
							children: key === "book" ? t.nav.bookShort : t.nav[key]
						}) }, key))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-wide pb-10 text-xs opacity-60",
			children: t.layout.disclaimer
		})]
	});
}
var CARD_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw";
var PLACE_SIZES = "(min-width: 900px) 46vw, 92vw";
function PhotoImg({ image, alt, sizes, priority = false }) {
	const src = `/images/${image.thumb ?? image.file}`;
	const srcSet = image.thumb ? `/images/${image.thumb} ${image.thumbWidth}w, /images/${image.file} ${image.width}w` : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		srcSet,
		sizes,
		width: image.width,
		height: image.height,
		alt,
		loading: priority ? "eager" : "lazy",
		fetchPriority: priority ? "high" : void 0,
		decoding: "async"
	});
}
function HeroPhoto({ lang }) {
	const media = MEDIA_COPY[lang];
	const image = galleryImage("sendero");
	const copy = media.gallery.items.sendero;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "media-arch hero-photo aspect-[4/5] max-w-md mx-auto lg:ml-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
			image,
			alt: copy.alt,
			sizes: "(min-width: 1280px) 460px, (min-width: 1024px) 38vw, (min-width: 640px) 60vw, 90vw",
			priority: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: copy.title })]
	});
}
function HomeGalleryCard({ lang, id }) {
	const media = MEDIA_COPY[lang];
	const image = galleryImage(id);
	const copy = media.gallery.items[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: PATHS.gallery[lang],
		className: "photo-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "photo-card__media",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
				image,
				alt: copy.alt,
				sizes: CARD_SIZES
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "photo-card__zoom",
				"aria-hidden": "true",
				children: "↗"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "photo-card__body",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "photo-card__title",
				children: copy.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "photo-card__meta",
				children: media.gallery.filters[image.category]
			})]
		})]
	});
}
function HomeGallery({ lang }) {
	const copy = MEDIA_COPY[lang].homeGallery;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section container-wide home-gallery",
		"aria-labelledby": "home-gallery-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: copy.eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "home-gallery-title",
					className: "mt-4 text-4xl md:text-5xl font-bold",
					children: copy.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "home-gallery__intro",
					children: copy.intro
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: PATHS.gallery[lang],
				className: "link-arrow",
				children: [
					copy.link,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "photo-grid",
			children: HOME_GALLERY_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeGalleryCard, {
				lang,
				id
			}, id))
		})]
	});
}
function ColcaHero({ lang }) {
	const media = MEDIA_COPY[lang];
	const image = galleryImage("viajeros");
	const copy = media.gallery.items.viajeros;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container-lg pb-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "page-photo",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
				image,
				alt: copy.alt,
				sizes: "(min-width: 1280px) 1216px, calc(100vw - 2.5rem)",
				priority: true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: media.colca.heroCaption })]
		})
	});
}
var PLACE_IDS = [
	"oasis",
	"sendero",
	"plaza",
	"museo"
];
function ColcaPlaces({ lang }) {
	const media = MEDIA_COPY[lang];
	const copy = media.colca.places;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-lg pb-16",
		"aria-labelledby": "colca-places-title",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "colca-places-title",
						className: "mt-4 text-4xl md:text-5xl font-bold",
						children: copy.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground",
						children: copy.intro
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "photo-grid place-grid",
				children: PLACE_IDS.map((id) => {
					const image = galleryImage(id);
					const place = copy.items[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "photo-card place-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "photo-card__media",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
								image,
								alt: media.gallery.items[id].alt,
								sizes: PLACE_SIZES
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "photo-card__body",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "photo-card__title",
								children: place.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "photo-card__meta",
								children: place.body
							})]
						})]
					}, id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: PATHS.gallery[lang],
					className: "link-arrow",
					children: [
						copy.cta,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
					]
				})
			})
		]
	});
}
var ARRIVAL_IDS = [
	"plaza",
	"noche",
	"aerea"
];
function ArrivalFeature({ lang }) {
	const media = MEDIA_COPY[lang];
	const copy = media.gettingHere.arrival;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-alt arrival-section",
		"aria-labelledby": "arrival-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-lg arrival-feature",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "arrival-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: copy.eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "arrival-title",
						className: "text-3xl md:text-4xl font-bold",
						children: copy.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: copy.body }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: PATHS.gallery[lang],
							className: "link-arrow",
							children: [
								copy.link,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
							]
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "arrival-gallery",
				children: ARRIVAL_IDS.map((id, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: `arrival-photo${index === 0 ? " arrival-photo--main" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
						image: galleryImage(id),
						alt: media.gallery.items[id].alt,
						sizes: index === 0 ? "(min-width: 900px) 55vw, 92vw" : "(min-width: 900px) 27vw, 45vw"
					})
				}, id))
			})]
		})
	});
}
function PhotoPromo({ lang }) {
	const media = MEDIA_COPY[lang];
	const copy = media.promo;
	const image = galleryImage("plaza");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "photo-promo-section",
		"aria-labelledby": "promo-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-wide",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "photo-promo",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "photo-promo__media",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
						image,
						alt: media.gallery.items.plaza.alt,
						sizes: "(min-width: 768px) 50vw, 100vw"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "photo-promo__body",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: copy.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "promo-title",
							className: "text-3xl md:text-4xl font-bold",
							children: copy.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: copy.body }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "photo-promo__actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: PATHS.colca[lang],
								className: "btn btn-inverse",
								children: copy.primary
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: PATHS.gallery[lang],
								className: "btn btn-ghost-inverse",
								children: copy.secondary
							})]
						})
					]
				})]
			})
		})
	});
}
function GalleryPage({ lang }) {
	const t = getDict(lang);
	const g = MEDIA_COPY[lang].gallery;
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const dialogRef = (0, import_react.useRef)(null);
	const returnFocusRef = (0, import_react.useRef)(null);
	const visible = GALLERY_IMAGES.filter((image) => filter === "all" || image.category === filter);
	const activeIndex = activeId ? visible.findIndex((image) => image.id === activeId) : -1;
	const activeImage = activeIndex >= 0 ? visible[activeIndex] : void 0;
	const activeCopy = activeImage ? g.items[activeImage.id] : void 0;
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (activeId) {
			if (!dialog.open) if (typeof dialog.showModal === "function") dialog.showModal();
			else dialog.setAttribute("open", "");
		} else if (dialog.open) if (typeof dialog.close === "function") dialog.close();
		else {
			dialog.removeAttribute("open");
			dialog.dispatchEvent(new Event("close"));
		}
	}, [activeId]);
	(0, import_react.useEffect)(() => {
		if (!activeId) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, [activeId]);
	function openLightbox(id, trigger) {
		returnFocusRef.current = trigger;
		setActiveId(id);
	}
	function closeLightbox() {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (typeof dialog.close === "function") dialog.close();
		else {
			dialog.removeAttribute("open");
			dialog.dispatchEvent(new Event("close"));
		}
	}
	function handleDialogClose() {
		setActiveId(null);
		window.requestAnimationFrame(() => returnFocusRef.current?.focus());
	}
	function stepLightbox(direction) {
		if (visible.length < 2 || activeIndex < 0) return;
		const next = (activeIndex + direction + visible.length) % visible.length;
		const nextImage = visible[next];
		if (nextImage) setActiveId(nextImage.id);
	}
	function countFor(value) {
		return value === "all" ? GALLERY_IMAGES.length : GALLERY_IMAGES.filter((image) => image.category === value).length;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, {
		lang,
		page: "gallery",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
				eyebrow: g.eyebrow,
				title: g.heading,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: g.intro })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-lg pb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "gallery-toolbar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "gallery-filters",
							role: "group",
							"aria-label": g.filterLabel,
							children: GALLERY_FILTERS.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "filter-chip",
								"aria-pressed": filter === value,
								onClick: () => setFilter(value),
								children: [g.filters[value], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "filter-chip__count",
									children: countFor(value)
								})]
							}, value))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "gallery-count",
							"aria-live": "polite",
							children: g.count(visible.length)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "photo-grid gallery-grid",
						children: visible.map((image) => {
							const copy = g.items[image.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "photo-card gallery-card",
								"aria-haspopup": "dialog",
								onClick: (event) => openLightbox(image.id, event.currentTarget),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "photo-card__media",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoImg, {
										image,
										alt: copy.alt,
										sizes: CARD_SIZES
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "photo-card__zoom",
										"aria-hidden": "true",
										children: "+"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "photo-card__body",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "photo-card__title",
										children: copy.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "photo-card__meta",
										children: copy.body
									})]
								})]
							}, image.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "gallery-credit",
						children: g.credit
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section section-alt",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-lg gallery-cta text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-4xl md:text-6xl font-bold",
							children: g.ctaTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: g.ctaBody }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "gallery-cta__actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaButton, {
								message: t.wa.general,
								large: true,
								children: t.common.bookWhatsapp
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: PATHS.gettingHere[lang],
								className: "link-arrow",
								children: [
									g.gettingLink,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
				ref: dialogRef,
				className: "lightbox",
				"aria-labelledby": "gallery-lightbox-title",
				"aria-describedby": "gallery-lightbox-caption",
				onClose: handleDialogClose,
				onClick: (event) => {
					if (event.target === event.currentTarget) closeLightbox();
				},
				onKeyDown: (event) => {
					if (event.key === "ArrowLeft") {
						event.preventDefault();
						stepLightbox(-1);
					} else if (event.key === "ArrowRight") {
						event.preventDefault();
						stepLightbox(1);
					}
				},
				children: activeImage && activeCopy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lightbox__shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lightbox__bar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "lightbox__count",
								"aria-live": "polite",
								children: [
									activeIndex + 1,
									" / ",
									visible.length
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "lightbox__close",
								"aria-label": g.lightbox.close,
								onClick: closeLightbox,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
									"aria-hidden": "true",
									size: 20
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lightbox__stage",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "lightbox__nav lightbox__nav--prev",
									"aria-label": g.lightbox.prev,
									hidden: visible.length < 2,
									onClick: () => stepLightbox(-1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
										"aria-hidden": "true",
										size: 20
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									className: "lightbox__image",
									src: `/images/${activeImage.file}`,
									alt: activeCopy.alt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "lightbox__nav lightbox__nav--next",
									"aria-label": g.lightbox.next,
									hidden: visible.length < 2,
									onClick: () => stepLightbox(1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
										"aria-hidden": "true",
										size: 20
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lightbox__meta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "lightbox__title",
								id: "gallery-lightbox-title",
								children: activeCopy.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lightbox__caption",
								id: "gallery-lightbox-caption",
								children: activeCopy.body
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { DataNotice as a, HomeGallery as c, PhoneLink as d, PhotoPromo as f, roomList as h, ColcaPlaces as i, MEDIA_COPY as l, WaButton as m, ArrowIcon as n, GalleryPage as o, SiteLayout as p, ColcaHero as r, HeroPhoto as s, ArrivalFeature as t, PageIntro as u };
