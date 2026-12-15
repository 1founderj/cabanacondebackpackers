import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getDict, localeLinks } from "@/content/i18n";
import type { Locale } from "@/content/locale";
import type { PageKey } from "@/content/site-data";
import { cn } from "@/lib/utils";

/**
 * Selector de idioma: botón con menú desplegable accesible (Radix).
 *
 * - Solo lista los idiomas publicados (`PUBLIC_LOCALES`), así el portugués no
 *   aparece hasta que el traductor termine.
 * - Cada opción navega a la MISMA página en el otro idioma (`localeLinks`).
 * - Teclado completo: Enter/Espacio abre, flechas navegan, Esc cierra y
 *   devuelve el foco al botón.
 */
export function LanguageMenu({
  locale,
  page,
  align = "end",
  className,
}: {
  locale: Locale;
  page: PageKey;
  align?: "start" | "end";
  className?: string;
}) {
  const t = getDict(locale);
  const options = localeLinks(page, locale);

  // Con un único idioma publicado no hay nada que elegir.
  if (options.length < 2) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${t.nav.language}: ${t.label}`}
          className={cn(
            "language-menu__button group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border/80",
            "bg-card/50 px-3 text-sm font-semibold text-foreground/90",
            "transition-[background-color,border-color,box-shadow,transform] duration-200",
            "hover:-translate-y-px hover:border-primary/40 hover:bg-card hover:text-foreground",
            "data-[state=open]:border-primary/50 data-[state=open]:bg-card",
            className,
          )}
        >
          <Globe
            aria-hidden="true"
            className="size-4 text-primary transition-transform duration-300 group-data-[state=open]:rotate-[18deg]"
          />
          <span lang={locale} className="language-menu__label hidden sm:inline">
            {t.label}
          </span>
          {/* En móvil, solo la sigla para no empujar el menú. */}
          <span aria-hidden="true" className="language-menu__label sm:hidden">
            {t.shortLabel}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="language-menu__chevron size-3.5 opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        sideOffset={10}
        className={cn(
          "min-w-[14rem] rounded-2xl border-border bg-popover/95 p-1.5",
          "shadow-[0_18px_40px_-12px_oklch(0.19_0.012_70/0.28)] backdrop-blur-md",
        )}
      >
        <DropdownMenuLabel className="px-3 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t.nav.language}
        </DropdownMenuLabel>

        {options.map((option) => (
          <DropdownMenuItem
            key={option.locale}
            asChild
            className={cn(
              "cursor-pointer gap-3 rounded-xl px-2.5 py-2 outline-none",
              "focus:bg-secondary focus:text-foreground",
              option.isCurrent && "bg-secondary/60",
            )}
          >
            <Link
              to={option.href}
              hrefLang={option.locale}
              lang={option.locale}
              aria-current={option.isCurrent ? "true" : undefined}
              aria-label={option.name}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-md text-[0.62rem] font-bold uppercase tracking-wider",
                  option.isCurrent
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground",
                )}
              >
                {option.label}
              </span>
              <span className="text-sm font-semibold leading-tight">{option.name}</span>
              {option.isCurrent && (
                <Check aria-hidden="true" className="ml-auto size-4 text-primary" />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
