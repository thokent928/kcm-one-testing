import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  const mykcmPort = 9080;
  const email = "";
  const password = "";

  await page.goto(`https://localhost:${mykcmPort}/login`);
  await page.getByRole("heading", { name: "Log in to Your Account" }).click(); // replace `click` with a check that this element
  await page.locator("#ion-input-0").fill(email);
  await page.locator("#ion-input-1").fill(password);
  await page.getByRole("button", { name: "Log In" }).click();

  // possibly not eneded
  await page.getByRole("button", { name: "Begin Tour" }).click();
  await page
    .locator("ion-col")
    .filter({ hasText: "LibraryAccess your favorite" })
    .getByRole("button")
    .click();
  await page.getByRole("button", { name: "Enable Notifications" }).click();
  // end possibly not needed

  await page.getByRole("tab", { name: "Library" }).click(); // replace `click` with a check that this element
});
