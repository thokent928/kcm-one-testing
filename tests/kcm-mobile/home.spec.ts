import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");

  // The push notification modal only shows sometimes (kcm-mobile race, leftover 119)
  const enableNotifications = page.getByRole("button", {
    name: "Enable Notifications",
  });
  const libraryTab = page.getByRole("tab", { name: "Library" });
  await expect(enableNotifications.or(libraryTab)).toBeVisible();
  if (await enableNotifications.isVisible()) {
    await enableNotifications.click();
  }

  await expect(libraryTab).toBeVisible();
});
