import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import SponsorCta from "@/components/SponsorCta";
import { renderWithRouter } from "@/test/test-utils";

describe("SponsorCta", () => {
  it("routes to the contact form with the sponsorship subject by default", () => {
    renderWithRouter(<SponsorCta />);

    const link = screen.getByRole("link", { name: /Quiero ser sponsor/ });
    expect(link).toHaveAttribute("href", "/contacto?asunto=Patrocinio");
    expect(link).not.toHaveAttribute("target");
  });

  it("opens an external sign-up form in a new tab", () => {
    renderWithRouter(<SponsorCta url="https://forms.example/sponsors" />);

    const link = screen.getByRole("link", { name: /Quiero ser sponsor/ });
    expect(link).toHaveAttribute("href", "https://forms.example/sponsors");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
