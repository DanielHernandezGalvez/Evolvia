import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: "http://localhost:4321" },
  webServer: {
    command: "npm run dev -- --host localhost",
    url: "http://localhost:4321",
    reuseExistingServer: false,
  },
});
