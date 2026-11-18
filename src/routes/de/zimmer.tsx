import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/zimmer")({
  head: () => pageHead("de", "rooms"),
  component: () => <RoomsPage lang="de" />,
});
