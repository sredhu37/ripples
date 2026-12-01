import base from "./playwright.config";
import { defineConfig } from "@playwright/test";
const PORT = 4791;
export default defineConfig({
  ...base,
  testMatch: /shots\.tmp\.spec\.ts/,
  workers: 1,
  use: {
    baseURL: `http://localhost:${PORT}/`,
    viewport: { width: 1194, height: 834 },
    video: "off",
    launchOptions: { slowMo: 0 },
  },
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
    timeout: 240000,
    cwd: "..",
  },
});
