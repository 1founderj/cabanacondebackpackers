import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/en/book")({
  head: () => pageHead("en", "book", "Book and contact | Cabanaconde Backpackers", "Book on WhatsApp at +51 901 929 226. Policies and FAQ."),
  component: () => <BookPage lang="en" />,
});
