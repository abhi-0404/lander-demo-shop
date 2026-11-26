import { describe, expect, it } from "vitest";
import { renderWithFlags } from "../testUtils";
import { Maintenance } from "./Maintenance";

describe("Maintenance", () => {
  it("shows the banner when the kill switch is on", () => {
    const html = renderWithFlags(<Maintenance />, { maintenance_mode: { value: null, enabled: true } });
    expect(html).toContain("down for maintenance");
  });

  it("renders nothing when the kill switch is off", () => {
    const html = renderWithFlags(<Maintenance />, { maintenance_mode: { value: null, enabled: false } });
    expect(html).toBe("");
  });
});
