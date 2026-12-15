import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
};

test.describe("GET partners", () => {
  test("rejects a request without a token", async ({ api }) => {
    const response = await api.partner.get("partners");
    expect(response.status()).toBe(401);
  });

  test("returns the partners", async ({ authedApi }) => {
    const response = await authedApi.partner.get("partners");
    expect(response.status()).toBe(expected.list);

    const { partners } = await response.json();
    expect(Array.isArray(partners)).toBe(true);
  });
});

test("gets a partner by id", async ({ authedApi }) => {
  const { partners } = await (await authedApi.partner.get("partners")).json();
  const { id } = partners[0];

  const response = await authedApi.partner.get(`partners/${id}`);
  expect(response.status()).toBe(expected.detail);

  const { partner } = await response.json();
  expect(partner.id).toBe(id);
});
