import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/comment-venir")({
  head: () => pageHead("fr", "gettingHere"),
  component: () => <GettingHerePage lang="fr" />,
});
