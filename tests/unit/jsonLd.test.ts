import { describe, expect, it } from "vitest";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildArticleSchema,
  buildBreadcrumbSchema,
  serializeJsonLd,
} from "@lib/jsonLd";

describe("jsonLd builders", () => {
  it("builds a valid Organization schema", () => {
    const schema = buildOrganizationSchema();
    expect(schema["@type"]).toBe("Organization");
    expect(schema.url).toBe("https://winrummyindia.com");
  });

  it("builds a valid WebSite schema", () => {
    const schema = buildWebSiteSchema();
    expect(schema["@type"]).toBe("WebSite");
    expect(schema.inLanguage).toBe("en-IN");
  });

  it("builds a valid Article schema with a canonical URL", () => {
    const schema = buildArticleSchema({
      headline: "Test headline",
      description: "Test description",
      canonicalPath: "/updates/example/",
      datePublished: "2026-07-25",
      dateModified: "2026-07-25",
      authorName: "Test Author",
    });

    expect(schema["@type"]).toBe("Article");
    expect(schema.url).toBe("https://winrummyindia.com/updates/example/");
    expect(schema.author.name).toBe("Test Author");
  });

  it("builds a BreadcrumbList schema with sequential positions", () => {
    const schema = buildBreadcrumbSchema([
      { label: "Home", path: "/" },
      { label: "Win Rummy APK", path: "/win-rummy-apk/" },
    ]);

    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[0]?.position).toBe(1);
    expect(schema.itemListElement[1]?.position).toBe(2);
    expect(schema.itemListElement[1]?.item).toBe(
      "https://winrummyindia.com/win-rummy-apk/",
    );
  });

  it("serializes JSON-LD and escapes unsafe sequences", () => {
    const serialized = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
  });
});
