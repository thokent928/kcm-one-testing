import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
  slug: 200,
};

test.describe("categories", () => {
  test("lists categories", async ({ authedApi }) => {
    const response = await authedApi.content.get("categories?limit=1");
    expect(response.status()).toBe(expected.list);

    const { categories } = await response.json();
    expect(categories.length).toBeGreaterThan(0);
  });

  test("gets a category by id", async ({ authedApi }) => {
    const { categories } = await (
      await authedApi.content.get("categories?limit=1")
    ).json();
    const { id } = categories[0];

    const response = await authedApi.content.get(`categories/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { category } = await response.json();
    expect(category.id).toBe(id);
  });

  test("gets a category by slug", async ({ authedApi }) => {
    const { categories } = await (
      await authedApi.content.get("categories?limit=1")
    ).json();
    const { id, slug } = categories[0];

    const response = await authedApi.content.get(`categories/slug-${slug}`);
    expect(response.status()).toBe(expected.slug);

    const { category } = await response.json();
    expect(category.id).toBe(id);
  });
});
