import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/reservar")({
  head: () => pageHead("pt", "book"),
  component: () => <BookPage lang="pt" />,
});
