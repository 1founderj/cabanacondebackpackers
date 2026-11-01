import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/rooms")({
  head: () => pageHead("en", "rooms", "Rooms and rates | Cabanaconde Backpackers", "Double bed, twin and single rooms with shared bathroom in Cabanaconde. Ask for rates on WhatsApp."),
  component: () => <RoomsPage lang="en" />,
});
