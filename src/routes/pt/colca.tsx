import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/colca")({
  head: () => pageHead("pt", "colca"),
  component: () => <ColcaPage lang="pt" />,
});
