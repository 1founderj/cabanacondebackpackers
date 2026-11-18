import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/chambres")({
  head: () => pageHead("fr", "rooms"),
  component: () => <RoomsPage lang="fr" />,
});
