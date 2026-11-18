import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/como-llegar")({
  head: () => pageHead("es", "gettingHere"),
  component: () => <GettingHerePage lang="es" />,
});
