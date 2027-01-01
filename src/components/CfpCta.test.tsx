import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CfpCta from "@/components/CfpCta";

describe("CfpCta", () => {
  it("offers a notification while the CFP is not open yet", () => {
    render(<CfpCta status="soon" />);

    expect(screen.getByRole("button", { name: /Avísame cuando se abra el CFP/ })).toBeInTheDocument();
  });

  it("links to the Sessionize CFP when open", () => {
    render(<CfpCta status="open" />);

    expect(screen.getByRole("link", { name: /Postula tu charla/ })).toHaveAttribute(
      "href",
      "https://sessionize.com/devopsdays-santiago-2027/",
    );
  });

  it("shows a disabled button when closed", () => {
    render(<CfpCta status="closed" />);

    expect(screen.getByRole("button", { name: "CFP cerrado" })).toBeDisabled();
  });
});
