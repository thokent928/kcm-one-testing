import { expect, test } from "../../fixtures/api";

test("ping responds", async ({ api }) => {
  const response = await api.partner.get("ping");
  expect(response.status()).toBe(200);
  expect(await response.text()).toBe("Pong");
});
