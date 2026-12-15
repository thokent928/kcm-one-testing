import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("content types", () => {
  test("lists content types", async ({ authedApi }) => {
    const response = await authedApi.content.get("content_types?limit=1");
    expect(response.status()).toBe(expected.list);

    const { content_types: contentTypes } = await response.json();
    expect(contentTypes.length).toBeGreaterThan(0);
  });

  test("gets a content type by id", async ({ authedApi }) => {
    const { content_types: contentTypes } = await (
      await authedApi.content.get("content_types?limit=1")
    ).json();
    const { id } = contentTypes[0];

    const response = await authedApi.content.get(`content_types/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { content_type: contentType } = await response.json();
    expect(contentType.id).toBe(id);
  });
});
