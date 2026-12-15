import { Link } from "@tanstack/react-router";
import { getDict } from "@/content/i18n";
import { MEDIA_COPY } from "@/content/media";
import {
  BUSINESS,
  BUSES,
  LAST_UPDATED,
  PATHS,
  formatDate,
  mapsUrl,
  type Locale,
} from "@/content/site-data";
import {
  ArrivalFeature,
  ColcaHero,
  ColcaPlaces,
  HeroPhoto,
  HomeGallery,
  PhotoPromo,
} from "./media";
import { SiteLayout } from "./SiteLayout";
import { ArrowIcon, DataNotice, PageIntro, PhoneLink, WaButton, roomList } from "./ui";

/* ---------------- P1 · Inicio ---------------- */
export function HomePage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const h = t.home;
  const media = MEDIA_COPY[lang];

  return (
    <SiteLayout lang={lang} page="home">
      <section className="container-wide pt-10 pb-16 md:pt-16 md:pb-24 grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 reveal">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="mt-5 text-5xl sm:text-6xl xl:text-8xl font-bold">
            {h.titleBefore}
            <span className="text-primary">{h.titleAccent}</span>
            {h.titleAfter}
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground">{h.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton message={t.wa.general} large>
              {t.common.bookWhatsapp}
            </WaButton>
            <Link to={PATHS.rooms[lang]} className="btn btn-secondary btn-lg">
              {t.common.seeRooms}
            </Link>
          </div>
          <div className="mt-5">
            <Link to={PATHS.gallery[lang]} className="link-arrow">
              {media.homeGallery.link} <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <HeroPhoto lang={lang} />
        </div>
      </section>

      <section aria-label={h.quickFacts.aria} className="border-y bg-secondary">
        <dl className="container-wide grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            [h.quickFacts.from, h.quickFacts.fromValue],
            [h.quickFacts.checkIn, BUSINESS.checkIn],
            [h.quickFacts.checkOut, BUSINESS.checkOut],
            [h.quickFacts.breakfast, h.quickFacts.breakfastValue],
          ].map(([key, value]) => (
            <div key={key} className="px-4 py-6 md:px-8">
              <dt className="eyebrow">{key}</dt>
              <dd className="mt-2 font-display text-3xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{h.trek.eyebrow}</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">{h.trek.title}</h2>
          <Link to={PATHS.services[lang]} className="link-arrow mt-6">
            {t.common.allServices} <ArrowIcon />
          </Link>
        </div>
        <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10">
          {h.trek.steps.map((step) => (
            <li key={step.n} className="border-t py-6">
              <span className="font-display text-primary text-sm font-bold">{step.n}</span>
              <h3 className="mt-2 text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <HomeGallery lang={lang} />

      <section className="section section-alt">
        <div className="container-wide grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="eyebrow">{h.terrace.eyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">{h.terrace.title}</h2>
          </div>
          <p className="text-lg text-muted-foreground">{h.terrace.body}</p>
        </div>
      </section>

      <section className="section container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl md:text-5xl font-bold">{h.roomsSection.title}</h2>
          <Link to={PATHS.rooms[lang]} className="link-arrow">
            {t.common.detailsAndRates} <ArrowIcon />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {roomList(lang).map((room) => (
            <article key={room.id} className="card-room">
              <h3 className="text-2xl font-bold">{room.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {h.roomCard.describe(room.count)}
              </p>
              <p className="mt-6 font-display text-4xl font-bold">S/ {room.price}</p>
              {room.breakfast && <span className="chip mt-3">{h.roomCard.breakfastChip}</span>}
            </article>
          ))}
        </div>
        <div className="mt-6">
          <DataNotice locale={lang} kind="rates" />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container-wide grid gap-10 md:grid-cols-2 items-end">
          <div>
            <p className="eyebrow">{h.location.eyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl font-bold">{h.location.title}</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to={PATHS.gettingHere[lang]} className="btn btn-inverse btn-lg">
              {t.common.busesAndMap}
            </Link>
          </div>
        </div>
      </section>

      <FinalCta lang={lang} />
    </SiteLayout>
  );
}

function FinalCta({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section className="section container-lg text-center">
      <h2 className="text-4xl md:text-6xl font-bold">{t.home.finalCta.title}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{t.home.finalCta.body}</p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <WaButton message={t.wa.general} large>
          {t.common.bookWhatsapp}
        </WaButton>
        <p className="text-sm">
          {t.common.orCall} <PhoneLink />
        </p>
      </div>
    </section>
  );
}

/* ---------------- P2 · Habitaciones ---------------- */
export function RoomsPage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const r = t.rooms;

  return (
    <SiteLayout lang={lang} page="rooms">
      <PageIntro eyebrow={r.intro.eyebrow} title={r.intro.title}>
        <p>{r.intro.body}</p>
      </PageIntro>

      <section className="container-lg grid gap-6">
        {roomList(lang).map((room) => (
          <article key={room.id} className="card-room grid gap-6 md:grid-cols-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl md:text-4xl font-bold">{room.name}</h2>
              <p className="mt-2 text-muted-foreground">{r.card.count(room.count)}</p>
            </div>
            <ul className="md:col-span-4 space-y-1 text-sm">
              <li>{r.card.sharedBathroom}</li>
              <li>{r.card.hotWater}</li>
              <li>{r.card.wifi}</li>
              <li>{room.breakfast ? r.card.breakfastIncluded : r.card.breakfastAsk}</li>
            </ul>
            <div className="md:col-span-3 md:text-right">
              <p className="font-display text-5xl font-bold">S/ {room.price}</p>
              <div className="mt-4">
                <WaButton message={t.wa.room(room.name.toLowerCase())}>{t.common.ask}</WaButton>
              </div>
            </div>
          </article>
        ))}
        <DataNotice locale={lang} kind="rates" />
      </section>

      <section className="section container-lg grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">{r.includes.title}</h2>
          <p className="mt-4 text-muted-foreground">{r.includes.body}</p>
        </div>
        <Policies lang={lang} />
      </section>

      <PhotoPromo lang={lang} />
    </SiteLayout>
  );
}

function Policies({ lang }: { lang: Locale }) {
  const p = getDict(lang).rooms.policies;
  return (
    <div>
      <h2 className="text-3xl font-bold">{p.title}</h2>
      <dl className="mt-4 divide-y border-y">
        {[
          [p.checkIn, BUSINESS.checkIn],
          [p.checkOut, BUSINESS.checkOut],
          [p.cancellation, p.cancellationValue],
        ].map(([key, value]) => (
          <div key={key} className="flex justify-between py-3">
            <dt className="text-muted-foreground">{key}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- P3 · Servicios ---------------- */
export function ServicesPage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const s = t.services;

  return (
    <SiteLayout lang={lang} page="services">
      <PageIntro eyebrow={s.intro.eyebrow} title={s.intro.title}>
        <p>{s.intro.body}</p>
      </PageIntro>
      <div className="container-lg pb-20">
        {s.groups.map((group, index) => (
          <section key={group.title} className="grid gap-6 md:grid-cols-12 border-t py-10">
            <div className="md:col-span-4">
              <span className="font-display text-primary font-bold">0{index + 1}</span>
              <h2 className="mt-2 text-3xl font-bold">{group.title}</h2>
            </div>
            <dl className="md:col-span-8 grid sm:grid-cols-2 gap-6">
              {group.items.map((item) => (
                <div key={item.name}>
                  <dt className="font-display text-xl font-semibold">{item.name}</dt>
                  <dd className="mt-1 text-muted-foreground">{item.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <WaButton message={t.wa.general}>{t.common.askWhatsapp}</WaButton>
      </div>

      <PhotoPromo lang={lang} />
    </SiteLayout>
  );
}

/* ---------------- P4 · Colca ---------------- */
export function ColcaPage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const c = t.colca;

  return (
    <SiteLayout lang={lang} page="colca">
      <PageIntro eyebrow={c.intro.eyebrow} title={c.intro.title}>
        <p className="notice">{c.intro.notice}</p>
      </PageIntro>

      <ColcaHero lang={lang} />
      <ColcaPlaces lang={lang} />

      <section className="container-lg grid gap-10 md:grid-cols-2 pb-16">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">{c.condor.title}</h2>
          <p className="mt-4 text-muted-foreground">{c.condor.body}</p>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">{c.ticket.title}</h2>
          <p className="mt-4 text-muted-foreground">{c.ticket.body}</p>
          <a
            href="https://www.colcaperu.gob.pe/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow mt-3"
          >
            {c.ticket.link} <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-lg overflow-x-auto">
          <table className="table-data">
            <caption>{c.routes.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{c.routes.route}</th>
                <th scope="col">{c.routes.difficulty}</th>
                <th scope="col">{c.routes.duration}</th>
              </tr>
            </thead>
            <tbody>
              {c.routes.items.map((row) => (
                <tr key={row.route}>
                  <th scope="row" className="font-semibold">
                    {row.route}
                  </th>
                  <td>{row.difficulty}</td>
                  <td>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="notice mt-6">{c.routes.notice(formatDate(LAST_UPDATED, lang))}</p>
        </div>
      </section>
      <FinalCta lang={lang} />
    </SiteLayout>
  );
}

/* ---------------- P5 · Cómo llegar ---------------- */
export function GettingHerePage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const g = t.gettingHere;

  return (
    <SiteLayout lang={lang} page="gettingHere">
      <PageIntro eyebrow={g.intro.eyebrow} title={g.intro.title}>
        <p>{g.intro.body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            {t.common.openMaps}
          </a>
          <WaButton message={t.wa.general}>{t.common.bookWhatsapp}</WaButton>
        </div>
      </PageIntro>

      <ArrivalFeature lang={lang} />

      <section className="container-lg pb-16">
        <div className="overflow-x-auto">
          <table className="table-data">
            <caption>{g.buses.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{g.buses.company}</th>
                <th scope="col">{g.buses.departure}</th>
              </tr>
            </thead>
            <tbody>
              {BUSES.map((bus) => (
                <tr key={bus.company}>
                  <th scope="row" className="font-semibold">
                    {g.buses.names[bus.company]}
                  </th>
                  <td>{bus.times.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <DataNotice locale={lang} kind="buses" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-lg grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">{g.columns.puno.title}</h2>
            <p className="mt-3 text-muted-foreground">{g.columns.puno.body}</p>
            <div className="mt-4">
              <WaButton message={t.wa.puno}>{g.columns.puno.button}</WaButton>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{g.columns.local.title}</h2>
            <p className="mt-3 text-muted-foreground">{g.columns.local.body}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{g.columns.parking.title}</h2>
            <p className="mt-3 text-muted-foreground">{g.columns.parking.body}</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

/* ---------------- P6 · Reservar ---------------- */

export function BookPage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const b = t.book;

  return (
    <SiteLayout lang={lang} page="book">
      <PageIntro eyebrow={b.intro.eyebrow} title={b.intro.title}>
        <div className="flex flex-col items-start gap-4">
          <WaButton message={t.wa.general} large>
            WhatsApp {BUSINESS.phoneDisplay}
          </WaButton>
          <p className="text-base">
            {t.common.orCall} <PhoneLink />
          </p>
        </div>
      </PageIntro>

      <section className="container-lg pb-16">
        <ol className="grid gap-6 md:grid-cols-3">
          {b.steps.map((step, index) => (
            <li key={step} className="card-room">
              <span className="font-display text-5xl font-bold text-primary">{index + 1}</span>
              <p className="mt-3 text-lg">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-alt">
        <div className="container-lg grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Policies lang={lang} />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-3xl font-bold">{b.faqTitle}</h2>
            <div className="faq mt-4 border-t">
              {b.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PhotoPromo lang={lang} />
    </SiteLayout>
  );
}

export { GalleryPage } from "./media";
