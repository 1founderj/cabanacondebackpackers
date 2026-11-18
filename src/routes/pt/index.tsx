import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/")({
  head: () => pageHead("pt", "home"),
  component: () => <HomePage lang="pt" />,
});
