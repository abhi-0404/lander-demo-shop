import { describe, expect, it } from "vitest";
import { renderWithFlags } from "../testUtils";
import { PricingBanner } from "./PricingBanner";

describe("PricingBanner", () => {
  it("shows the banner for the savings-banner variant", () => {
    const html = renderWithFlags(<PricingBanner />, {
      pricing_banner: { value: "savings-banner", enabled: true },
    });
    expect(html).toContain("Save 20 percent");
  });

  it("shows nothing for control", () => {
    const html = renderWithFlags(<PricingBanner />, {
      pricing_banner: { value: "no-banner", enabled: true },
    });
    expect(html).toBe("");
  });
});
