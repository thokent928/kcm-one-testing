import { expect, test } from "../../fixtures/api";

test.describe("GET social/networks", () => {
  test("rejects a request without a token", async ({ api }) => {
    const response = await api.autoposter.get("social/networks");
    expect(response.status()).toBe(401);
  });

  test("returns the social networks", async ({ authedApi }) => {
    const response = await authedApi.autoposter.get("social/networks");
    expect(response.status()).toBe(200);

    const { networks } = await response.json();
    expect(networks.length).toBeGreaterThan(0);
  });
});
