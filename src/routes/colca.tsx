import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/colca")({
  head: () => pageHead("es", "colca", "Colca y excursiones desde Cabanaconde | Cabanaconde Backpackers", "Planifica tu visita al Cañón del Colca: Cruz del Cóndor, rutas a Sangalle y Llahuar, boleto turístico."),
  component: () => <ColcaPage lang="es" />,
});
