import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("languages", () => {
  test("lists languages", async ({ authedApi }) => {
    const response = await authedApi.content.get("languages?limit=1");
    expect(response.status()).toBe(expected.list);

    const { languages } = await response.json();
    expect(languages.length).toBeGreaterThan(0);
  });

  test("gets a language by id", async ({ authedApi }) => {
    const { languages } = await (
      await authedApi.content.get("languages?limit=1")
    ).json();
    const { id } = languages[0];

    const response = await authedApi.content.get(`languages/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { language } = await response.json();
    expect(language.id).toBe(id);
  });
});
