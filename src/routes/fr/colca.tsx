import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/colca")({
  head: () => pageHead("fr", "colca"),
  component: () => <ColcaPage lang="fr" />,
});
