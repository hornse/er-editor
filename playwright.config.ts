import { defineConfig, devices } from "@playwright/test";

const PORT = 4179;

// Geprüft wird die gebaute Seite, also das, was später ausgeliefert wird.
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.ts",
  outputDir: "./scratch/playwright",
  forbidOnly: true,
  fullyParallel: true,
  workers: 4,
  expect: { timeout: 2500 },
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1180, height: 820 }
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1180, height: 820 }, hasTouch: true }
    },
    {
      // Echte Fingergesten lassen sich nur über das Chromium-Protokoll auslösen.
      name: "webkit",
      use: { ...devices["Desktop Safari"], viewport: { width: 1180, height: 820 } },
      grepInvert: /@finger/
    }
  ],
  webServer: {
    command: `npm run build:playground && npx vite preview --config vite.playground.config.ts --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false
  }
});
