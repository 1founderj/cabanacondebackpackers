import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/servicos")({
  head: () => pageHead("pt", "services"),
  component: () => <ServicesPage lang="pt" />,
});
