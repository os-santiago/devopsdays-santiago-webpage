import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import SponsorCta from "@/components/SponsorCta";
import { renderWithRouter } from "@/test/test-utils";

describe("SponsorCta", () => {
  it("routes to the contact form with the sponsorship subject for an internal URL", () => {
    renderWithRouter(<SponsorCta url="/contacto?asunto=Patrocinio" />);

    const link = screen.getByRole("link", { name: /Quiero ser sponsor/ });
    expect(link).toHaveAttribute("href", "/contacto?asunto=Patrocinio");
    expect(link).not.toHaveAttribute("target");
  });

  it("opens an external sign-up form in a new tab", () => {
    renderWithRouter(<SponsorCta />);

    const link = screen.getByRole("link", { name: /Quiero ser sponsor/ });
    expect(link).toHaveAttribute("href", "https://forms.gle/b58MiLyR97bMLwM47");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
