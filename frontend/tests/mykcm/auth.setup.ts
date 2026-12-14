import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  const mykcmPort = 9080;
  const email = "";
  const password = "";

  await page.goto(`https://localhost:${mykcmPort}/login`);
  await page.getByRole("heading", { name: "Welcome!" }).click(); // replace `click` with a check that this element is present
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Log In" }).click();
  await page.getByRole("heading", { name: "Connections" }).click(); // replace `click` with a check that this element is present
  await page.getByRole("button", { name: "User Avatar My Account" }).click(); // replace `click` with a check that this element is present
});
