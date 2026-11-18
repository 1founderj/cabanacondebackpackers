import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/como-chegar")({
  head: () => pageHead("pt", "gettingHere"),
  component: () => <GettingHerePage lang="pt" />,
});
