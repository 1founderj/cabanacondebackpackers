import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/habitaciones")({
  head: () => pageHead("es", "rooms"),
  component: () => <RoomsPage lang="es" />,
});
