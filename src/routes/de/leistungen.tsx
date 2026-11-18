import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/leistungen")({
  head: () => pageHead("de", "services"),
  component: () => <ServicesPage lang="de" />,
});
