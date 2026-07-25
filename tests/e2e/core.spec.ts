import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads and shows exactly one H1", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Win Rummy India/);
    await expect(page.locator("h1")).toHaveCount(1);
  });

  test("shows the independence disclosure", async ({ page }) => {
    await page.goto("/");
    await expect(
      page
        .getByText(
          "Independent information website — not the official Win Rummy platform.",
        )
        .first(),
    ).toBeVisible();
  });

  test("has a correct canonical tag", async ({ page }) => {
    await page.goto("/");
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", "https://winrummyindia.com/");
    await expect(canonical).toHaveCount(1);
  });

  test("has no horizontal overflow at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});

test.describe("APK page", () => {
  test("loads and includes the real APK URL in the anchor", async ({ page }) => {
    await page.goto("/win-rummy-apk/");
    await expect(page.locator("h1")).toHaveText(
      "Win Rummy APK Information for Android Users",
    );

    const apkLink = page.locator("a.apk-download-button").first();
    const href = await apkLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).not.toContain("REPLACE_WITH");
    expect(href).toMatch(/^https:\/\//);
  });

  test("has correct rel attributes for a non-affiliate link", async ({ page }) => {
    await page.goto("/win-rummy-apk/");
    const apkLink = page.locator("a.apk-download-button").first();
    const rel = await apkLink.getAttribute("rel");
    expect(rel).toContain("nofollow");
    expect(rel).toContain("noopener");
    expect(rel).toContain("noreferrer");
    expect(apkLink).toHaveAttribute("target", "_blank");
  });

  test("remains indexable", async ({ page }) => {
    await page.goto("/win-rummy-apk/");
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute("content", "index, follow");
  });

  test("built output never contains the REPLACE_WITH placeholder", async ({
    request,
  }) => {
    for (const path of ["/", "/win-rummy-apk/", "/win-rummy-download/"]) {
      const response = await request.get(path);
      const body = await response.text();
      expect(body).not.toContain("REPLACE_WITH_REAL_APK_URL");
      expect(body).not.toContain("REPLACE_WITH");
    }
  });
});

test.describe("Mobile navigation", () => {
  test("opens and closes the menu", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    const toggle = page.locator("#nav-toggle");
    const nav = page.locator("#site-nav");

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toHaveClass(/is-open/);

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("Internal links", () => {
  const corePages = [
    "/",
    "/win-rummy-app/",
    "/win-rummy-apk/",
    "/win-rummy-review/",
    "/win-rummy-download/",
    "/win-rummy-login/",
    "/win-rummy-official-website/",
    "/win-rummy-games/",
    "/win-rummy-legal-india/",
    "/win-rummy-safety/",
  ];

  for (const path of corePages) {
    test(`no broken internal links on ${path}`, async ({ page, request }) => {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href^='/']", (anchors) =>
        anchors.map((a) => a.getAttribute("href") ?? ""),
      );

      const uniqueHrefs = [...new Set(hrefs)].filter((href) => href.length > 0);

      for (const href of uniqueHrefs) {
        const response = await request.get(href);
        expect(response.ok(), `${href} should resolve on ${path}`).toBe(true);
      }
    });
  }
});
