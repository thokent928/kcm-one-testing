import { expect, test } from "../../fixtures/api";

test.describe("GET asset_types", () => {
  test("rejects a request without a token", async ({ api }) => {
    const response = await api.content.get("asset_types");
    expect(response.status()).toBe(401);
  });

  test("returns the asset types", async ({ authedApi }) => {
    const response = await authedApi.content.get("asset_types");
    expect(response.status()).toBe(200);

    const { asset_types: assetTypes } = await response.json();
    expect(assetTypes.length).toBeGreaterThan(0);
  });
});
