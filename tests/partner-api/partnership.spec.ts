import { expect, test } from "../../fixtures/api";

// Expected results for the admin user, who isn't in any partnership.
// Phase 2 adds one per user.
const expected = {
  content: 403,
};

test("lists partnership content", async ({ authedApi }) => {
  const { partners } = await (await authedApi.partner.get("partners")).json();
  const { id } = partners[0];

  const response = await authedApi.partner.get(`partnership/${id}/content`);
  expect(response.status()).toBe(expected.content);
});
