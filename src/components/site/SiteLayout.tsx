import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getDict } from "@/content/i18n";
import { BUSINESS, PATHS, waLink, type Locale, type PageKey } from "@/content/site-data";
import { LanguageMenu } from "./LanguageMenu";
import { PhoneLink, WhatsAppIcon } from "./ui";

/** Páginas del menú principal; la etiqueta visible sale de t.nav. */
const NAV: PageKey[] = ["rooms", "services", "colca", "gettingHere", "gallery"];
const NAV_WITH_BOOK: PageKey[] = [...NAV, "book"];

export function SiteLayout({
  lang,
  page,
  children,
}: {
  lang: Locale;
  page: PageKey;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const t = getDict(lang);
  const wa = waLink(t.wa.general);

  return (
    <div lang={lang} className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">
        {t.layout.skip}
      </a>
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b">
        <div
          className="container-wide flex items-center justify-between gap-4"
          style={{ height: "var(--nav-height)" }}
        >
          <Link
            to={PATHS.home[lang]}
            className="site-brand flex min-w-0 flex-col leading-none min-h-[44px] justify-center"
          >
            <span className="site-brand-name font-display font-bold text-lg md:text-xl tracking-tight">
              {BUSINESS.name}
            </span>
            <span className="text-[0.7rem] uppercase tracking-[0.18em] text-primary font-semibold mt-1">
              {BUSINESS.descriptor}
            </span>
          </Link>

          <nav aria-label={t.nav.main} className="hidden xl:flex items-center gap-5">
            {NAV.map((key) => (
              <Link
                key={key}
                to={PATHS[key][lang]}
                className="text-sm font-medium hover:text-primary data-[status=active]:text-primary"
                activeProps={{ "aria-current": "page" }}
              >
                {t.nav[key]}
              </Link>
            ))}
            <LanguageMenu locale={lang} page={page} />
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
              <WhatsAppIcon /> {t.common.bookWhatsapp}
            </a>
          </nav>

          <div className="flex xl:hidden items-center gap-2">
            <LanguageMenu locale={lang} page={page} />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label={t.layout.openMenu}
                aria-expanded={open}
                className="inline-flex size-11 items-center justify-center rounded-full border"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background w-[85vw] max-w-sm">
                <SheetTitle className="font-display text-xl">{BUSINESS.name}</SheetTitle>
                <nav className="mt-8 flex flex-col">
                  {NAV_WITH_BOOK.map((key) => (
                    <Link
                      key={key}
                      to={PATHS[key][lang]}
                      onClick={() => setOpen(false)}
                      className="font-display text-2xl font-semibold py-3 border-b min-h-[44px]"
                    >
                      {t.nav[key]}
                    </Link>
                  ))}
                </nav>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full">
                  <WhatsAppIcon /> {t.common.bookWhatsapp}
                </a>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1 pb-20 lg:pb-0">
        {children}
      </main>

      <Footer lang={lang} />

      {/* Barra flotante móvil */}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden p-3 bg-background/95 backdrop-blur border-t">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn w-full">
          <WhatsAppIcon /> {t.common.bookWhatsapp}
        </a>
      </div>
    </div>
  );
}

function Footer({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <footer className="section-dark pb-[4.75rem] lg:pb-0">
      <div className="container-wide py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-bold">{BUSINESS.fullName}</p>
          <p className="mt-3 opacity-80">{BUSINESS.locality}</p>
          <p className="mt-1 opacity-80">{t.layout.onPlaza}</p>
        </div>
        <div>
          <p className="eyebrow">{t.layout.contact}</p>
          <p className="mt-3">
            {t.layout.whatsappPhone}
            <br />
            <PhoneLink className="font-semibold underline underline-offset-4 inline-block py-2" />
          </p>
          <p className="mt-2 text-sm opacity-80">
            {t.layout.checkInOut(BUSINESS.checkIn, BUSINESS.checkOut)}
          </p>
        </div>
        <nav aria-label={t.nav.footer}>
          <p className="eyebrow">{t.layout.explore}</p>
          <ul className="mt-3 space-y-1">
            {NAV_WITH_BOOK.map((key) => (
              <li key={key}>
                <Link to={PATHS[key][lang]} className="inline-block py-1.5 hover:text-ochre">
                  {key === "book" ? t.nav.bookShort : t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-wide pb-10 text-xs opacity-60">{t.layout.disclaimer}</div>
    </footer>
  );
}
