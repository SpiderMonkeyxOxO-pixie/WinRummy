import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
  },
  resolve: {
    alias: {
      "@components": "/src/components",
      "@config": "/src/config",
      "@data": "/src/data",
      "@layouts": "/src/layouts",
      "@lib": "/src/lib",
      "@styles": "/src/styles",
      "@app-types": "/src/types",
    },
  },
});
