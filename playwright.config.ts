import {PlaywrightTestConfig, devices} from '@playwright/test';
import * as os from 'node:os';


const config: PlaywrightTestConfig = {
  testMatch: ["tests/e2e/**/*.test.ts"],
  use: {
    headless: !!process.env.CI,
    screenshot: "on",
    video: "retain-on-failure",
  },
  retries: 0,
  reporter: [
    ["list"],
    [
      "allure-playwright",
      {
        resultsDir: "allure-results",
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          node_version: process.version,
      },
    },
    ],
  ],

  projects: [
    {
      name: "e2e",
      testDir: "tests/e2e",
      use: {
        ...devices["Desktop Chrome"],
      }

    }]

  }

export default config;  