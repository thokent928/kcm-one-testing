import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  const { TEST_USER_EMAIL, TEST_USER_PASSWORD } = process.env;
  if (!TEST_USER_EMAIL || !TEST_USER_PASSWORD) {
    throw new Error("Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env");
  }

  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Welcome!" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).fill(TEST_USER_EMAIL);
  await page
    .getByRole("textbox", { name: "Password" })
    .fill(TEST_USER_PASSWORD);
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(
    page.getByRole("heading", { name: "Connections" })
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "User Avatar My Account" })
  ).toBeVisible();

  await page.context().storageState({ path: "playwright/.auth/mykcm.json" });
});
