import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Enable Notifications" }).click();
  await expect(page.getByRole("tab", { name: "Library" })).toBeVisible();
});
