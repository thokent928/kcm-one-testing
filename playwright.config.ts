import { existsSync } from "node:fs";

import { defineConfig, devices, type Project } from "@playwright/test";

if (existsSync(".env")) {
  process.loadEnvFile();
}

type App = {
  baseURL: string;
  devices?: Record<string, string>;
  name: string;
};

const apps: App[] = [
  {
    baseURL: "https://localhost:9080",
    devices: { android: "Pixel 7" },
    name: "mykcm",
  },
  { baseURL: "https://localhost:9082", name: "gatekeeper" },
  {
    baseURL: "https://localhost:9084",
    devices: { android: "Pixel 7" },
    name: "kcm-mobile",
  },
];

const services = [
  "auth-api",
  "autoposter-api",
  "content-api",
  "partner-api",
  "profile-api",
  "services-api",
];

function appProjects({ baseURL, devices: appDevices, name }: App): Project[] {
  const use = {
    ...devices["Desktop Chrome"],
    baseURL,
    screenshot: "only-on-failure" as const,
  };
  return [
    {
      name: `${name}-setup`,
      testDir: `tests/${name}`,
      testMatch: /.*\.setup\.ts/,
      use,
    },
    {
      dependencies: [`${name}-setup`],
      name,
      testDir: `tests/${name}`,
      testMatch: /.*\.spec\.ts/,
      use: { ...use, storageState: `playwright/.auth/${name}.json` },
    },
    ...Object.entries(appDevices ?? {}).map(([suffix, device]) => ({
      dependencies: [`${name}-setup`],
      name: `${name}-${suffix}`,
      testDir: `tests/${name}`,
      testMatch: /.*\.spec\.ts/,
      use: {
        ...devices[device],
        baseURL,
        screenshot: "only-on-failure" as const,
        storageState: `playwright/.auth/${name}.json`,
      },
    })),
  ];
}

function apiProject(name: string): Project {
  return { dependencies: ["api-setup"], name, testDir: `tests/${name}` };
}

export default defineConfig({
  fullyParallel: true,
  projects: [
    ...apps.flatMap(appProjects),
    {
      name: "api-setup",
      testDir: "tests/auth-api",
      testMatch: /.*\.setup\.ts/,
    },
    ...services.map(apiProject),
  ],
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    ignoreHTTPSErrors: true,
    trace: "retain-on-failure",
  },
});
