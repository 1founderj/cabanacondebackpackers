import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/fr/galerie")({
  head: () => pageHead("fr", "gallery"),
  component: () => <GalleryPage lang="fr" />,
});
