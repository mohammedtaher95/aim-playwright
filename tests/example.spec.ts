import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

// ─── MOCK AN API RESPONSE ────────────────────────────────
test("shows 2 products from mocked API", async ({ page }) => {
  await page.route("**/api/products", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 1, name: "Test Product A", price: 9.99 },
        { id: 2, name: "Test Product B", price: 19.99 },
      ]),
    });
  });

  await page.goto("/products");
  await expect(page.locator(".product")).toHaveCount(2);
});

// ─── SIMULATE API ERROR ──────────────────────────────────
test("shows error message when API returns 500", async ({ page }) => {
  await page.route("**/api/products", (route) =>
    route.fulfill({ status: 500, body: '{"error":"Server error"}' }),
  );
  await page.goto("/products");
  await expect(page.locator(".error-banner")).toBeVisible();
});

// ─── BLOCK REQUESTS (analytics, ads) ─────────────────────
// await page.route('**/analytics/**', route => route.abort());
// await page.route('**/ads.doubleclick.net/**', route => route.abort());

// ─── INTERCEPT AND VERIFY REQUEST ────────────────────────
// test('POST contains correct payload', async ({ page }) => {
//   let capturedBody: string | null = null;
//   await page.route('**/api/orders', async route => {
//     capturedBody = route.request().postData();
//     await route.continue();  // let it through
//   });
//   await page.click('#place-order');
//   expect(capturedBody).toContain('"productId":1');
// });
