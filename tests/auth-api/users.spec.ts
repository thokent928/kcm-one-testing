import { expect, test } from "../../fixtures/api";

test.describe("GET users/{id}", () => {
  test("rejects a request without a token", async ({ api, session }) => {
    const response = await api.auth.get(`users/${session.userId}`);
    expect(response.status()).toBe(401);
  });

  test("returns the test user", async ({ authedApi, session }) => {
    const response = await authedApi.auth.get(`users/${session.userId}`);
    expect(response.status()).toBe(200);

    const { user } = await response.json();
    expect(user.id).toBe(session.userId);
    expect(user.email).toBe(process.env.TEST_USER_EMAIL);
  });
});
