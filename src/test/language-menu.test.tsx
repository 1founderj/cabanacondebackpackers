import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// Link de TanStack Router necesita contexto de router; en un test de componente
// basta con un ancla equivalente que conserve href/hrefLang.
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    ...props
  }: {
    to: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

const { LanguageMenu } = await import("@/components/site/LanguageMenu");

async function openMenu(label: RegExp) {
  const trigger = screen.getAllByRole("button", { name: label })[0];
  expect(trigger).toBeDefined();
  fireEvent.keyDown(trigger!, { key: "Enter" });
  return trigger!;
}

describe("LanguageMenu", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("muestra el idioma actual en el botón", () => {
    render(<LanguageMenu locale="es" page="rooms" />);
    const trigger = screen.getAllByRole("button", { name: "Idioma: Español" })[0];
    expect(trigger).toHaveTextContent("Español");
  });

  it("se abre con el teclado y lista solo idiomas publicados", async () => {
    render(<LanguageMenu locale="es" page="rooms" />);
    await openMenu(/Idioma: Español/);

    const menu = await screen.findByRole("menu");
    const items = within(menu).getAllByRole("menuitem");
    const names = items.map((item) => item.getAttribute("aria-label"));

    expect(names).toEqual(["Español", "English"]);
    // El portugués existe en LOCALES pero aún no está traducido: no se ofrece.
    expect(names).not.toContain("Português");
  });

  it("enlaza a la misma página en el otro idioma", async () => {
    render(<LanguageMenu locale="es" page="rooms" />);
    await openMenu(/Idioma: Español/);

    const menu = await screen.findByRole("menu");
    const english = within(menu).getByRole("menuitem", { name: "English" });
    expect(english).toHaveAttribute("href", "/en/rooms");
    expect(english).toHaveAttribute("hrefLang", "en");
  });

  it("marca el idioma actual y no lo repite como enlace", async () => {
    render(<LanguageMenu locale="en" page="colca" />);
    await openMenu(/Language: English/);

    const menu = await screen.findByRole("menu");
    const current = within(menu).getByRole("menuitem", { name: "English" });
    const spanish = within(menu).getByRole("menuitem", { name: "Español" });

    expect(current).toHaveAttribute("aria-current", "true");
    expect(spanish).not.toHaveAttribute("aria-current");
    expect(spanish).toHaveAttribute("href", "/colca");
  });

  it("usa el idioma de la página para sus propios textos", async () => {
    render(<LanguageMenu locale="en" page="book" />);
    await openMenu(/Language: English/);

    const menu = await screen.findByRole("menu");
    expect(within(menu).getByText("Language")).toBeInTheDocument();
  });
});
