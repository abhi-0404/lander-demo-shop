import { describe, expect, it } from "vitest";
import { renderWithFlags } from "../testUtils";
import { SignupForm } from "./SignupForm";

describe("SignupForm", () => {
  it("renders the one step form for the one-step variant", () => {
    const html = renderWithFlags(<SignupForm />, { signup_steps: { value: "one-step", enabled: true } });
    expect(html).toContain("signup-one");
  });

  it("renders the three step form for control", () => {
    const html = renderWithFlags(<SignupForm />, { signup_steps: { value: "three-step", enabled: true } });
    expect(html).toContain("signup-three");
  });
});
