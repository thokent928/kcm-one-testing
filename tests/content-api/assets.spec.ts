import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  directory: 200,
  list: 200,
};

test.describe("assets", () => {
  test("gets the asset directory", async ({ authedApi }) => {
    const response = await authedApi.content.get("assets/directory");
    expect(response.status()).toBe(expected.directory);

    const { root_directory: root } = await response.json();
    expect(root).toHaveProperty("folders");
  });

  test("lists assets", async ({ authedApi }) => {
    const response = await authedApi.content.get("industries/1/assets?limit=1");
    expect(response.status()).toBe(expected.list);

    const { assets } = await response.json();
    expect(assets).toHaveLength(1);
  });
});
