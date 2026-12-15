import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("tags", () => {
  test("lists tags", async ({ authedApi }) => {
    const response = await authedApi.content.get("tags?limit=1");
    expect(response.status()).toBe(expected.list);

    const { tags } = await response.json();
    expect(tags.length).toBeGreaterThan(0);
  });

  test("gets a tag by id", async ({ authedApi }) => {
    const { tags } = await (await authedApi.content.get("tags?limit=1")).json();
    const { id } = tags[0];

    const response = await authedApi.content.get(`tags/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { tag } = await response.json();
    expect(tag.id).toBe(id);
  });
});
