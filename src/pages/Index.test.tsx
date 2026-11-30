import { afterEach, describe, expect, it } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import Index from "@/pages/Index";
import { renderWithRouter } from "@/test/test-utils";
import { event2027 } from "@/data/event";

const originalCfp = event2027.cfp;

afterEach(() => {
  event2027.cfp = originalCfp;
  event2027.ticketsVisible = false;
});

describe("Index", () => {
  it("renders the home sections in promotional order", () => {
    renderWithRouter(<Index />);

    const order = [
      /DevOpsDays Santiago 2027/,
      /Mundo Santiago/,
      /Revive la Misión 2026/,
      /Cómo se juega/,
      /Inserta tu charla/,
      /Sé aliado de DevOpsDays Land/,
      /Preguntas frecuentes/,
    ].map((name) => screen.getByRole("heading", { name }));

    order.slice(1).forEach((heading, i) =>
      expect(order[i].compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),
    );
    expect(screen.queryByRole("heading", { name: /Desbloquea tu entrada gratis/ })).not.toBeInTheDocument();
  });

  it("brings the tickets section back when tickets are made visible", () => {
    event2027.ticketsVisible = true;
    renderWithRouter(<Index />);

    expect(screen.getByRole("heading", { name: /Desbloquea tu entrada gratis/ })).toBeInTheDocument();
  });

  it("embeds the 2026 recap without tracking cookies and links to the channel", () => {
    renderWithRouter(<Index />);

    const video = screen.getByTitle("Video resumen DevOpsDays Santiago 2026");
    expect(video).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/a69mWcLuZEs");
    expect(video).toHaveAttribute("loading", "lazy");
    expect(screen.getByRole("link", { name: /Ver más videos en YouTube/ })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@DevOpsDaysSantiago",
    );
    expect(screen.getByRole("link", { name: "Visita el sitio 2026" })).toHaveAttribute("href", "/2026/");
  });

  it("answers FAQs without inventing unconfirmed details", () => {
    renderWithRouter(<Index />);

    expect(screen.getByText("¿La entrada es realmente gratis?")).toBeInTheDocument();
    expect(screen.getAllByText("Pronto lo confirmaremos.").length).toBeGreaterThanOrEqual(4);
    expect(screen.getByRole("link", { name: "niveles de patrocinio" })).toHaveAttribute("href", "/patrocinio");
  });

  it.each(["open", "soon", "closed"] as const)("shows the talk FAQ for CFP status %s", (status) => {
    event2027.cfp = status;
    renderWithRouter(<Index />);

    const question = screen.getByText("¿Cómo puedo dar una charla?");
    fireEvent.click(question);
    const answer = within(question.closest("details")!);

    if (status === "open") {
      expect(answer.getByText(/El Call for Papers está abierto/)).toBeVisible();
      expect(answer.getByRole("link", { name: "Postula tu charla" })).toHaveAttribute("href", event2027.cfpUrl);
    } else {
      expect(answer.getByText(/Muy pronto anunciaremos su apertura/)).toBeVisible();
      expect(answer.getByRole("link", { name: "Call for Papers" })).toHaveAttribute("href", "#cfp");
    }
  });
});
