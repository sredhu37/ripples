/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The API (`../server/`) runs on port 8080 in dev. In production it serves the built app itself.
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {
    proxy: { "/api": "http://localhost:8080" },
    // kit.test.ts compares web/src/kit with the design kit it was copied from.
    fs: { allow: [".", "../docs/design-kit"] },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    // Vitest blanks CSS files; kit.test.ts needs the real text of the kit tokens and font faces.
    css: { include: [/src\/kit\/.*\.css/, /design-kit\/tokens\/tokens\.css/] },
  },
});
