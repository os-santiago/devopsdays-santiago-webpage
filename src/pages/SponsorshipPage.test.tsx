import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import SponsorshipPage from "@/pages/SponsorshipPage";
import { event2027 } from "@/data/event";
import { renderWithRouter } from "@/test/test-utils";

const row = (label: string, index = 0) => screen.getAllByRole("row", { name: new RegExp(`^${label}`) })[index];
const cells = (tr: HTMLElement) => within(tr).getAllByRole("cell").map((cell) => cell.textContent);

describe("SponsorshipPage", () => {
  it("compares the three paid tiers with slots and CLP prices", () => {
    renderWithRouter(<SponsorshipPage />);

    expect(screen.getByRole("heading", { level: 1, name: /Niveles de Sponsorship/ })).toBeInTheDocument();
    const table = screen.getByRole("table", { name: /Comparación de beneficios/ });
    expect(within(within(table).getAllByRole("rowgroup")[0]).getAllByRole("columnheader").map((th) => th.textContent?.trim())).toEqual([
      "Beneficios",
      "💎 Platinum",
      "🥇 Gold",
      "🥈 Silver",
    ]);

    expect(cells(row("Cupos disponibles"))).toEqual(["3", "6", "4"]);
    expect(cells(row("Inversión regular"))).toEqual(["$8.000.000", "$5.000.000", "$3.000.000"]);
    expect(cells(row("Early Bird"))).toEqual(["$7.500.000", "$4.500.000", "$2.500.000"]);
  });

  it("groups benefits and marks included and excluded items accessibly", () => {
    renderWithRouter(<SponsorshipPage />);

    ["Visibilidad y networking", "Evento principal", "Pre-evento"].forEach((group) =>
      expect(screen.getByRole("columnheader", { name: group })).toBeInTheDocument(),
    );
    expect(cells(row("Dimensiones del stand"))).toEqual(["4 × 2 m", "3 × 2 m", "2 × 2 m"]);
    expect(cells(row("Entradas VIP"))).toEqual(["20", "10", "5"]);
    expect(cells(row("Sorteo en escenario principal"))).toEqual(["Incluido", "Incluido", "Incluido"]);
    expect(cells(row("Logo en lanyard"))).toEqual(["Incluido", "—No incluido", "—No incluido"]);
    // The same label appears in the main event and the pre-event.
    expect(cells(row("Charla en escenario central", 0))).toEqual(["25 min*", "—No incluido", "—No incluido"]);
    expect(cells(row("Charla en escenario central", 1))).toEqual(["25 min", "—No incluido", "—No incluido"]);
  });

  it("shows the pricing notes, the community tier and sponsor calls to action", () => {
    renderWithRouter(<SponsorshipPage />);

    expect(screen.getByText("Valores en pesos chilenos (CLP).")).toBeInTheDocument();
    expect(screen.getByText(/Early Bird sujeto a firma de contrato antes del 31 de enero de 2027/)).toBeInTheDocument();
    expect(screen.getByText(/Platinum puede elegir entre charla de 25 minutos o taller de 50 minutos/)).toBeInTheDocument();

    const community = within(screen.getByRole("region", { name: "Comunidades y Training" }));
    expect(community.getByText("6 espacios")).toBeInTheDocument();

    const ctas = screen.getAllByRole("link", { name: /Quiero ser sponsor/ });
    expect(ctas).toHaveLength(2);
    ctas.forEach((link) => expect(link).toHaveAttribute("href", event2027.sponsorFormUrl));
  });
});
