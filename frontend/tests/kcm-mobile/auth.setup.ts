import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  const { TEST_USER_EMAIL, TEST_USER_PASSWORD } = process.env;
  if (!TEST_USER_EMAIL || !TEST_USER_PASSWORD) {
    throw new Error("Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env");
  }

  await page.goto("/login");
  await expect(
    page.getByRole("heading", { name: "Log in to Your Account" })
  ).toBeVisible();
  await page.locator("#ion-input-0").fill(TEST_USER_EMAIL);
  await page.locator("#ion-input-1").fill(TEST_USER_PASSWORD);
  await page.getByRole("button", { name: "Log In" }).click();

  // for some reason we always get the new user tour? This clicks through it.
  await page.getByRole("button", { name: "Begin Tour" }).click();
  await page
    .locator("ion-col")
    .filter({ hasText: "LibraryAccess your favorite" })
    .getByRole("button")
    .click();
  await page.getByRole("button", { name: "Enable Notifications" }).click();

  await expect(page.getByRole("tab", { name: "Library" })).toBeVisible();

  await page.context().storageState({
    indexedDB: true,
    path: "playwright/.auth/kcm-mobile.json",
  });
});
