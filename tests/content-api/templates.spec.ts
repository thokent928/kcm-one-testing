import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  list: 200,
};

// No detail test: templates/{id} loads the template's canvas from S3, and in
// the cluster that fails with a 502 (bucket mismatch).
test("lists templates", async ({ authedApi }) => {
  const response = await authedApi.content.get("templates?limit=1");
  expect(response.status()).toBe(expected.list);

  const { templates } = await response.json();
  expect(templates).toHaveLength(1);
});
