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

function appProjects({ baseURL, devices: appDevices, name }: App): Project[] {
  const use = { ...devices["Desktop Chrome"], baseURL };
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
        storageState: `playwright/.auth/${name}.json`,
      },
    })),
  ];
}

export default defineConfig({
  fullyParallel: true,
  projects: apps.flatMap(appProjects),
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    ignoreHTTPSErrors: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
