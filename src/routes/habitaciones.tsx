import { createFileRoute } from "@tanstack/react-router";
import { RoomsPage } from "@/components/site/pages";
import { pageHead } from "@/content/site-data";

export const Route = createFileRoute("/habitaciones")({
  head: () => pageHead("es", "rooms", "Habitaciones y tarifas | Cabanaconde Backpackers", "Habitaciones matrimonial, doble y simple con baño compartido en Cabanaconde. Consulta tarifas por WhatsApp."),
  component: () => <RoomsPage lang="es" />,
});
