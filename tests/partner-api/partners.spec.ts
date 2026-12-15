import { expect, test } from "../../fixtures/api";

test.describe("GET partners", () => {
  test("rejects a request without a token", async ({ api }) => {
    const response = await api.partner.get("partners");
    expect(response.status()).toBe(401);
  });

  test("returns the partners", async ({ authedApi }) => {
    const response = await authedApi.partner.get("partners");
    expect(response.status()).toBe(200);

    const { partners } = await response.json();
    expect(Array.isArray(partners)).toBe(true);
  });
});
