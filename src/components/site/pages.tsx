import { Link } from "@tanstack/react-router";
import {
  BUSES, BUSINESS, MIN_PRICE, PATHS, TOTAL_ROOMS, WA_MESSAGES, mapsUrl, type Lang,
} from "@/content/site-data";
import { SiteLayout } from "./SiteLayout";
import { ArrowIcon, DataNotice, MountainArt, PageIntro, PhoneLink, WaButton, roomList } from "./ui";

const L = <T,>(lang: Lang, es: T, en: T) => (lang === "es" ? es : en);

/* ---------------- P1 · Inicio ---------------- */
export function HomePage({ lang }: { lang: Lang }) {
  const trek = L(lang,
    [
      ["01", "Mochilas gratis", "Deja tu mochila antes de bajar al cañón, sin costo."],
      ["02", "Ducha gratis al volver", "Después de tu actividad en el cañón, date una ducha."],
      ["03", "Mapas de trekking", "Te orientamos con mapas antes de salir."],
      ["04", "Transporte", "A Cruz del Cóndor y al cañón. Consulta horarios por WhatsApp."],
    ],
    [
      ["01", "Free backpack storage", "Leave your backpack with us before heading into the canyon."],
      ["02", "Free shower when you're back", "Freshen up after your canyon activity."],
      ["03", "Trekking maps", "We help you plan with maps before you set off."],
      ["04", "Transport", "To Cruz del Cóndor and the canyon. Ask for times on WhatsApp."],
    ]);
  return (
    <SiteLayout lang={lang} page="home">
      <section className="container-wide pt-10 pb-16 md:pt-16 md:pb-24 grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 reveal">
          <p className="eyebrow">{L(lang, "Cabanaconde · Cañón del Colca", "Cabanaconde · Colca Canyon")}</p>
          <h1 className="mt-5 text-5xl sm:text-6xl xl:text-8xl font-bold">
            {L(lang, "Cabanaconde Backpackers, tu base en la ", "Cabanaconde Backpackers, your base on the ")}
            <span className="text-primary">Plaza de Armas</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground">
            {L(lang,
              "Siete habitaciones sencillas, desayuno incluido en una terraza con vista a las montañas y todo lo que necesitas antes y después del cañón.",
              "Seven simple rooms, breakfast included on a terrace with mountain views, and everything you need before and after the canyon.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton message={WA_MESSAGES.general[lang]} large>{L(lang, "Reservar por WhatsApp", "Book on WhatsApp")}</WaButton>
            <Link to={PATHS.rooms[lang]} className="btn btn-secondary btn-lg">{L(lang, "Ver habitaciones", "See rooms")}</Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="media-arch aspect-[4/5] max-w-md mx-auto lg:ml-auto"><MountainArt /></div>
        </div>
      </section>

      <section aria-label={L(lang, "Datos rápidos", "Quick facts")} className="border-y bg-secondary">
        <dl className="container-wide grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            [L(lang, "Desde", "From"), `S/ ${MIN_PRICE}`],
            ["Check-in", BUSINESS.checkIn],
            ["Check-out", BUSINESS.checkOut],
            [L(lang, "Desayuno", "Breakfast"), L(lang, "Incluido", "Included")],
          ].map(([k, v]) => (
            <div key={k} className="px-4 py-6 md:px-8">
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-2 font-display text-3xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{L(lang, "Para quienes van al cañón", "For canyon trekkers")}</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            {L(lang, "Antes y después del trekking, aquí te esperamos.", "Before and after your trek, we've got you.")}
          </h2>
          <Link to={PATHS.services[lang]} className="link-arrow mt-6">{L(lang, "Todos los servicios", "All services")} <ArrowIcon /></Link>
        </div>
        <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10">
          {trek.map(([n, title, body]) => (
            <li key={n} className="border-t py-6">
              <span className="font-display text-primary text-sm font-bold">{n}</span>
              <h3 className="mt-2 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-alt">
        <div className="container-wide grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="eyebrow">{L(lang, "Desayuno en la terraza", "Breakfast on the terrace")}</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">
              {L(lang, "Panqueques de plátano o huevos revueltos, con las montañas enfrente.", "Banana pancakes or scrambled eggs, with the mountains in front of you.")}
            </h2>
          </div>
          <p className="text-lg text-muted-foreground">
            {L(lang,
              "Servido en la terraza con vistas a las montañas. Incluido en las habitaciones matrimonial y doble.",
              "Served on the terrace with mountain views. Included with double bed and twin rooms.")}
          </p>
        </div>
      </section>

      <section className="section container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl md:text-5xl font-bold">{L(lang, "Habitaciones", "Rooms")}</h2>
          <Link to={PATHS.rooms[lang]} className="link-arrow">{L(lang, "Ver detalles y tarifas", "Details and rates")} <ArrowIcon /></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {roomList(lang).map((r) => (
            <article key={r.id} className="card-room">
              <h3 className="text-2xl font-bold">{r.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {r.count} {L(lang, r.count > 1 ? "habitaciones" : "habitación", r.count > 1 ? "rooms" : "room")} · {L(lang, "baño compartido", "shared bathroom")}
              </p>
              <p className="mt-6 font-display text-4xl font-bold">S/ {r.price}</p>
              {r.breakfast && <span className="chip mt-3">{L(lang, "Con desayuno", "Breakfast included")}</span>}
            </article>
          ))}
        </div>
        <div className="mt-6"><DataNotice lang={lang} kind="rates" /></div>
      </section>

      <section className="section section-dark">
        <div className="container-wide grid gap-10 md:grid-cols-2 items-end">
          <div>
            <p className="eyebrow">{L(lang, "Cómo llegar", "Getting here")}</p>
            <h2 className="mt-4 text-4xl md:text-6xl font-bold">{L(lang, "En la Plaza de Armas de Cabanaconde.", "On the Plaza de Armas of Cabanaconde.")}</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to={PATHS.gettingHere[lang]} className="btn btn-inverse btn-lg">{L(lang, "Ver buses y mapa", "Buses and map")}</Link>
          </div>
        </div>
      </section>

      <FinalCta lang={lang} />
    </SiteLayout>
  );
}

function FinalCta({ lang }: { lang: Lang }) {
  return (
    <section className="section container-lg text-center">
      <h2 className="text-4xl md:text-6xl font-bold">{L(lang, "¿Vienes al Colca?", "Coming to the Colca?")}</h2>
      <p className="mt-4 text-lg text-muted-foreground">
        {L(lang, "Escríbenos con tus fechas y número de personas.", "Message us with your dates and number of guests.")}
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <WaButton message={WA_MESSAGES.general[lang]} large>{L(lang, "Reservar por WhatsApp", "Book on WhatsApp")}</WaButton>
        <p className="text-sm">{L(lang, "o llama al", "or call")} <PhoneLink /></p>
      </div>
    </section>
  );
}

/* ---------------- P2 · Habitaciones ---------------- */
export function RoomsPage({ lang }: { lang: Lang }) {
  return (
    <SiteLayout lang={lang} page="rooms">
      <PageIntro eyebrow={L(lang, "Habitaciones", "Rooms")} title={L(lang, "Habitaciones y tarifas", "Rooms and rates")}>
        <p>
          {L(lang,
            `${TOTAL_ROOMS} habitaciones, todas con baño compartido. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`,
            `${TOTAL_ROOMS} rooms, all with shared bathroom. Check-in ${BUSINESS.checkIn} · Check-out ${BUSINESS.checkOut}.`)}
        </p>
      </PageIntro>

      <section className="container-lg grid gap-6">
        {roomList(lang).map((r) => (
          <article key={r.id} className="card-room grid gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl md:text-4xl font-bold">{r.name}</h2>
              <p className="mt-2 text-muted-foreground">
                {r.count} {L(lang, r.count > 1 ? "habitaciones" : "habitación", r.count > 1 ? "rooms" : "room")}
              </p>
            </div>
            <ul className="md:col-span-4 space-y-1 text-sm">
              <li>{L(lang, "Baño compartido", "Shared bathroom")}</li>
              <li>{L(lang, "Agua caliente disponible", "Hot water available")}</li>
              <li>Wi-Fi</li>
              <li>
                {r.breakfast
                  ? L(lang, "Desayuno incluido", "Breakfast included")
                  : L(lang, "Desayuno: consulta por WhatsApp", "Breakfast: ask on WhatsApp")}
              </li>
            </ul>
            <div className="md:col-span-3 md:text-right">
              <p className="font-display text-5xl font-bold">S/ {r.price}</p>
              <div className="mt-4">
                <WaButton message={WA_MESSAGES.room[lang](r.name.toLowerCase())}>{L(lang, "Consultar", "Ask")}</WaButton>
              </div>
            </div>
          </article>
        ))}
        <DataNotice lang={lang} kind="rates" />
      </section>

      <section className="section container-lg grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">{L(lang, "Qué incluye", "What's included")}</h2>
          <p className="mt-4 text-muted-foreground">
            {L(lang,
              "Desayuno con panqueques de plátano o huevos revueltos, servido en la terraza con vistas a las montañas (matrimonial y doble). Los baños son compartidos, con agua caliente disponible.",
              "Breakfast with banana pancakes or scrambled eggs, served on the terrace with mountain views (double bed and twin rooms). Bathrooms are shared, with hot water available.")}
          </p>
        </div>
        <Policies lang={lang} />
      </section>
    </SiteLayout>
  );
}

function Policies({ lang }: { lang: Lang }) {
  return (
    <div>
      <h2 className="text-3xl font-bold">{L(lang, "Políticas", "Policies")}</h2>
      <dl className="mt-4 divide-y border-y">
        {[
          ["Check-in", BUSINESS.checkIn],
          ["Check-out", BUSINESS.checkOut],
          [L(lang, "Cancelación", "Cancellation"), L(lang, "Hasta 24 horas antes", "Up to 24 hours before")],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-3">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- P3 · Servicios ---------------- */
export function ServicesPage({ lang }: { lang: Lang }) {
  const ask = L(lang, "Consulta horarios y tarifas por WhatsApp.", "Ask for times and rates on WhatsApp.");
  const groups = L(lang,
    [
      ["Incluido con tu estadía", [["Desayuno", "Panqueques de plátano o huevos revueltos, en la terraza."], ["Agua caliente", "Disponible."], ["Wi-Fi", "Disponible."]]],
      ["Para tu actividad en el cañón", [["Guardar mochilas", "Gratis."], ["Ducha", "Gratis después de tus actividades en el cañón."], ["Mapas de trekking", "Disponibles."], ["Transporte", `A Cruz del Cóndor y al cañón. ${ask}`]]],
      ["En el hostal", [["Restaurante", ask], ["Lavandería", ask], ["Estacionamiento", "Afuera del hostal."]]],
      ["Reservas que gestionamos", [["Bus Cabanaconde–Puno", "Resérvalo con nosotros por WhatsApp."]]],
    ],
    [
      ["Included with your stay", [["Breakfast", "Banana pancakes or scrambled eggs, on the terrace."], ["Hot water", "Available."], ["Wi-Fi", "Available."]]],
      ["For your canyon trip", [["Backpack storage", "Free."], ["Shower", "Free after your canyon activities."], ["Trekking maps", "Available."], ["Transport", `To Cruz del Cóndor and the canyon. ${ask}`]]],
      ["At the hostel", [["Restaurant", ask], ["Laundry", ask], ["Parking", "Outside the hostel."]]],
      ["Bookings we handle", [["Cabanaconde–Puno bus", "Book it with us on WhatsApp."]]],
    ]) as [string, [string, string][]][];
  return (
    <SiteLayout lang={lang} page="services">
      <PageIntro eyebrow={L(lang, "Servicios", "Services")} title={L(lang, "Servicios", "Services")}>
        <p>{L(lang, "Lo esencial para descansar y para tu aventura en el Colca.", "The essentials for resting and for your Colca adventure.")}</p>
      </PageIntro>
      <div className="container-lg pb-20">
        {groups.map(([title, items], gi) => (
          <section key={title} className="grid gap-6 md:grid-cols-12 border-t py-10">
            <div className="md:col-span-4">
              <span className="font-display text-primary font-bold">0{gi + 1}</span>
              <h2 className="mt-2 text-3xl font-bold">{title}</h2>
            </div>
            <dl className="md:col-span-8 grid sm:grid-cols-2 gap-6">
              {items.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-display text-xl font-semibold">{k}</dt>
                  <dd className="mt-1 text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <WaButton message={WA_MESSAGES.general[lang]}>{L(lang, "Consultar por WhatsApp", "Ask on WhatsApp")}</WaButton>
      </div>
    </SiteLayout>
  );
}

/* ---------------- P4 · Colca ---------------- */
export function ColcaPage({ lang }: { lang: Lang }) {
  const routes = L(lang,
    [
      ["Cabanaconde – Sangalle (Oasis)", "Alta", "≈ 6–6,5 h"],
      ["Cabanaconde – Llahuar", "Moderada", "≈ 5–5,5 h"],
      ["San Juan de Chuccho, Tapay, Cosñirhua, Malata", "Variable", L(lang, "Según ruta", "Varies")],
    ],
    [
      ["Cabanaconde – Sangalle (Oasis)", "Hard", "≈ 6–6.5 h"],
      ["Cabanaconde – Llahuar", "Moderate", "≈ 5–5.5 h"],
      ["San Juan de Chuccho, Tapay, Cosñirhua, Malata", "Varies", "Varies"],
    ]);
  return (
    <SiteLayout lang={lang} page="colca">
      <PageIntro
        eyebrow={L(lang, "Planifica", "Plan your trip")}
        title={L(lang, "Explora el Cañón del Colca desde Cabanaconde", "Explore the Colca Canyon from Cabanaconde")}
      >
        <p className="notice">
          {L(lang,
            "Información de planificación del destino. Cabanaconde Backpackers te orienta, te presta mapas y organiza transporte a Cruz del Cóndor y al cañón; no operamos tours guiados.",
            "Destination planning information. Cabanaconde Backpackers helps with directions, lends maps and arranges transport to Cruz del Cóndor and the canyon; we don't run guided tours.")}
        </p>
      </PageIntro>

      <section className="container-lg grid gap-10 md:grid-cols-2 pb-16">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Cruz del Cóndor</h2>
          <p className="mt-4 text-muted-foreground">
            {L(lang,
              "Mirador para ver cóndores. Fuentes locales recomiendan ir temprano (aprox. 7:00–10:00); tómalo como orientación.",
              "Viewpoint to watch condors. Local sources recommend going early (approx. 7:00–10:00); treat this as guidance.")}
          </p>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">{L(lang, "Boleto turístico y efectivo", "Tourist ticket and cash")}</h2>
          <p className="mt-4 text-muted-foreground">
            {L(lang,
              "El ingreso al Colca requiere boleto turístico de AUTOCOLCA: confirma tarifa y condiciones vigentes en la fuente oficial. Lleva efectivo: fuentes locales indican que no hay cajero en Cabanaconde.",
              "Entering the Colca requires the AUTOCOLCA tourist ticket: check current rates and conditions at the official source. Bring cash: local sources say there's no ATM in Cabanaconde.")}
          </p>
          <a href="https://www.colcaperu.gob.pe/" target="_blank" rel="noopener noreferrer" className="link-arrow mt-3">AUTOCOLCA <ArrowIcon /></a>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-lg overflow-x-auto">
          <table className="table-data">
            <caption>{L(lang, "Rutas desde Cabanaconde (estimaciones)", "Routes from Cabanaconde (estimates)")}</caption>
            <thead>
              <tr>
                <th scope="col">{L(lang, "Ruta", "Route")}</th>
                <th scope="col">{L(lang, "Dificultad", "Difficulty")}</th>
                <th scope="col">{L(lang, "Duración estimada", "Estimated time")}</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(([r, d, t]) => (
                <tr key={r}><th scope="row" className="font-semibold">{r}</th><td>{d}</td><td>{t}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="notice mt-6">
            {L(lang,
              "Duraciones aproximadas; dependen de tu ritmo, la altitud, el clima y el desnivel. Lleva agua, protector solar y capas de abrigo. Revisado: 30 de octubre de 2026.",
              "Approximate times; they depend on your pace, altitude, weather and elevation change. Bring water, sunscreen and warm layers. Reviewed: 30 October 2026.")}
          </p>
        </div>
      </section>
      <FinalCta lang={lang} />
    </SiteLayout>
  );
}

/* ---------------- P5 · Cómo llegar ---------------- */
export function GettingHerePage({ lang }: { lang: Lang }) {
  return (
    <SiteLayout lang={lang} page="gettingHere">
      <PageIntro eyebrow={L(lang, "Ubicación y buses", "Location and buses")} title={L(lang, "Cómo llegar a Cabanaconde Backpackers", "How to get to Cabanaconde Backpackers")}>
        <p>{L(lang, "Estamos en la Plaza de Armas de Cabanaconde.", "We're on the Plaza de Armas of Cabanaconde.")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{L(lang, "Abrir en Google Maps", "Open in Google Maps")}</a>
          <WaButton message={WA_MESSAGES.general[lang]}>{L(lang, "Reservar por WhatsApp", "Book on WhatsApp")}</WaButton>
        </div>
      </PageIntro>

      <section className="container-lg pb-16">
        <div className="overflow-x-auto">
          <table className="table-data">
            <caption>{L(lang, "Buses Arequipa → Cabanaconde", "Buses Arequipa → Cabanaconde")}</caption>
            <thead>
              <tr><th scope="col">{L(lang, "Empresa", "Company")}</th><th scope="col">{L(lang, "Salida", "Departure")}</th></tr>
            </thead>
            <tbody>
              {BUSES.map((b) => (
                <tr key={b.company}>
                  <th scope="row" className="font-semibold">{lang === "en" && b.company === "Bus turístico" ? "Tourist bus" : b.company}</th>
                  <td>{b.times.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6"><DataNotice lang={lang} kind="buses" /></div>
      </section>

      <section className="section section-alt">
        <div className="container-lg grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">{L(lang, "Cabanaconde ↔ Puno", "Cabanaconde ↔ Puno")}</h2>
            <p className="mt-3 text-muted-foreground">{L(lang, "Puedes reservar el bus a Puno con nosotros.", "You can book the bus to Puno with us.")}</p>
            <div className="mt-4"><WaButton message={WA_MESSAGES.puno[lang]}>{L(lang, "Reservar bus a Puno", "Book Puno bus")}</WaButton></div>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{L(lang, "Transporte local", "Local transport")}</h2>
            <p className="mt-3 text-muted-foreground">{L(lang, "Organizamos transporte a Cruz del Cóndor y al cañón. Detalles por WhatsApp.", "We arrange transport to Cruz del Cóndor and the canyon. Details on WhatsApp.")}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{L(lang, "Estacionamiento y efectivo", "Parking and cash")}</h2>
            <p className="mt-3 text-muted-foreground">{L(lang, "Estacionamiento afuera del hostal. Te recomendamos traer efectivo.", "Parking outside the hostel. We recommend bringing cash.")}</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

/* ---------------- P6 · Reservar ---------------- */
export function BookPage({ lang }: { lang: Lang }) {
  const faq = L(lang,
    [
      ["¿Incluye desayuno?", "Sí, en las habitaciones matrimonial y doble: panqueques de plátano o huevos revueltos en la terraza. Para la simple, consulta por WhatsApp."],
      ["¿Los baños son compartidos?", "Sí, todas las habitaciones tienen baño compartido, con agua caliente disponible."],
      ["¿Puedo guardar mi mochila?", "Sí, gratis, mientras haces tu trekking en el cañón."],
      ["¿Puedo ducharme al volver del cañón?", "Sí, la ducha es gratis después de tus actividades en el cañón."],
      ["¿Hay estacionamiento?", "Sí, afuera del hostal."],
      ["¿Cómo llego desde Arequipa?", "En bus: Trasandino, Andalucía o bus turístico. Revisa horarios en la página Cómo llegar."],
      ["¿Puedo reservar el bus a Puno?", "Sí, lo reservamos por ti. Escríbenos por WhatsApp."],
      ["¿Hasta cuándo puedo cancelar?", "Hasta 24 horas antes de tu llegada."],
    ],
    [
      ["Is breakfast included?", "Yes, with double bed and twin rooms: banana pancakes or scrambled eggs on the terrace. For the single room, ask on WhatsApp."],
      ["Are bathrooms shared?", "Yes, all rooms share bathrooms, with hot water available."],
      ["Can I store my backpack?", "Yes, free of charge, while you trek in the canyon."],
      ["Can I shower when I'm back from the canyon?", "Yes, the shower is free after your canyon activities."],
      ["Is there parking?", "Yes, outside the hostel."],
      ["How do I get here from Arequipa?", "By bus: Trasandino, Andalucía or tourist bus. See times on the Getting here page."],
      ["Can I book the bus to Puno?", "Yes, we book it for you. Message us on WhatsApp."],
      ["How late can I cancel?", "Up to 24 hours before arrival."],
    ]);
  const steps = L(lang,
    ["Escríbenos con tus fechas y número de personas.", "Te confirmamos disponibilidad y tarifa.", `Llega desde las ${BUSINESS.checkIn}.`],
    ["Message us with your dates and number of guests.", "We confirm availability and rate.", `Arrive from ${BUSINESS.checkIn}.`]);
  return (
    <SiteLayout lang={lang} page="book">
      <PageIntro eyebrow={L(lang, "Reservar y contacto", "Book & contact")} title={L(lang, "Reserva por WhatsApp", "Book on WhatsApp")}>
        <div className="flex flex-col items-start gap-4">
          <WaButton message={WA_MESSAGES.general[lang]} large>WhatsApp {BUSINESS.phoneDisplay}</WaButton>
          <p className="text-base">{L(lang, "o llama al", "or call")} <PhoneLink /></p>
        </div>
      </PageIntro>

      <section className="container-lg pb-16">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="card-room">
              <span className="font-display text-5xl font-bold text-primary">{i + 1}</span>
              <p className="mt-3 text-lg">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-alt">
        <div className="container-lg grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><Policies lang={lang} /></div>
          <div className="md:col-span-7">
            <h2 className="text-3xl font-bold">{L(lang, "Preguntas frecuentes", "FAQ")}</h2>
            <div className="faq mt-4 border-t">
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
