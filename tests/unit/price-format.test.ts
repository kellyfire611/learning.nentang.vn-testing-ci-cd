import { describe, expect, it } from "vitest";

import { formatCurrency } from "@/lib/format";

describe("formatCurrency", () => {
  it("formats positive values in VND", () => {
    expect(formatCurrency(1000)).toBe("1.000 ₫");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("0 ₫");
  });

  it("formats negative values consistently", () => {
    expect(formatCurrency(-5000)).toBe("-5.000 ₫");
  });
});