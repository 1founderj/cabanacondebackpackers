import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/services")({
  head: () => pageHead("en", "services", "Services | Cabanaconde Backpackers", "Breakfast, hot water, Wi-Fi, free backpack storage and shower for trekkers, transport to Cruz del Cóndor."),
  component: () => <ServicesPage lang="en" />,
});
