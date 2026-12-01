import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: ".",
  testMatch: "shots.spec.ts",
  timeout: 240_000,
  workers: 1,
  reporter: "list",
  use: { baseURL: "http://localhost:4781/", viewport: { width: 1194, height: 834 } },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: {
    command: "npm run preview -- --port 4781 --strictPort",
    url: "http://localhost:4781/",
    reuseExistingServer: false,
    timeout: 60000,
    cwd: "..",
  },
});
