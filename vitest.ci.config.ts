import { defineConfig } from "vitest/config";

/**
 * Unit + integration tests in one run, so CI (and Espresso Fleet) gets a single
 * JUnit report. Integration tests launch Playwright Chromium against local
 * http servers: run `npx playwright install chromium` first.
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    testTimeout: 120_000,
    hookTimeout: 120_000,
  },
});
