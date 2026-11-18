import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/services")({
  head: () => pageHead("fr", "services"),
  component: () => <ServicesPage lang="fr" />,
});
