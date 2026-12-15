import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/en/gallery")({
  head: () => pageHead("en", "gallery"),
  component: () => <GalleryPage lang="en" />,
});
