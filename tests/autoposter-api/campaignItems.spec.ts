import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

test("lists campaign items", async ({ authedApi }) => {
  const response = await authedApi.autoposter.get("campaigns/items?limit=1");
  expect(response.status()).toBe(expected.list);

  const { scheduled_items: items } = await response.json();
  expect(Array.isArray(items)).toBe(true);
});
