// Textos de las secciones nuevas con fotos (galería, portada, Colca, llegada).
// Se mantienen fuera de los diccionarios de página para no duplicar la forma
// de `Dict`; el tipo `MediaCopy` obliga a traducir todos los campos.

import type { GalleryFilter, GalleryId } from "./gallery";
import type { Locale } from "./locale";

export type MediaCopy = {
  homeGallery: {
    eyebrow: string;
    title: string;
    intro: string;
    link: string;
  };
  colca: {
    heroCaption: string;
    places: {
      eyebrow: string;
      title: string;
      intro: string;
      cta: string;
      items: Record<"oasis" | "sendero" | "plaza" | "museo", { title: string; body: string }>;
    };
  };
  gettingHere: {
    arrival: {
      eyebrow: string;
      title: string;
      body: string;
      link: string;
    };
  };
  promo: {
    eyebrow: string;
    title: string;
    body: string;
    primary: string;
    secondary: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    intro: string;
    filterLabel: string;
    filters: Record<GalleryFilter, string>;
    count: (n: number) => string;
    credit: string;
    ctaTitle: string;
    ctaBody: string;
    gettingLink: string;
    lightbox: {
      close: string;
      prev: string;
      next: string;
    };
    items: Record<GalleryId, { title: string; body: string; alt: string }>;
  };
};

const es: MediaCopy = {
  homeGallery: {
    eyebrow: "Galería",
    title: "Así se ven Cabanaconde y el cañón",
    intro:
      "El pueblo, la plaza, Sangalle y los miradores. Toca una foto para abrir la galería completa.",
    link: "Ver la galería completa",
  },
  colca: {
    heroCaption: "El Cañón del Colca desde un mirador de Cabanaconde.",
    places: {
      eyebrow: "Lugares imprescindibles",
      title: "Cuatro paradas para entender Cabanaconde",
      intro:
        "El pueblo es la puerta de entrada al cañón. Estas son las paradas que más nos preguntan.",
      cta: "Ver más fotos en la galería",
      items: {
        oasis: {
          title: "Oasis de Sangalle",
          body: "El clásico: bajada exigente, piscina y palmeras al fondo del cañón. Calcula 6–6,5 h de ida y vuelta.",
        },
        sendero: {
          title: "Cruz del Cóndor y miradores",
          body: "Madruga para ver cóndores y disfrutar del amanecer sobre el cañón. Podemos ayudarte con el transporte.",
        },
        plaza: {
          title: "Plaza de Armas",
          body: "El corazón de Cabanaconde y el punto de referencia para encontrar el hostal.",
        },
        museo: {
          title: "Museo Juanita",
          body: "Una torre de piedra con historia y vistas del valle. Consulta horarios antes de subir.",
        },
      },
    },
  },
  gettingHere: {
    arrival: {
      eyebrow: "Llegar en bus",
      title: "La plaza es tu punto de llegada",
      body: "Los buses desde Arequipa te dejan en Cabanaconde. Desde la Plaza de Armas, el hostal queda a pocos pasos: usa la plaza y su letrero como referencia.",
      link: "Ver fotos de la plaza",
    },
  },
  promo: {
    eyebrow: "Destino",
    title: "El cañón empieza en la plaza",
    body: "Sangalle, la Cruz del Cóndor y los miradores están a tu alrededor. Mira las fotos y planifica tu ruta.",
    primary: "Explorar el Colca",
    secondary: "Ver galería",
  },
  gallery: {
    eyebrow: "Galería",
    heading: "Cabanaconde, el cañón y Sangalle en imágenes",
    intro:
      "Un recorrido visual por el pueblo, la Plaza de Armas, Sangalle y los miradores que rodean al hostal. Toca una foto para verla en grande.",
    filterLabel: "Filtrar fotos por lugar",
    filters: {
      all: "Todo",
      cabanaconde: "Cabanaconde",
      colca: "Cañón del Colca",
      sangalle: "Sangalle",
    },
    count: (n) => `Mostrando ${n} ${n === 1 ? "foto" : "fotos"}`,
    credit: "Fotografías del cañón: Daniel Reynaga y Ernesto Rosas / Pexels.",
    ctaTitle: "¿Te gusta lo que ves?",
    ctaBody:
      "Escríbenos con tus fechas y número de personas. Te ayudamos a organizar la estadía.",
    gettingLink: "Cómo llegar",
    lightbox: {
      close: "Cerrar imagen",
      prev: "Imagen anterior",
      next: "Imagen siguiente",
    },
    items: {
      oasis: {
        title: "Oasis de Sangalle",
        body: "Piscina y palmeras al fondo del cañón, a unas 6 horas de trekking ida y vuelta.",
        alt: "Piscina y palmeras del Oasis de Sangalle con las paredes del Cañón del Colca al fondo",
      },
      sendero: {
        title: "Sendero y miradores del Colca",
        body: "Pasarelas de piedra y zonas de sombra sobre el cañón.",
        alt: "Pasarelas curvas de piedra y zonas con techo de paja sobre el Cañón del Colca",
      },
      plaza: {
        title: "Plaza de Armas de Cabanaconde",
        body: "El punto de encuentro del pueblo y la referencia para llegar al hostal.",
        alt: "Letrero colorido de Cabanaconde con un monumento al cóndor en la Plaza de Armas",
      },
      viajeros: {
        title: "Dos viajeros frente al cañón",
        body: "Vistas profundas y cambiantes entre nubes y montañas.",
        alt: "Dos viajeros con chaquetas de colores contemplan el Cañón del Colca entre nubes",
      },
      aerea: {
        title: "Cabanaconde desde el aire",
        body: "El pueblo y su plaza, rodeados por los andenes y montañas del Colca.",
        alt: "Vista aérea de Cabanaconde con su plaza, iglesia y montañas alrededor",
      },
      nubes: {
        title: "El cañón entre nubes",
        body: "Un mirador en Cabanaconde con el valle cubierto de nubes.",
        alt: "Mirador con pasarelas amarillas sobre el Cañón del Colca cubierto de nubes",
      },
      museo: {
        title: "Museo Juanita",
        body: "Torre de piedra dedicada a la historia de la momia Juanita, a unos minutos del pueblo.",
        alt: "Torre de piedra de dos niveles del Museo Juanita bajo un cielo azul",
      },
      noche: {
        title: "La Plaza de Armas al anochecer",
        body: "Cabanaconde se ilumina al caer el sol; el hostal está en la plaza.",
        alt: "Vista aérea nocturna de la Plaza de Armas de Cabanaconde iluminada",
      },
      miradores: {
        title: "Miradores sobre el cañón",
        body: "Paredes de roca, niebla y senderos que bajan hacia el río.",
        alt: "Visitantes en un mirador con barandas de madera frente al Cañón del Colca cubierto de nubes",
      },
    },
  },
};

const en: MediaCopy = {
  homeGallery: {
    eyebrow: "Gallery",
    title: "Cabanaconde and the canyon in pictures",
    intro:
      "The village, the plaza, Sangalle and the viewpoints. Tap a photo to open the full gallery.",
    link: "See the full gallery",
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
          body: "The classic: a demanding descent, a pool and palm trees at the bottom of the canyon. Allow 6–6.5 hours round trip.",
        },
        sendero: {
          title: "Cruz del Cóndor and viewpoints",
          body: "Get an early start to see condors and sunrise over the canyon. We can help arrange transport.",
        },
        plaza: {
          title: "Plaza de Armas",
          body: "The heart of Cabanaconde and the landmark for finding the hostel.",
        },
        museo: {
          title: "Juanita Museum",
          body: "A stone tower with history and valley views. Check opening hours before going up.",
        },
      },
    },
  },
  gettingHere: {
    arrival: {
      eyebrow: "Arriving by bus",
      title: "The plaza is your arrival point",
      body: "Buses from Arequipa drop you in Cabanaconde. From the Plaza de Armas, the hostel is just steps away: use the plaza and its sign as your landmark.",
      link: "See photos of the plaza",
    },
  },
  promo: {
    eyebrow: "Destination",
    title: "The canyon starts at the plaza",
    body: "Sangalle, Cruz del Cóndor and the viewpoints are all around you. Browse the photos and plan your route.",
    primary: "Explore the Colca",
    secondary: "See the gallery",
  },
  gallery: {
    eyebrow: "Gallery",
    heading: "Cabanaconde, the canyon and Sangalle in pictures",
    intro:
      "A visual tour of the village, the Plaza de Armas, Sangalle and the viewpoints around the hostel. Tap a photo to view it larger.",
    filterLabel: "Filter photos by place",
    filters: {
      all: "All",
      cabanaconde: "Cabanaconde",
      colca: "Colca Canyon",
      sangalle: "Sangalle",
    },
    count: (n) => `Showing ${n} ${n === 1 ? "photo" : "photos"}`,
    credit: "Canyon photographs: Daniel Reynaga and Ernesto Rosas / Pexels.",
    ctaTitle: "Like what you see?",
    ctaBody: "Send us your dates and number of guests. We will help you plan your stay.",
    gettingLink: "Getting here",
    lightbox: {
      close: "Close image",
      prev: "Previous image",
      next: "Next image",
    },
    items: {
      oasis: {
        title: "Sangalle Oasis",
        body: "Pool and palm trees at the bottom of the canyon, about 6 hours of trekking round trip.",
        alt: "Swimming pool and palm trees at Sangalle Oasis with the walls of Colca Canyon behind",
      },
      sendero: {
        title: "Trail and viewpoints of the Colca",
        body: "Stone walkways and shaded rest areas above the canyon.",
        alt: "Curving stone walkways and thatched shade structures above Colca Canyon",
      },
      plaza: {
        title: "Plaza de Armas, Cabanaconde",
        body: "The village meeting point and the landmark for finding the hostel.",
        alt: "Colourful Cabanaconde sign and condor monument on the Plaza de Armas",
      },
      viajeros: {
        title: "Two travellers facing the canyon",
        body: "Deep, ever-changing views between clouds and mountains.",
        alt: "Two travellers in colourful jackets looking out over Colca Canyon between clouds",
      },
      aerea: {
        title: "Cabanaconde from above",
        body: "The village and its plaza, surrounded by Colca's terraces and mountains.",
        alt: "Aerial view of Cabanaconde with its plaza, church and surrounding mountains",
      },
      nubes: {
        title: "The canyon among the clouds",
        body: "A viewpoint in Cabanaconde with the valley wrapped in cloud.",
        alt: "Yellow walkways at a viewpoint over Colca Canyon covered in clouds",
      },
      museo: {
        title: "Juanita Museum",
        body: "A stone tower devoted to the story of the Juanita mummy, a few minutes from town.",
        alt: "Two-tier stone tower of the Juanita Museum under a blue sky",
      },
      noche: {
        title: "The Plaza de Armas at dusk",
        body: "Cabanaconde lights up at sunset; the hostel is on the plaza.",
        alt: "Aerial night view of the illuminated Plaza de Armas in Cabanaconde",
      },
      miradores: {
        title: "Viewpoints over the canyon",
        body: "Rock walls, mist and trails leading down to the river.",
        alt: "Visitors at a wooden-railed viewpoint facing the cloud-covered Colca Canyon",
      },
    },
  },
};

const pt: MediaCopy = {
  homeGallery: {
    eyebrow: "Galeria",
    title: "Cabanaconde e o cânion em imagens",
    intro:
      "O povoado, a praça, Sangalle e os mirantes. Toque em uma foto para abrir a galeria completa.",
    link: "Ver a galeria completa",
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
          body: "O clássico: descida exigente, piscina e palmeiras no fundo do cânion. Calcule 6–6,5 h de ida e volta.",
        },
        sendero: {
          title: "Cruz del Cóndor e mirantes",
          body: "Levante cedo para ver condores e o nascer do sol sobre o cânion. Podemos ajudar com o transporte.",
        },
        plaza: {
          title: "Plaza de Armas",
          body: "O coração de Cabanaconde e a referência para encontrar o hostel.",
        },
        museo: {
          title: "Museu Juanita",
          body: "Uma torre de pedra com história e vista do vale. Confirme os horários antes de subir.",
        },
      },
    },
  },
  gettingHere: {
    arrival: {
      eyebrow: "Chegando de ônibus",
      title: "A praça é o seu ponto de chegada",
      body: "Os ônibus de Arequipa deixam você em Cabanaconde. A partir da Plaza de Armas, o hostel fica a poucos passos: use a praça e sua placa como referência.",
      link: "Ver fotos da praça",
    },
  },
  promo: {
    eyebrow: "Destino",
    title: "O cânion começa na praça",
    body: "Sangalle, a Cruz del Cóndor e os mirantes estão ao seu redor. Veja as fotos e planeje sua rota.",
    primary: "Explorar o Colca",
    secondary: "Ver galeria",
  },
  gallery: {
    eyebrow: "Galeria",
    heading: "Cabanaconde, o cânion e Sangalle em imagens",
    intro:
      "Um passeio visual pelo povoado, a Plaza de Armas, Sangalle e os mirantes ao redor do hostel. Toque em uma foto para ampliá-la.",
    filterLabel: "Filtrar fotos por lugar",
    filters: {
      all: "Tudo",
      cabanaconde: "Cabanaconde",
      colca: "Cânion do Colca",
      sangalle: "Sangalle",
    },
    count: (n) => `Mostrando ${n} ${n === 1 ? "foto" : "fotos"}`,
    credit: "Fotografias do cânion: Daniel Reynaga e Ernesto Rosas / Pexels.",
    ctaTitle: "Gostou do que viu?",
    ctaBody: "Envie suas datas e o número de pessoas. Ajudamos você a organizar a estadia.",
    gettingLink: "Como chegar",
    lightbox: {
      close: "Fechar imagem",
      prev: "Imagem anterior",
      next: "Próxima imagem",
    },
    items: {
      oasis: {
        title: "Oásis de Sangalle",
        body: "Piscina e palmeiras no fundo do cânion, a cerca de 6 horas de trekking ida e volta.",
        alt: "Piscina e palmeiras do Oásis de Sangalle com as paredes do Cânion do Colca ao fundo",
      },
      sendero: {
        title: "Trilha e mirantes do Colca",
        body: "Passarelas de pedra e áreas de sombra sobre o cânion.",
        alt: "Passarelas curvas de pedra e coberturas de palha sobre o Cânion do Colca",
      },
      plaza: {
        title: "Plaza de Armas de Cabanaconde",
        body: "O ponto de encontro do povoado e a referência para chegar ao hostel.",
        alt: "Placa colorida de Cabanaconde com monumento ao condor na Plaza de Armas",
      },
      viajeros: {
        title: "Dois viajantes diante do cânion",
        body: "Vistas profundas e mutáveis entre nuvens e montanhas.",
        alt: "Dois viajantes com jaquetas coloridas observam o Cânion do Colca entre nuvens",
      },
      aerea: {
        title: "Cabanaconde vista do alto",
        body: "O povoado e sua praça, cercados pelos terraços e montanhas do Colca.",
        alt: "Vista aérea de Cabanaconde com sua praça, igreja e montanhas ao redor",
      },
      nubes: {
        title: "O cânion entre nuvens",
        body: "Um mirante em Cabanaconde com o vale coberto de nuvens.",
        alt: "Mirante com passarelas amarelas sobre o Cânion do Colca coberto de nuvens",
      },
      museo: {
        title: "Museu Juanita",
        body: "Torre de pedra dedicada à história da múmia Juanita, a poucos minutos do povoado.",
        alt: "Torre de pedra de dois níveis do Museu Juanita sob um céu azul",
      },
      noche: {
        title: "A Plaza de Armas ao anoitecer",
        body: "Cabanaconde se ilumina ao pôr do sol; o hostel fica na praça.",
        alt: "Vista aérea noturna da Plaza de Armas de Cabanaconde iluminada",
      },
      miradores: {
        title: "Mirantes sobre o cânion",
        body: "Paredes de rocha, névoa e trilhas que descem em direção ao rio.",
        alt: "Visitantes em um mirante com corrimãos de madeira diante do Cânion do Colca coberto de nuvens",
      },
    },
  },
};

const de: MediaCopy = {
  homeGallery: {
    eyebrow: "Galerie",
    title: "Cabanaconde und der Canyon in Bildern",
    intro:
      "Das Dorf, der Platz, Sangalle und die Aussichtspunkte. Tippen Sie auf ein Foto, um die ganze Galerie zu öffnen.",
    link: "Ganze Galerie ansehen",
  },
  colca: {
    heroCaption: "Der Colca-Canyon von einem Aussichtspunkt in Cabanaconde.",
    places: {
      eyebrow: "Sehenswürdigkeiten",
      title: "Vier Stationen, um Cabanaconde zu verstehen",
      intro:
        "Das Dorf ist das Tor zum Canyon. Diese Orte fragen unsere Gäste am häufigsten nach.",
      cta: "Mehr Fotos in der Galerie",
      items: {
        oasis: {
          title: "Oase Sangalle",
          body: "Der Klassiker: anspruchsvoller Abstieg, Pool und Palmen am Grund des Canyons. Rechnen Sie mit 6–6,5 Stunden hin und zurück.",
        },
        sendero: {
          title: "Cruz del Cóndor und Aussichtspunkte",
          body: "Früh aufstehen, um Kondore und den Sonnenaufgang über dem Canyon zu erleben. Beim Transport helfen wir gern.",
        },
        plaza: {
          title: "Plaza de Armas",
          body: "Das Herz von Cabanaconde und der Orientierungspunkt für das Hostal.",
        },
        museo: {
          title: "Museo Juanita",
          body: "Ein Steinturm mit Geschichte und Blick ins Tal. Prüfen Sie die Öffnungszeiten, bevor Sie hinaufgehen.",
        },
      },
    },
  },
  gettingHere: {
    arrival: {
      eyebrow: "Ankunft mit dem Bus",
      title: "Der Platz ist Ihr Ankunftspunkt",
      body: "Busse aus Arequipa bringen Sie nach Cabanaconde. Von der Plaza de Armas aus ist das Hostal nur wenige Schritte entfernt: Nutzen Sie den Platz und sein Schild als Orientierung.",
      link: "Fotos des Platzes ansehen",
    },
  },
  promo: {
    eyebrow: "Reiseziel",
    title: "Der Canyon beginnt am Platz",
    body: "Sangalle, Cruz del Cóndor und die Aussichtspunkte liegen direkt vor Ihnen. Sehen Sie sich die Fotos an und planen Sie Ihre Route.",
    primary: "Den Colca entdecken",
    secondary: "Zur Galerie",
  },
  gallery: {
    eyebrow: "Galerie",
    heading: "Cabanaconde, der Canyon und Sangalle in Bildern",
    intro:
      "Ein visueller Rundgang durch das Dorf, die Plaza de Armas, Sangalle und die Aussichtspunkte rund um das Hostal. Tippen Sie auf ein Foto, um es zu vergrößern.",
    filterLabel: "Fotos nach Ort filtern",
    filters: {
      all: "Alle",
      cabanaconde: "Cabanaconde",
      colca: "Colca-Canyon",
      sangalle: "Sangalle",
    },
    count: (n) => `Zeige ${n} ${n === 1 ? "Foto" : "Fotos"}`,
    credit: "Canyon-Fotos: Daniel Reynaga und Ernesto Rosas / Pexels.",
    ctaTitle: "Gefällt Ihnen, was Sie sehen?",
    ctaBody:
      "Schreiben Sie uns Ihre Daten und die Personenzahl. Wir helfen Ihnen, Ihren Aufenthalt zu planen.",
    gettingLink: "Anreise",
    lightbox: {
      close: "Bild schließen",
      prev: "Vorheriges Bild",
      next: "Nächstes Bild",
    },
    items: {
      oasis: {
        title: "Oase Sangalle",
        body: "Pool und Palmen am Grund des Canyons, etwa 6 Stunden Trekking hin und zurück.",
        alt: "Pool und Palmen der Oase Sangalle mit den Felswänden des Colca-Canyons im Hintergrund",
      },
      sendero: {
        title: "Weg und Aussichtspunkte des Colca",
        body: "Steinwege und schattige Rastplätze über dem Canyon.",
        alt: "Geschwungene Steinwege und Schattenplätze mit Strohdächern über dem Colca-Canyon",
      },
      plaza: {
        title: "Plaza de Armas von Cabanaconde",
        body: "Der Treffpunkt des Dorfes und die Orientierungshilfe zum Hostal.",
        alt: "Buntes Cabanaconde-Schild mit Kondordenkmal auf der Plaza de Armas",
      },
      viajeros: {
        title: "Zwei Reisende vor dem Canyon",
        body: "Tiefe, wechselnde Ausblicke zwischen Wolken und Bergen.",
        alt: "Zwei Reisende in bunten Jacken blicken zwischen Wolken über den Colca-Canyon",
      },
      aerea: {
        title: "Cabanaconde von oben",
        body: "Das Dorf und sein Platz, umgeben von Terrassen und Bergen des Colca.",
        alt: "Luftaufnahme von Cabanaconde mit Platz, Kirche und umliegenden Bergen",
      },
      nubes: {
        title: "Der Canyon in den Wolken",
        body: "Ein Aussichtspunkt in Cabanaconde mit wolkenverhangenem Tal.",
        alt: "Gelbe Wege an einem Aussichtspunkt über dem wolkenverhangenen Colca-Canyon",
      },
      museo: {
        title: "Museo Juanita",
        body: "Ein Steinturm über die Geschichte der Mumie Juanita, wenige Minuten vom Ort entfernt.",
        alt: "Zweistöckiger Steinturm des Museo Juanita unter blauem Himmel",
      },
      noche: {
        title: "Die Plaza de Armas in der Abenddämmerung",
        body: "Cabanaconde leuchtet bei Sonnenuntergang; das Hostal liegt am Platz.",
        alt: "Nächtliche Luftaufnahme der beleuchteten Plaza de Armas von Cabanaconde",
      },
      miradores: {
        title: "Aussichtspunkte über dem Canyon",
        body: "Felswände, Nebel und Wege hinunter zum Fluss.",
        alt: "Besucher an einem Aussichtspunkt mit Holzgeländer vor dem wolkenverhangenen Colca-Canyon",
      },
    },
  },
};

const fr: MediaCopy = {
  homeGallery: {
    eyebrow: "Galerie",
    title: "Cabanaconde et le canyon en images",
    intro:
      "Le village, la place, Sangalle et les belvédères. Touchez une photo pour ouvrir la galerie complète.",
    link: "Voir toute la galerie",
  },
  colca: {
    heroCaption: "Le canyon de Colca vu depuis un belvédère de Cabanaconde.",
    places: {
      eyebrow: "Incontournables",
      title: "Quatre étapes pour comprendre Cabanaconde",
      intro:
        "Le village est la porte d'entrée du canyon. Voici les étapes que nos hôtes demandent le plus.",
      cta: "Voir plus de photos dans la galerie",
      items: {
        oasis: {
          title: "Oasis de Sangalle",
          body: "Le classique : descente exigeante, piscine et palmiers au fond du canyon. Comptez 6 à 6,5 heures aller-retour.",
        },
        sendero: {
          title: "Cruz del Cóndor et belvédères",
          body: "Levez-vous tôt pour voir les condors et le lever du soleil sur le canyon. Nous pouvons vous aider avec le transport.",
        },
        plaza: {
          title: "Plaza de Armas",
          body: "Le cœur de Cabanaconde et le repère pour trouver l'auberge.",
        },
        museo: {
          title: "Musée Juanita",
          body: "Une tour de pierre chargée d'histoire avec vue sur la vallée. Vérifiez les horaires avant de monter.",
        },
      },
    },
  },
  gettingHere: {
    arrival: {
      eyebrow: "Arrivée en bus",
      title: "La place est votre point d'arrivée",
      body: "Les bus d'Arequipa vous déposent à Cabanaconde. Depuis la Plaza de Armas, l'auberge est à quelques pas : servez-vous de la place et de son panneau comme repère.",
      link: "Voir les photos de la place",
    },
  },
  promo: {
    eyebrow: "Destination",
    title: "Le canyon commence sur la place",
    body: "Sangalle, Cruz del Cóndor et les belvédères sont tout autour de vous. Parcourez les photos et préparez votre itinéraire.",
    primary: "Explorer le Colca",
    secondary: "Voir la galerie",
  },
  gallery: {
    eyebrow: "Galerie",
    heading: "Cabanaconde, le canyon et Sangalle en images",
    intro:
      "Une visite visuelle du village, de la Plaza de Armas, de Sangalle et des belvédères autour de l'auberge. Touchez une photo pour l'agrandir.",
    filterLabel: "Filtrer les photos par lieu",
    filters: {
      all: "Tous",
      cabanaconde: "Cabanaconde",
      colca: "Canyon de Colca",
      sangalle: "Sangalle",
    },
    count: (n) => `Affichage de ${n} ${n === 1 ? "photo" : "photos"}`,
    credit: "Photographies du canyon : Daniel Reynaga et Ernesto Rosas / Pexels.",
    ctaTitle: "Cela vous plaît ?",
    ctaBody:
      "Envoyez-nous vos dates et le nombre de personnes. Nous vous aidons à organiser votre séjour.",
    gettingLink: "Comment venir",
    lightbox: {
      close: "Fermer l'image",
      prev: "Image précédente",
      next: "Image suivante",
    },
    items: {
      oasis: {
        title: "Oasis de Sangalle",
        body: "Piscine et palmiers au fond du canyon, environ 6 heures de randonnée aller-retour.",
        alt: "Piscine et palmiers de l'oasis de Sangalle avec les parois du canyon de Colca en arrière-plan",
      },
      sendero: {
        title: "Sentier et belvédères du Colca",
        body: "Passerelles en pierre et zones d'ombre au-dessus du canyon.",
        alt: "Passerelles de pierre courbes et abris en chaume au-dessus du canyon de Colca",
      },
      plaza: {
        title: "Plaza de Armas de Cabanaconde",
        body: "Le point de rencontre du village et le repère pour trouver l'auberge.",
        alt: "Panneau coloré de Cabanaconde avec un monument au condor sur la Plaza de Armas",
      },
      viajeros: {
        title: "Deux voyageurs face au canyon",
        body: "Des vues profondes et changeantes entre nuages et montagnes.",
        alt: "Deux voyageurs en veste colorée contemplent le canyon de Colca entre les nuages",
      },
      aerea: {
        title: "Cabanaconde vue du ciel",
        body: "Le village et sa place, entourés des terrasses et des montagnes du Colca.",
        alt: "Vue aérienne de Cabanaconde avec sa place, son église et les montagnes alentour",
      },
      nubes: {
        title: "Le canyon dans les nuages",
        body: "Un belvédère à Cabanaconde avec la vallée couverte de nuages.",
        alt: "Passerelles jaunes d'un belvédère au-dessus du canyon de Colca couvert de nuages",
      },
      museo: {
        title: "Musée Juanita",
        body: "Une tour de pierre consacrée à l'histoire de la momie Juanita, à quelques minutes du village.",
        alt: "Tour de pierre à deux niveaux du musée Juanita sous un ciel bleu",
      },
      noche: {
        title: "La Plaza de Armas au crépuscule",
        body: "Cabanaconde s'illumine au coucher du soleil ; l'auberge est sur la place.",
        alt: "Vue aérienne nocturne de la Plaza de Armas de Cabanaconde illuminée",
      },
      miradores: {
        title: "Belvédères sur le canyon",
        body: "Parois rocheuses, brume et sentiers qui descendent vers la rivière.",
        alt: "Visiteurs à un belvédère avec garde-corps en bois face au canyon de Colca couvert de nuages",
      },
    },
  },
};

export const MEDIA_COPY: Record<Locale, MediaCopy> = { es, en, pt, de, fr };
