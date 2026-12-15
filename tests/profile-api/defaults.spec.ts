import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

test("lists the default profiles", async ({ authedApi }) => {
  const response = await authedApi.profile.get("default");
  expect(response.status()).toBe(expected.list);

  const { profiles } = await response.json();
  expect(profiles).toHaveProperty("basic");
});
