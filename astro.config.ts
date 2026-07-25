import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://winrummyindia.com",
  output: "static",
  integrations: [sitemap()],
  trailingSlash: "always",
  build: {
    format: "directory",
  },
});
