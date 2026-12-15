import { readFileSync } from "node:fs";

import {
  test as base,
  type APIRequestContext,
  type PlaywrightWorkerArgs,
} from "@playwright/test";

// Keep the trailing slash, and use request paths without a leading one:
// "/ping" would resolve to the host root and drop the API prefix.
const services = {
  auth: "http://localhost:9680/api/v1/",
  autoposter: "http://localhost:9683/api/v1/",
  content: "http://localhost:9682/api/v1/",
  partner: "http://localhost:9685/api/v1/",
  profile: "http://localhost:9681/api/v1/",
  services: "https://localhost:9684/api/",
};

export type Clients = Record<keyof typeof services, APIRequestContext>;

// Written once per run by the api-setup project (tests/auth-api/auth.setup.ts).
// auth-api's default login limit is 10 per IP per minute, so log in once.
export const sessionFile = "playwright/.auth/api.json";

export type Session = {
  token: string;
  userId: number;
};

async function newClients(
  playwright: PlaywrightWorkerArgs["playwright"],
  extraHTTPHeaders: Record<string, string> = {}
): Promise<Clients> {
  const client = (baseURL: string) =>
    playwright.request.newContext({
      baseURL,
      extraHTTPHeaders,
      ignoreHTTPSErrors: true,
    });

  return {
    auth: await client(services.auth),
    autoposter: await client(services.autoposter),
    content: await client(services.content),
    partner: await client(services.partner),
    profile: await client(services.profile),
    services: await client(services.services),
  };
}

async function disposeClients(clients: Clients): Promise<void> {
  await Promise.all(Object.values(clients).map((client) => client.dispose()));
}

export const test = base.extend<
  { api: Clients; authedApi: Clients },
  { session: Session }
>({
  api: async ({ playwright }, use) => {
    const clients = await newClients(playwright);
    await use(clients);
    await disposeClients(clients);
  },

  authedApi: async ({ playwright, session }, use) => {
    const clients = await newClients(playwright, {
      Authorization: `Bearer ${session.token}`,
    });
    await use(clients);
    await disposeClients(clients);
  },

  session: [
    // Playwright requires the destructuring pattern, even when empty.
    // oxlint-disable-next-line no-empty-pattern
    async ({}, use) => {
      const session: Session = JSON.parse(readFileSync(sessionFile, "utf8"));
      await use(session);
    },
    { scope: "worker" },
  ],
});

export { expect } from "@playwright/test";
