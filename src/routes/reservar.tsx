import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/reservar")({
  head: () => pageHead("es", "book", "Reservar y contacto | Cabanaconde Backpackers", "Reserva por WhatsApp al +51 901 929 226. Políticas y preguntas frecuentes."),
  component: () => <BookPage lang="es" />,
});
