import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages";
import { pageHead } from "@/content/i18n";

export const Route = createFileRoute("/en/services")({
  head: () => pageHead("en", "services"),
  component: () => <ServicesPage lang="en" />,
});
