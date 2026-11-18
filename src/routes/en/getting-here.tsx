import { createFileRoute } from "@tanstack/react-router";
import { GettingHerePage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/en/getting-here")({
  head: () => pageHead("en", "gettingHere"),
  component: () => <GettingHerePage lang="en" />,
});
