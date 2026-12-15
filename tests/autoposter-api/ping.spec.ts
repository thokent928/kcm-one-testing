import { expect, test } from "../../fixtures/api";

test("ping responds", async ({ api }) => {
  const response = await api.autoposter.get("ping");
  expect(response.status()).toBe(200);
  expect(await response.text()).toBe("Pong");
});
