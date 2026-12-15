import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("flags", () => {
  test("lists flags", async ({ authedApi }) => {
    const response = await authedApi.profile.get("flags");
    expect(response.status()).toBe(expected.list);

    const { flags } = await response.json();
    expect(flags.length).toBeGreaterThan(0);
  });

  test("gets a flag by id", async ({ authedApi }) => {
    const { flags } = await (await authedApi.profile.get("flags")).json();
    const { id } = flags[0];

    const response = await authedApi.profile.get(`flags/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { flag } = await response.json();
    expect(flag.id).toBe(id);
  });
});
