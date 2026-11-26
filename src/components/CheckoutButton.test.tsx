import { describe, expect, it } from "vitest";
import { renderWithFlags } from "../testUtils";
import { CheckoutButton } from "./CheckoutButton";

describe("CheckoutButton", () => {
  it("renders the winning copy for the get-everyones-times variant", () => {
    const html = renderWithFlags(<CheckoutButton />, {
      checkout_cta: { value: "get-everyones-times", enabled: true },
    });
    expect(html).toContain("cta-everyone");
  });

  it("renders the control copy otherwise", () => {
    const html = renderWithFlags(<CheckoutButton />, {
      checkout_cta: { value: "copy-invite", enabled: true },
    });
    expect(html).toContain("Copy invite link");
  });

  it("falls back to control when the flag is missing", () => {
    expect(renderWithFlags(<CheckoutButton />, {})).toContain("Copy invite link");
  });
});
