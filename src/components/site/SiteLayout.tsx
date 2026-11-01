import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BUSINESS, PATHS, WA_MESSAGES, waLink, type Lang, type PageKey } from "@/content/site-data";
import { PhoneLink, WhatsAppIcon } from "./ui";

const NAV: { key: PageKey; es: string; en: string }[] = [
  { key: "rooms", es: "Habitaciones", en: "Rooms" },
  { key: "services", es: "Servicios", en: "Services" },
  { key: "colca", es: "Colca", en: "Colca" },
  { key: "gettingHere", es: "Cómo llegar", en: "Getting here" },
];

export function SiteLayout({ lang, page, children }: { lang: Lang; page: PageKey; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const other: Lang = lang === "es" ? "en" : "es";
  const t = {
    skip: lang === "es" ? "Saltar al contenido" : "Skip to content",
    book: lang === "es" ? "Reservar por WhatsApp" : "Book on WhatsApp",
    menu: lang === "es" ? "Abrir menú" : "Open menu",
  };
  const wa = waLink(WA_MESSAGES.general[lang]);

  return (
    <div lang={lang} className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">{t.skip}</a>
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b">
        <div className="container-wide flex items-center justify-between gap-4" style={{ height: "var(--nav-height)" }}>
          <Link to={PATHS.home[lang]} className="flex flex-col leading-none min-h-[44px] justify-center">
            <span className="font-display font-bold text-lg md:text-xl tracking-tight">{BUSINESS.name}</span>
            <span className="text-[0.7rem] uppercase tracking-[0.18em] text-primary font-semibold mt-1">{BUSINESS.descriptor}</span>
          </Link>

          <nav aria-label={lang === "es" ? "Principal" : "Main"} className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <Link
                key={n.key}
                to={PATHS[n.key][lang]}
                className="text-sm font-medium hover:text-primary data-[status=active]:text-primary"
                activeProps={{ "aria-current": "page" }}
              >
                {n[lang]}
              </Link>
            ))}
            <LangSwitch lang={lang} other={other} page={page} />
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
              <WhatsAppIcon /> {t.book}
            </a>
          </nav>

          <div className="flex lg:hidden items-center gap-2">
            <LangSwitch lang={lang} other={other} page={page} />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label={t.menu}
                aria-expanded={open}
                className="inline-flex size-11 items-center justify-center rounded-full border"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background w-[85vw] max-w-sm">
                <SheetTitle className="font-display text-xl">{BUSINESS.name}</SheetTitle>
                <nav className="mt-8 flex flex-col">
                  {NAV.concat([{ key: "book", es: "Reservar y contacto", en: "Book & contact" }]).map((n) => (
                    <Link
                      key={n.key}
                      to={PATHS[n.key][lang]}
                      onClick={() => setOpen(false)}
                      className="font-display text-2xl font-semibold py-3 border-b min-h-[44px]"
                    >
                      {n[lang]}
                    </Link>
                  ))}
                </nav>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full">
                  <WhatsAppIcon /> {t.book}
                </a>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1 pb-20 lg:pb-0">{children}</main>

      <Footer lang={lang} />

      {/* Barra flotante móvil */}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden p-3 bg-background/95 backdrop-blur border-t">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn w-full">
          <WhatsAppIcon /> {t.book}
        </a>
      </div>
    </div>
  );
}

function LangSwitch({ lang, other, page }: { lang: Lang; other: Lang; page: PageKey }) {
  return (
    <div className="flex items-center text-sm font-semibold" aria-label={lang === "es" ? "Idioma" : "Language"} role="group">
      <span aria-current="true" className="px-2 py-2 text-foreground">{lang.toUpperCase()}</span>
      <span aria-hidden="true" className="text-muted-foreground">|</span>
      <Link to={PATHS[page][other]} hrefLang={other} lang={other} className="px-2 py-2 min-h-[44px] inline-flex items-center text-muted-foreground hover:text-primary">
        {other.toUpperCase()}
      </Link>
    </div>
  );
}

function Footer({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <footer className="section-dark">
      <div className="container-wide py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-bold">{BUSINESS.fullName}</p>
          <p className="mt-3 opacity-80">{BUSINESS.locality}</p>
          <p className="mt-1 opacity-80">{es ? "En la Plaza de Armas de Cabanaconde" : "On the Plaza de Armas of Cabanaconde"}</p>
        </div>
        <div>
          <p className="eyebrow">{es ? "Contacto" : "Contact"}</p>
          <p className="mt-3">
            WhatsApp / {es ? "Teléfono" : "Phone"}:<br />
            <PhoneLink className="font-semibold underline underline-offset-4 inline-block py-2" />
          </p>
          <p className="mt-2 text-sm opacity-80">Check-in {BUSINESS.checkIn} · Check-out {BUSINESS.checkOut}</p>
        </div>
        <nav aria-label={es ? "Pie de página" : "Footer"}>
          <p className="eyebrow">{es ? "Explora" : "Explore"}</p>
          <ul className="mt-3 space-y-1">
            {NAV.concat([{ key: "book", es: "Reservar", en: "Book" }]).map((n) => (
              <li key={n.key}>
                <Link to={PATHS[n.key][lang]} className="inline-block py-1.5 hover:text-ochre">{n[lang]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-wide pb-10 text-xs opacity-60">
        {es
          ? "Datos informados por el hostal. Tarifas y horarios pueden cambiar: confirma por WhatsApp."
          : "Information provided by the hostel. Rates and schedules may change: confirm on WhatsApp."}
      </div>
    </footer>
  );
}
