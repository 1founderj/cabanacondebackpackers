import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/en/colca")({
  head: () => pageHead("en", "colca"),
  component: () => <ColcaPage lang="en" />,
});
