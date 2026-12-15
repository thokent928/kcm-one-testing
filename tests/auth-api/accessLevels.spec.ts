import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("access levels", () => {
  test("lists access levels", async ({ authedApi }) => {
    const response = await authedApi.auth.get("access_levels");
    expect(response.status()).toBe(expected.list);

    const { access_levels: accessLevels } = await response.json();
    const slugs = accessLevels.map((level: { slug: string }) => level.slug);
    expect(slugs).toEqual(expect.arrayContaining(["admin", "member"]));
  });

  test("gets an access level by id", async ({ authedApi }) => {
    const { access_levels: accessLevels } = await (
      await authedApi.auth.get("access_levels")
    ).json();
    const { id } = accessLevels[0];

    const response = await authedApi.auth.get(`access_levels/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { access_level: accessLevel } = await response.json();
    expect(accessLevel.id).toBe(id);
  });
});
