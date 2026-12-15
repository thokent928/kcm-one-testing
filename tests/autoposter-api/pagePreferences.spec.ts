import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  get: 200,
};

test("gets the user's page preferences", async ({ authedApi, session }) => {
  const response = await authedApi.autoposter.get(
    `users/${session.userId}/page-preferences`
  );
  expect(response.status()).toBe(expected.get);
  expect(typeof (await response.json())).toBe("object");
});
