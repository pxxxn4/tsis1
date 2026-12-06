import { defineConfig } from "@playwright/test";
import fs from "node:fs";

fs.mkdirSync("docs/evidence", { recursive: true });
const runId = process.env.TEST_RUN_ID || new Date().toISOString().replaceAll(":", "-");
fs.mkdirSync("test-results/archive", { recursive: true });

export default defineConfig({
  testDir: "./tests",
  testMatch: "site.spec.js",
  fullyParallel: false,
  workers: 2,
  timeout: 30000,
  expect: { timeout: 7000 },
  reporter: [
    ["list"],
    ["json", { outputFile: "test-results/playwright-results.json" }],
    ["json", { outputFile: `test-results/archive/playwright-${runId}.json` }],
    ["html", { outputFolder: "playwright-report", open: "never" }]
  ],
  use: {
    baseURL: "http://127.0.0.1:4173",
    viewport: { width: 1440, height: 1000 },
    locale: "en-US",
    colorScheme: "dark",
    actionTimeout: 10000,
    navigationTimeout: 15000,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } }
  ],
  webServer: {
    command: "python3 -m http.server 4173 --bind 127.0.0.1",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
    stdout: "ignore",
    stderr: "pipe",
    timeout: 15000
  }
});
