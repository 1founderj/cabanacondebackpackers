import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/")({
  head: () => pageHead("es", "home", "Cabanaconde Backpackers | Hostal en la Plaza de Armas, Colca", "Hostal en la Plaza de Armas de Cabanaconde. Desayuno incluido, mochilas gratis y transporte a Cruz del Cóndor. Reserva por WhatsApp."),
  component: () => <HomePage lang="es" />,
});
