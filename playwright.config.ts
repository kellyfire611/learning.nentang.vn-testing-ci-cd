import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4123",
    trace: "retain-on-failure",
  },
  webServer: {
    command: isCI
      ? "npx next start --hostname 127.0.0.1 --port 4123"
      : "npx next dev --hostname 127.0.0.1 --port 4123",
    url: "http://127.0.0.1:4123/login",
    reuseExistingServer: !isCI,
    timeout: 120000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});