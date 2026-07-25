import { describe, expect, it } from "vitest";
import { NAVIGATION, getNavByGroup } from "@config/navigation";

describe("navigation data integrity", () => {
  it("gives every internal URL a trailing slash", () => {
    for (const item of NAVIGATION) {
      expect(item.path.endsWith("/")).toBe(true);
    }
  });

  it("has no duplicate paths", () => {
    const paths = NAVIGATION.map((item) => item.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("filters items by group", () => {
    const desktop = getNavByGroup("desktop");
    const footer = getNavByGroup("footer");

    expect(desktop.length + footer.length).toBe(NAVIGATION.length);
    expect(desktop.every((item) => item.group === "desktop")).toBe(true);
    expect(footer.every((item) => item.group === "footer")).toBe(true);
  });

  it("includes a home entry", () => {
    expect(NAVIGATION.some((item) => item.path === "/")).toBe(true);
  });
});
