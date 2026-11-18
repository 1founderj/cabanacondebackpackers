import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/de/anreise")({
  head: () => pageHead("de", "gettingHere"),
  component: () => <GettingHerePage lang="de" />,
});
