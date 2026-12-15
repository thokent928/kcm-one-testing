import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
  slug: 200,
};

test.describe("features", () => {
  test("lists features", async ({ authedApi }) => {
    const response = await authedApi.auth.get("features");
    expect(response.status()).toBe(expected.list);

    const { features } = await response.json();
    expect(features.length).toBeGreaterThan(0);
  });

  test("gets a feature by id", async ({ authedApi }) => {
    const { features } = await (await authedApi.auth.get("features")).json();
    const { id } = features[0];

    const response = await authedApi.auth.get(`features/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { feature } = await response.json();
    expect(feature.id).toBe(id);
  });

  test("gets a feature by slug", async ({ authedApi }) => {
    const { features } = await (await authedApi.auth.get("features")).json();
    const { id, slug } = features[0];

    const response = await authedApi.auth.get(`features/slug-${slug}`);
    expect(response.status()).toBe(expected.slug);

    const { feature } = await response.json();
    expect(feature.id).toBe(id);
  });
});
