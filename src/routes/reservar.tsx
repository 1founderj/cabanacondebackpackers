import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/reservar")({
  head: () => pageHead("es", "book"),
  component: () => <BookPage lang="es" />,
});
