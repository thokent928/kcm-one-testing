import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
  slug: 200,
};

test.describe("services", () => {
  test("lists services", async ({ authedApi }) => {
    const response = await authedApi.auth.get("services");
    expect(response.status()).toBe(expected.list);

    const { services } = await response.json();
    expect(services.length).toBeGreaterThan(0);
  });

  test("gets a service by id", async ({ authedApi }) => {
    const { services } = await (await authedApi.auth.get("services")).json();
    const { id } = services[0];

    const response = await authedApi.auth.get(`services/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { service } = await response.json();
    expect(service.id).toBe(id);
  });

  test("gets a service by slug", async ({ authedApi }) => {
    const { services } = await (await authedApi.auth.get("services")).json();
    const { id, slug } = services[0];

    const response = await authedApi.auth.get(`services/slug-${slug}`);
    expect(response.status()).toBe(expected.slug);

    const { service } = await response.json();
    expect(service.id).toBe(id);
  });
});
