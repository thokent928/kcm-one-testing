import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

test("lists the active custom domains", async ({ authedApi }) => {
  const response = await authedApi.profile.get("custom-domains");
  expect(response.status()).toBe(expected.list);

  const { domains } = await response.json();
  expect(Array.isArray(domains)).toBe(true);
});
