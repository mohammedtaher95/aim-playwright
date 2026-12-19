import { expect, Locator, Page } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = this.page.locator(".cart_item");
    this.cartButton = this.page.getByRole("button", { name: /^Cart,/ });
    this.checkoutButton = this.page.getByRole("button", { name: "Checkout" });
  }

  async checkThatCartContainsProducts(productNames: string[]) {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(
      this.page.getByText("Your Cart", { exact: true }),
    ).toBeVisible();
    await expect(this.cartItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      const item = this.cartItems.filter({ hasText: productName });
      await expect(item).toHaveCount(1);
      await expect(
        item.getByRole("button", {
          name: `View details for ${productName}`,
          exact: true,
        }),
      ).toHaveCount(1);
      await expect(item.locator(".cart_quantity")).toHaveText("1");
    }
  }

  async removeProductFromCart(productName: string) {
    const item = this.cartItems.filter({ hasText: productName });
    await expect(item).toHaveCount(1);
    await expect(
      item.getByRole("button", {
        name: `View details for ${productName}`,
        exact: true,
      }),
    ).toHaveCount(1);
    await item.getByRole("button", { name: "Remove", exact: true }).click();
    await expect(item).toHaveCount(0);
  }

  async checkThatCartCountShouldBe(expectedCount: number) {
    const expectedName =
      expectedCount === 0 ? "Cart, empty" : `Cart, ${expectedCount} items`;
    await expect(this.cartButton).toHaveAccessibleName(expectedName);
  }

  async checkThatCartIsEmpty() {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.cartItems).toHaveCount(0);
    await this.checkThatCartCountShouldBe(0);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
