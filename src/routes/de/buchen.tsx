import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/buchen")({
  head: () => pageHead("de", "book"),
  component: () => <BookPage lang="de" />,
});
