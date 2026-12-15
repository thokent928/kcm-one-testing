import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

test("lists account types", async ({ authedApi }) => {
  const response = await authedApi.auth.get("account_types");
  expect(response.status()).toBe(expected.list);

  const { account_types: accountTypes } = await response.json();
  const slugs = accountTypes.map((type: { slug: string }) => type.slug);
  expect(slugs).toEqual(
    expect.arrayContaining(["licensed-member", "licensed-owner"])
  );
});
