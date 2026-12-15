import { expect, test, type Clients } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  checkoutStatus: 200,
  detail: 200,
  emptySearch: 400,
  list: 200,
  revisions: 200,
  search: 200,
};

async function firstContentId(authedApi: Clients): Promise<number> {
  const { content } = await (
    await authedApi.content.get("content?limit=1")
  ).json();
  return content[0].id;
}

test.describe("content", () => {
  test("lists content", async ({ authedApi }) => {
    const response = await authedApi.content.get("content?limit=1");
    expect(response.status()).toBe(expected.list);

    const { content } = await response.json();
    expect(content).toHaveLength(1);
  });

  test("gets content by id", async ({ authedApi }) => {
    const id = await firstContentId(authedApi);

    const response = await authedApi.content.get(`content/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { content } = await response.json();
    expect(content.id).toBe(id);
  });

  test("lists content revisions", async ({ authedApi }) => {
    const id = await firstContentId(authedApi);

    const response = await authedApi.content.get(`content/${id}/revisions`);
    expect(response.status()).toBe(expected.revisions);

    const { revisions } = await response.json();
    expect(Array.isArray(revisions)).toBe(true);
  });

  test("gets content checkout status", async ({ authedApi }) => {
    const id = await firstContentId(authedApi);

    const response = await authedApi.content.get(
      `content/${id}/checkout-status`
    );
    expect(response.status()).toBe(expected.checkoutStatus);

    const { status } = await response.json();
    expect(typeof status).toBe("string");
  });
});

test.describe("content search", () => {
  test("searches content", async ({ authedApi }) => {
    const response = await authedApi.content.get(
      "content/search?query=market&limit=1"
    );
    expect(response.status()).toBe(expected.search);

    const { content } = await response.json();
    expect(Array.isArray(content)).toBe(true);
  });

  test("rejects an empty search", async ({ authedApi }) => {
    const response = await authedApi.content.get("content/search");
    expect(response.status()).toBe(expected.emptySearch);
  });
});
