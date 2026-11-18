import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/colca")({
  head: () => pageHead("es", "colca"),
  component: () => <ColcaPage lang="es" />,
});
