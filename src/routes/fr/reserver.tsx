import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/reserver")({
  head: () => pageHead("fr", "book"),
  component: () => <BookPage lang="fr" />,
});
