import { describe, expect, it } from "vitest";
import { getCanonicalUrl } from "@lib/canonical";

describe("getCanonicalUrl", () => {
  it("builds a canonical URL for the homepage", () => {
    expect(getCanonicalUrl("/")).toBe("https://winrummyindia.com/");
  });

  it("builds a canonical URL for a nested path", () => {
    expect(getCanonicalUrl("/win-rummy-apk/")).toBe(
      "https://winrummyindia.com/win-rummy-apk/",
    );
  });

  it("normalizes a path missing a trailing slash", () => {
    expect(getCanonicalUrl("/win-rummy-apk")).toBe(
      "https://winrummyindia.com/win-rummy-apk/",
    );
  });

  it("throws for a path that does not start with a slash", () => {
    // @ts-expect-error intentional invalid input for runtime check
    expect(() => getCanonicalUrl("win-rummy-apk/")).toThrow();
  });
});
