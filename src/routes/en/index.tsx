import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("en", "home", "Cabanaconde Backpackers | Hostel on the Plaza de Armas, Colca", "Hostel on Cabanaconde's Plaza de Armas. Breakfast included, free backpack storage, transport to Cruz del Cóndor. Book on WhatsApp."),
  component: () => <HomePage lang="en" />,
});
