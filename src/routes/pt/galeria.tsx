import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/pt/galeria")({
  head: () => pageHead("pt", "gallery"),
  component: () => <GalleryPage lang="pt" />,
});
