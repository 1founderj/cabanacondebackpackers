import { createFileRoute } from "@tanstack/react-router";
import { ColcaPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/colca")({
  head: () => pageHead("de", "colca"),
  component: () => <ColcaPage lang="de" />,
});
