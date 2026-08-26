import { expect, test } from "@playwright/test";

test("shows the architecture checkpoint landing page", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /plan your degree without the spreadsheet nightmare/i,
    }),
  ).toBeVisible();
  await expect(page.getByText(/architecture preview/i)).toBeVisible();
});
