import { expect, test } from "../../fixtures/api";

test.describe("GET connections/v1/{id}", () => {
  test("rejects a request without a token", async ({ api, session }) => {
    const response = await api.services.get(`connections/v1/${session.userId}`);
    expect(response.status()).toBe(401);
  });

  test("returns the test user's connections", async ({
    authedApi,
    session,
  }) => {
    const response = await authedApi.services.get(
      `connections/v1/${session.userId}`
    );
    expect(response.status()).toBe(200);

    expect(Array.isArray(await response.json())).toBe(true);
  });
});
