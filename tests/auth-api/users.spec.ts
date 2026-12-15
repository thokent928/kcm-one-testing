import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  features: 200,
  list: 200,
  loginHistory: 200,
  self: 200,
  services: 200,
};

test.describe("GET users/{id}", () => {
  test("rejects a request without a token", async ({ api, session }) => {
    const response = await api.auth.get(`users/${session.userId}`);
    expect(response.status()).toBe(401);
  });

  test("returns the test user", async ({ authedApi, session }) => {
    const response = await authedApi.auth.get(`users/${session.userId}`);
    expect(response.status()).toBe(expected.self);

    const { user } = await response.json();
    expect(user.id).toBe(session.userId);
    expect(user.email).toBe(process.env.TEST_USER_EMAIL);
  });
});

test.describe("users/{id} sub-resources", () => {
  test("lists the user's features", async ({ authedApi, session }) => {
    const response = await authedApi.auth.get(
      `users/${session.userId}/features`
    );
    expect(response.status()).toBe(expected.features);

    const { features } = await response.json();
    expect(Array.isArray(features)).toBe(true);
  });

  test("lists the user's services", async ({ authedApi, session }) => {
    const response = await authedApi.auth.get(
      `users/${session.userId}/services`
    );
    expect(response.status()).toBe(expected.services);

    const { services } = await response.json();
    expect(Array.isArray(services)).toBe(true);
  });

  test("lists the user's login history", async ({ authedApi, session }) => {
    const response = await authedApi.auth.get(
      `users/${session.userId}/login_history`
    );
    expect(response.status()).toBe(expected.loginHistory);

    const { login_attempts: attempts } = await response.json();
    expect(attempts.length).toBeGreaterThan(0);
    for (const attempt of attempts) {
      expect(attempt.user_id).toBe(session.userId);
    }
  });
});

test("lists users", async ({ authedApi }) => {
  const response = await authedApi.auth.get("users?limit=1");
  expect(response.status()).toBe(expected.list);

  const { user: users } = await response.json();
  expect(users).toHaveLength(1);
});
