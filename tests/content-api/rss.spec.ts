import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  dailyMush: 200,
  feed: 200,
};

test.describe("RSS feeds", () => {
  test("serves the daily MUSH feed", async ({ authedApi }) => {
    const response = await authedApi.content.get(
      "industries/1/content/rss/daily-mush"
    );
    expect(response.status()).toBe(expected.dailyMush);
    expect(await response.text()).toContain("<rss");
  });

  test("serves the content feed", async ({ authedApi }) => {
    test.fail(true, "Known bug: 500, nil pointer dereference (DEV-016)");

    const response = await authedApi.content.get("industries/1/content/rss");
    expect(response.status()).toBe(expected.feed);
    expect(await response.text()).toContain("<rss");
  });
});
