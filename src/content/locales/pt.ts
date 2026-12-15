// Portugués (pt-BR). Traducido completo.
//
// Para publicar: añade "pt" a TRANSLATED_LOCALES en src/content/locale.ts
// y valida con: npx tsc --noEmit && npm test

import { BUSINESS, MIN_PRICE, TOTAL_ROOMS } from "../site-data";
import type { Dict } from "../i18n";

export const pt: Dict = {
  label: "Português",
  shortLabel: "PT",
  htmlLang: "pt",
  ogLocale: "pt_BR",

  meta: {
    home: {
      title: "Cabanaconde Backpackers | Hostel na Plaza de Armas, Colca",
      description:
        "Hostel na Plaza de Armas de Cabanaconde. Café da manhã incluso nos quartos de casal e duplo, armazenamento de mochilas grátis e transporte para Cruz del Cóndor. Reserve pelo WhatsApp.",
    },
    rooms: {
      title: "Quartos e tarifas | Cabanaconde Backpackers",
      description:
        "Quartos de casal, duplo e individual com banheiro compartilhado em Cabanaconde. Consulte tarifas pelo WhatsApp.",
    },
    services: {
      title: "Serviços | Cabanaconde Backpackers",
      description:
        "Café da manhã, água quente, Wi-Fi, armazenamento de mochilas e ducha grátis para trekkers, transporte para Cruz del Cóndor.",
    },
    colca: {
      title: "Colca e passeios a partir de Cabanaconde | Cabanaconde Backpackers",
      description:
        "Planeje sua visita ao Cânion do Colca: Cruz del Cóndor, rotas para Sangalle e Llahuar, ingresso turístico.",
    },
    gettingHere: {
      title: "Como chegar e ônibus | Cabanaconde Backpackers",
      description:
        "Localização na Plaza de Armas de Cabanaconde e horários de ônibus a partir de Arequipa.",
    },
    book: {
      title: "Reservar e contato | Cabanaconde Backpackers",
      description: "Reserve pelo WhatsApp no +51 901 929 226. Políticas e perguntas frequentes.",
    },
    gallery: {
      title: "Galeria de fotos de Cabanaconde e do Colca | Cabanaconde Backpackers",
      description:
        "Fotos de Cabanaconde, da Plaza de Armas, do Museu Juanita, do Oásis de Sangalle e dos mirantes do Cânion do Colca.",
    },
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
    bookShort: "Reservar",
  },

  layout: {
    skip: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    contact: "Contato",
    whatsappPhone: "WhatsApp / Telefone:",
    explore: "Explore",
    onPlaza: "Na Plaza de Armas de Cabanaconde",
    checkInOut: (checkIn, checkOut) => `Check-in ${checkIn} · Check-out ${checkOut}`,
    disclaimer:
      "Dados informados pelo hostel. Tarifas e horários podem mudar: confirme pelo WhatsApp.",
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
    askWhatsapp: "Consultar pelo WhatsApp",
  },

  roomNames: {
    matrimonial: "Quarto de casal",
    doble: "Quarto duplo",
    simple: "Quarto individual",
  },

  home: {
    eyebrow: "Cabanaconde · Cânion do Colca",
    titleBefore: "Cabanaconde Backpackers, sua base na ",
    titleAccent: "Plaza de Armas",
    titleAfter: ".",
    subtitle:
      "Sete quartos simples, café da manhã incluso nos quartos de casal e duplo, e tudo o que você precisa antes e depois do cânion.",
    quickFacts: {
      aria: "Informações rápidas",
      from: "A partir de",
      fromValue: `S/ ${MIN_PRICE}`,
      checkIn: "Check-in",
      checkOut: "Check-out",
      breakfast: "Café da manhã em casal e duplo",
      breakfastValue: "Incluso",
    },
    trek: {
      eyebrow: "Para quem vai ao cânion",
      title: "Antes e depois do trekking, aqui estamos te esperando.",
      steps: [
        {
          n: "01",
          title: "Mochilas grátis",
          body: "Deixe sua mochila antes de descer ao cânion, sem custo.",
        },
        {
          n: "02",
          title: "Ducha grátis ao voltar",
          body: "Depois da sua atividade no cânion, tome uma ducha.",
        },
        { n: "03", title: "Mapas de trekking", body: "Orientamos você com mapas antes de sair." },
        {
          n: "04",
          title: "Transporte",
          body: "Para Cruz del Cóndor e para o cânion. Consulte horários pelo WhatsApp.",
        },
      ],
    },
    terrace: {
      eyebrow: "Café da manhã no terraço",
      title: "Panquecas de banana ou ovos mexidos, com as montanhas na frente.",
      body: "Servido no terraço com vista para as montanhas. Incluso nos quartos de casal e duplo.",
    },
    roomsSection: {
      title: "Quartos",
    },
    roomCard: {
      describe: (count) => `${count} ${count > 1 ? "quartos" : "quarto"} · banheiro compartilhado`,
      breakfastChip: "Com café da manhã",
    },
    location: {
      eyebrow: "Como chegar",
      title: "Na Plaza de Armas de Cabanaconde.",
    },
    finalCta: {
      title: "Vem para o Colca?",
      body: "Escreva para nós com suas datas e número de pessoas.",
    },
  },

  rooms: {
    intro: {
      eyebrow: "Quartos",
      title: "Quartos e tarifas",
      body: `${TOTAL_ROOMS} quartos, todos com banheiro compartilhado. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
    },
    card: {
      count: (n) => `${n} ${n > 1 ? "quartos" : "quarto"}`,
      sharedBathroom: "Banheiro compartilhado",
      hotWater: "Água quente disponível",
      wifi: "Wi-Fi",
      breakfastIncluded: "Café da manhã incluso",
      breakfastAsk: "Café da manhã: consulte pelo WhatsApp",
    },
    includes: {
      title: "O que está incluso",
      body: "Café da manhã com panquecas de banana ou ovos mexidos, servido no terraço com vista para as montanhas (casal e duplo). Os banheiros são compartilhados, com água quente disponível.",
    },
    policies: {
      title: "Políticas",
      checkIn: "Check-in",
      checkOut: "Check-out",
      cancellation: "Cancelamento",
      cancellationValue: "Até 24 horas antes",
    },
  },

  services: {
    intro: {
      eyebrow: "Serviços",
      title: "Serviços",
      body: "O essencial para descansar e para sua aventura no Colca.",
    },
    groups: [
      {
        title: "Na sua estadia",
        items: [
          {
            name: "Café da manhã",
            body: "Panquecas de banana ou ovos mexidos, no terraço. Incluso nos quartos de casal e duplo.",
          },
          { name: "Água quente", body: "Disponível." },
          { name: "Wi-Fi", body: "Disponível." },
        ],
      },
      {
        title: "Para sua atividade no cânion",
        items: [
          { name: "Armazenar mochilas", body: "Grátis." },
          {
            name: "Ducha",
            body: "Grátis após suas atividades no cânion.",
          },
          { name: "Mapas de trekking", body: "Disponíveis." },
          {
            name: "Transporte",
            body: "Para Cruz del Cóndor e para o cânion. Consulte horários e tarifas pelo WhatsApp.",
          },
        ],
      },
      {
        title: "No hostel",
        items: [
          { name: "Restaurante", body: "Consulte horários e tarifas pelo WhatsApp." },
          { name: "Lavanderia", body: "Consulte horários e tarifas pelo WhatsApp." },
          { name: "Estacionamento", body: "Fora do hostel." },
        ],
      },
      {
        title: "Reservas que gerenciamos",
        items: [
          {
            name: "Ônibus Cabanaconde–Puno",
            body: "Reserve com a gente pelo WhatsApp.",
          },
        ],
      },
    ],
  },

  colca: {
    intro: {
      eyebrow: "Planeje",
      title: "Explore o Cânion do Colca a partir de Cabanaconde",
      notice:
        "Informações de planejamento do destino. O Cabanaconde Backpackers orienta você, empresta mapas e organiza transporte para Cruz del Cóndor e para o cânion; não operamos tours guiados.",
    },
    condor: {
      title: "Cruz del Cóndor",
      body: "Mirante para ver condores. Fontes locais recomendam ir cedo (aprox. 7:00–10:00); considere como orientação.",
    },
    ticket: {
      title: "Ingresso turístico e dinheiro em espécie",
      body: "A entrada no Colca requer o ingresso turístico da AUTOCOLCA: confirme tarifas e condições vigentes na fonte oficial. Leve dinheiro em espécie: fontes locais indicam que não há caixa eletrônico em Cabanaconde.",
      link: "AUTOCOLCA",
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
          duration: "≈ 6–6,5 h",
        },
        {
          route: "Cabanaconde – Llahuar",
          difficulty: "Moderada",
          duration: "≈ 5–5,5 h",
        },
        {
          route: "San Juan de Chuccho, Tapay, Cosñirhua, Malata",
          difficulty: "Variável",
          duration: "Conforme a rota",
        },
      ],
      notice: (date) =>
        `Durações aproximadas; dependem do seu ritmo, da altitude, do clima e do desnível. Leve água, protetor solar e camadas de agasalho. Revisado: ${date}.`,
    },
  },

  gettingHere: {
    intro: {
      eyebrow: "Localização e ônibus",
      title: "Como chegar ao Cabanaconde Backpackers",
      body: "Estamos na Plaza de Armas de Cabanaconde.",
    },
    buses: {
      caption: "Ônibus Arequipa → Cabanaconde",
      company: "Empresa",
      departure: "Partida",
      names: {
        Trasandino: "Trasandino",
        Andalucía: "Andalucía",
        "Bus turístico": "Ônibus turístico",
      },
    },
    columns: {
      puno: {
        title: "Cabanaconde ↔ Puno",
        body: "Você pode reservar o ônibus para Puno com a gente.",
        button: "Reservar ônibus para Puno",
      },
      local: {
        title: "Transporte local",
        body: "Organizamos transporte para Cruz del Cóndor e para o cânion. Detalhes pelo WhatsApp.",
      },
      parking: {
        title: "Estacionamento e dinheiro em espécie",
        body: "Estacionamento fora do hostel. Recomendamos trazer dinheiro em espécie.",
      },
    },
  },

  book: {
    intro: {
      eyebrow: "Reservar e contato",
      title: "Reserve pelo WhatsApp",
    },
    steps: [
      "Escreva para nós com suas datas e número de pessoas.",
      "Confirmamos disponibilidade e tarifa.",
      `Chegue a partir das ${BUSINESS.checkIn}.`,
    ],
    faqTitle: "Perguntas frequentes",
    faq: [
      {
        q: "Inclui café da manhã?",
        a: "Sim, nos quartos de casal e duplo: panquecas de banana ou ovos mexidos no terraço. Para o individual, consulte pelo WhatsApp.",
      },
      {
        q: "Os banheiros são compartilhados?",
        a: "Sim, todos os quartos têm banheiro compartilhado, com água quente disponível.",
      },
      {
        q: "Posso armazenar minha mochila?",
        a: "Sim, grátis, enquanto você faz seu trekking no cânion.",
      },
      {
        q: "Posso tomar ducha ao voltar do cânion?",
        a: "Sim, a ducha é grátis após suas atividades no cânion.",
      },
      { q: "Há estacionamento?", a: "Sim, fora do hostel." },
      {
        q: "Como chego a partir de Arequipa?",
        a: "De ônibus: Trasandino, Andalucía ou ônibus turístico. Veja os horários na página Como chegar.",
      },
      {
        q: "Posso reservar o ônibus para Puno?",
        a: "Sim, reservamos para você. Escreva para nós pelo WhatsApp.",
      },
      {
        q: "Até quando posso cancelar?",
        a: "Até 24 horas antes da sua chegada.",
      },
    ],
  },

  notices: {
    rates: (date) =>
      `Tarifas informadas pelo hostel. Última atualização: ${date}. Confirme sua tarifa final e a disponibilidade pelo WhatsApp.`,
    buses: (date) =>
      `Horários informados pelo hostel. Última atualização: ${date}. Os horários podem mudar: confirme com a empresa antes de viajar.`,
  },

  wa: {
    general:
      "Olá, gostaria de consultar disponibilidade no Cabanaconde Backpackers. Datas: __ · Pessoas: __",
    room: (type) => `Olá, tenho interesse em um ${type} de __ a __ para __ pessoa(s)`,
    puno: "Olá, gostaria de reservar o ônibus Cabanaconde–Puno para o dia __",
  },

  errors: {
    notFound: {
      heading: "Página não encontrada",
      body: "A página que você procura não existe ou foi movida.",
      goHome: "Ir ao início",
    },
    boundary: {
      heading: "Esta página não carregou",
      body: "Algo falhou do nosso lado. Tente atualizar ou volte ao início.",
      retry: "Tentar novamente",
      goHome: "Ir ao início",
    },
  },
};