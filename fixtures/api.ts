import {
  test as base,
  type APIRequestContext,
  type PlaywrightWorkerArgs,
} from "@playwright/test";

// Keep the trailing slash, and use request paths without a leading one:
// "/ping" would resolve to the host root and drop the /api/v1/ prefix.
const services = {
  auth: "http://localhost:9680/api/v1/",
};

type Clients = Record<keyof typeof services, APIRequestContext>;

type Session = {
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
    async ({ playwright }, use) => {
      const { TEST_USER_EMAIL, TEST_USER_PASSWORD } = process.env;
      if (!TEST_USER_EMAIL || !TEST_USER_PASSWORD) {
        throw new Error("Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env");
      }

      const request = await playwright.request.newContext({
        baseURL: services.auth,
      });
      const response = await request.post("authenticate", {
        data: { password: TEST_USER_PASSWORD, username: TEST_USER_EMAIL },
      });
      if (!response.ok()) {
        throw new Error(`Test user login failed: ${response.status()}`);
      }
      const { token, user } = await response.json();
      await request.dispose();

      await use({ token, userId: user.id });
    },
    { scope: "worker" },
  ],
});

export { expect } from "@playwright/test";
