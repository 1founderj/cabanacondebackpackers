import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/quartos")({
  head: () => pageHead("pt", "rooms"),
  component: () => <RoomsPage lang="pt" />,
});
