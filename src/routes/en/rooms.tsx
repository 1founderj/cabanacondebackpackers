import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/en/rooms")({
  head: () => pageHead("en", "rooms"),
  component: () => <RoomsPage lang="en" />,
});
