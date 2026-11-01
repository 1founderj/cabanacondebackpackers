import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/getting-here")({
  head: () => pageHead("en", "gettingHere", "Getting here and buses | Cabanaconde Backpackers", "Location on Cabanaconde's Plaza de Armas and bus times from Arequipa."),
  component: () => <GettingHerePage lang="en" />,
});
