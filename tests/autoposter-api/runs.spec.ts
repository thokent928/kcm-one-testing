import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("runs", () => {
  test("lists runs", async ({ authedApi }) => {
    const response = await authedApi.autoposter.get("runs?limit=1");
    expect(response.status()).toBe(expected.list);

    const { runs } = await response.json();
    expect(runs).toHaveLength(1);
  });

  test("gets a run by id", async ({ authedApi }) => {
    const { runs } = await (
      await authedApi.autoposter.get("runs?limit=1")
    ).json();
    const { id } = runs[0];

    const response = await authedApi.autoposter.get(`runs/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { run } = await response.json();
    expect(run.id).toBe(id);
  });
});
