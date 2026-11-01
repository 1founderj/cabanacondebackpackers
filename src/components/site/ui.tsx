import type { ReactNode } from "react";
import { BUSINESS, ROOMS, formatDate, LAST_UPDATED, waLink, type Lang, type RoomId } from "@/content/site-data";

export const ROOM_NAMES: Record<RoomId, Record<Lang, string>> = {
  matrimonial: { es: "Matrimonial", en: "Double bed room" },
  doble: { es: "Doble", en: "Twin room" },
  simple: { es: "Simple", en: "Single room" },
};

export function roomList(lang: Lang) {
  return ROOMS.map((r) => ({ ...r, name: ROOM_NAMES[r.id][lang] }));
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WaButton({
  message,
  children,
  variant = "btn",
  large,
}: {
  message: string;
  children: ReactNode;
  variant?: "btn" | "btn btn-inverse" | "btn btn-secondary";
  large?: boolean;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variant === "btn" ? "btn" : variant}${large ? " btn-lg" : ""}`}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

export function PhoneLink({ className = "font-semibold underline underline-offset-4" }: { className?: string }) {
  return (
    <a href={`tel:${BUSINESS.phoneE164}`} className={className}>
      {BUSINESS.phoneDisplay}
    </a>
  );
}

export function DataNotice({ lang, kind }: { lang: Lang; kind: "rates" | "buses" }) {
  const date = formatDate(LAST_UPDATED, lang);
  const text = {
    rates: {
      es: `Tarifas informadas por el hostal. Última actualización: ${date}. Confirma tu tarifa final y la disponibilidad por WhatsApp.`,
      en: `Rates provided by the hostel. Last updated: ${date}. Confirm your final rate and availability on WhatsApp.`,
    },
    buses: {
      es: `Horarios informados por el hostal. Última actualización: ${date}. Los horarios pueden cambiar: confirma con la empresa antes de viajar.`,
      en: `Schedules provided by the hostel. Last updated: ${date}. Times may change: confirm with the bus company before you travel.`,
    },
  };
  return <p className="notice">{text[kind][lang]}</p>;
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="container-lg pt-14 pb-10 md:pt-20 md:pb-14 reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl font-bold">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
    </header>
  );
}

/* Ilustración de montañas (gráfica, no fotografía). */
export function MountainArt() {
  return (
    <svg viewBox="0 0 400 520" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="520" fill="var(--ochre)" />
      <circle cx="270" cy="170" r="54" fill="var(--background)" opacity="0.85" />
      <path d="M0 300 L80 210 L140 260 L220 160 L300 250 L360 200 L400 240 V520 H0Z" fill="var(--primary)" opacity="0.75" />
      <path d="M0 360 L60 300 L130 350 L210 270 L290 340 L350 300 L400 330 V520 H0Z" fill="var(--primary-hover)" />
      <path d="M0 430 L90 370 L170 420 L260 360 L340 410 L400 380 V520 H0Z" fill="var(--night)" opacity="0.9" />
      <path d="M150 520 C 180 470, 200 450, 260 440" stroke="var(--ochre)" strokeWidth="3" fill="none" strokeDasharray="6 8" />
    </svg>
  );
}
