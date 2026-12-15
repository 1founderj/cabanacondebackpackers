import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/galerie")({
  head: () => pageHead("de", "gallery"),
  component: () => <GalleryPage lang="de" />,
});
