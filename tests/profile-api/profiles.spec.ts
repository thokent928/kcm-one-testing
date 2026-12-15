import { expect, test } from "../../fixtures/api";

test.describe("GET profiles/{id}", () => {
  test("rejects a request without a token", async ({ api, session }) => {
    const response = await api.profile.get(`profiles/${session.userId}`);
    expect(response.status()).toBe(401);
  });

  test("returns the test user's profiles", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(`profiles/${session.userId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.profiles).toBeDefined();
  });
});
