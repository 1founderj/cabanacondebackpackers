import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/como-llegar")({
  head: () => pageHead("es", "gettingHere", "Cómo llegar y buses | Cabanaconde Backpackers", "Ubicación en la Plaza de Armas de Cabanaconde y horarios de buses desde Arequipa."),
  component: () => <GettingHerePage lang="es" />,
});
