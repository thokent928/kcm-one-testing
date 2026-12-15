import { expect, test } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  brandkit: 404,
  brandkits: 200,
  customDomain: 200,
  feature: 200,
  flags: 200,
  profiles: 200,
  upload: 200,
};

test.describe("GET profiles/{id}", () => {
  test("rejects a request without a token", async ({ api, session }) => {
    const response = await api.profile.get(`profiles/${session.userId}`);
    expect(response.status()).toBe(401);
  });

  test("returns the test user's profiles", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(`profiles/${session.userId}`);
    expect(response.status()).toBe(expected.profiles);

    const body = await response.json();
    expect(body.profiles).toBeDefined();
  });
});

test.describe("profiles/{id} sub-resources", () => {
  test("gets the basic feature profile", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/basic`
    );
    expect(response.status()).toBe(expected.feature);

    const { profile } = await response.json();
    expect(profile).toHaveProperty("first_name");
  });

  test("lists the user's flags", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/flags`
    );
    expect(response.status()).toBe(expected.flags);

    const { flags } = await response.json();
    expect(Array.isArray(flags)).toBe(true);
  });

  test("lists the user's brand kits", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/brandkits`
    );
    expect(response.status()).toBe(expected.brandkits);
    expect(Array.isArray(await response.json())).toBe(true);
  });

  // The admin test user has no brand kit.
  test("gets the user's brand kit", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/brandkit`
    );
    expect(response.status()).toBe(expected.brandkit);
  });

  test("lists the user's uploads", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/upload`
    );
    expect(response.status()).toBe(expected.upload);

    const body = await response.json();
    expect(body).toHaveProperty("bucket");
    expect(body).toHaveProperty("path");
  });

  test("gets the user's custom domain", async ({ authedApi, session }) => {
    const response = await authedApi.profile.get(
      `profiles/${session.userId}/custom-domain`
    );
    expect(response.status()).toBe(expected.customDomain);
    expect(await response.json()).toHaveProperty("custom_domain");
  });
});
