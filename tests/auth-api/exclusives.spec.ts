import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
  slug: 200,
};

test.describe("exclusives", () => {
  test("lists exclusives", async ({ authedApi }) => {
    const response = await authedApi.auth.get("exclusives");
    expect(response.status()).toBe(expected.list);

    const { exclusives } = await response.json();
    expect(exclusives.length).toBeGreaterThan(0);
  });

  test("gets an exclusive by id", async ({ authedApi }) => {
    const { exclusives } = await (
      await authedApi.auth.get("exclusives")
    ).json();
    const { id } = exclusives[0];

    const response = await authedApi.auth.get(`exclusives/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { exclusives: exclusive } = await response.json();
    expect(exclusive.id).toBe(id);
  });

  // The route takes an id or a bare slug, not "slug-<slug>" like features.
  test("gets an exclusive by slug", async ({ authedApi }) => {
    const { exclusives } = await (
      await authedApi.auth.get("exclusives")
    ).json();
    const { id, slug } = exclusives[0];

    const response = await authedApi.auth.get(`exclusives/${slug}`);
    expect(response.status()).toBe(expected.slug);

    const { exclusives: exclusive } = await response.json();
    expect(exclusive.id).toBe(id);
  });
});
