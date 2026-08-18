import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/articles";

describe("formatDate", () => {
  it("formats a valid ISO date in pt-BR", () => {
    expect(formatDate("2026-08-07")).toMatch(/agosto/i);
    expect(formatDate("2026-08-07")).toContain("2026");
  });

  it("returns the original string when the date is invalid", () => {
    expect(formatDate("ainda-nao")).toBe("ainda-nao");
  });
});
