import { describe, expect, it } from "vitest";
import { formatDisplayDate, isValidIsoDate } from "@lib/dates";

describe("formatDisplayDate", () => {
  it("formats an ISO date into a readable en-IN date", () => {
    expect(formatDisplayDate("2026-07-25")).toBe("25 July 2026");
  });

  it("throws on an invalid date", () => {
    expect(() => formatDisplayDate("not-a-date")).toThrow();
  });
});

describe("isValidIsoDate", () => {
  it("accepts a well-formed ISO date", () => {
    expect(isValidIsoDate("2026-07-25")).toBe(true);
  });

  it("rejects a malformed date string", () => {
    expect(isValidIsoDate("25-07-2026")).toBe(false);
  });

  it("rejects a non-existent calendar date", () => {
    expect(isValidIsoDate("2026-02-30")).toBe(false);
  });
});
