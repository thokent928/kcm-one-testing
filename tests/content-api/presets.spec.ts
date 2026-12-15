import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

test("lists chart style presets", async ({ authedApi }) => {
  const response = await authedApi.content.get("presets");
  expect(response.status()).toBe(expected.list);

  const { presets } = await response.json();
  expect(presets.length).toBeGreaterThan(0);
});
