import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3418";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  forbidOnly: !!process.env.CI,
  use: { baseURL, reducedMotion: "reduce", trace: "retain-on-failure" },
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3418",
    url: baseURL,
    timeout: 60000,
  },
});
