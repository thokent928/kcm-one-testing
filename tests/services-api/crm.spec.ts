import { expect, test } from "../../fixtures/api";

// Public route: no token needed.
const expected = {
  list: 200,
};

test("lists the available CRM integrations", async ({ api }) => {
  const response = await api.services.get("crm");
  expect(response.status()).toBe(expected.list);

  const crms = await response.json();
  expect(crms.length).toBeGreaterThan(0);
});
