import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/servicios")({
  head: () => pageHead("es", "services", "Servicios | Cabanaconde Backpackers", "Desayuno, agua caliente, Wi-Fi, mochilas y ducha gratis para trekkers, transporte a Cruz del Cóndor."),
  component: () => <ServicesPage lang="es" />,
});
