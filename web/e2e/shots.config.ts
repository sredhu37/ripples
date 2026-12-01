import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: ".",
  testMatch: /shots\.tmp\.spec\.ts/,
  timeout: 180_000,
  workers: 1,
  use: { baseURL: "http://localhost:4811/", actionTimeout: 15_000 },
});
