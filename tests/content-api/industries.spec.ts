import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("industries", () => {
  test("lists industries", async ({ authedApi }) => {
    const response = await authedApi.content.get("industries?limit=1");
    expect(response.status()).toBe(expected.list);

    const { industries } = await response.json();
    expect(industries.length).toBeGreaterThan(0);
  });

  test("gets an industry by id", async ({ authedApi }) => {
    const { industries } = await (
      await authedApi.content.get("industries?limit=1")
    ).json();
    const { id } = industries[0];

    const response = await authedApi.content.get(`industries/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { industry } = await response.json();
    expect(industry.id).toBe(id);
  });
});
