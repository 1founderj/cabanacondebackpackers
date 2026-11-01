import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/colca")({
  head: () => pageHead("en", "colca", "Colca Canyon trips from Cabanaconde | Cabanaconde Backpackers", "Plan your Colca Canyon visit: Cruz del Cóndor, routes to Sangalle and Llahuar, tourist ticket."),
  component: () => <ColcaPage lang="en" />,
});
