import { expect, Locator, Page } from "@playwright/test";
import { UserTypes } from "../constants/userTypes";

export class InventoryPage {
  readonly page: Page;
  readonly inventoryList: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = this.page.locator(".inventory_list");
    this.cartButton = this.page.getByRole("button", { name: /^Cart,/ });
  }

  async checkThatInventoryPageShouldBeLoaded(userType: UserTypes) {
    await this.page.waitForURL(/.*inventory/);
    await this.page.waitForLoadState("domcontentloaded");
    await this.inventoryList.waitFor({ state: "visible" });
    await expect.soft(this.inventoryList).toBeVisible();

    if (userType === UserTypes.PROBLEM_USER) {
      await expect
        .soft(this.inventoryList)
        .toHaveScreenshot(
          "test-results/screenshots/problem-user-inventory-page.png",
        );
    } else if (userType === UserTypes.PERFORMANCE_GLITCH_USER) {
      await expect
        .soft(this.inventoryList)
        .toHaveScreenshot(
          "test-results/screenshots/performance-glitch-user-inventory-page.png",
        );
    }
  }

  async addProductToCart(productName: string) {
    const product = this.inventoryList
      .locator(".inventory_item")
      .filter({ hasText: productName });
    await expect(product).toHaveCount(1);
    await product
      .getByRole("button", { name: "Add to cart", exact: true })
      .click();
    await expect(
      product.getByRole("button", { name: "Remove", exact: true }),
    ).toBeVisible();
  }

  async removeProductFromCart(productName: string) {
    const product = this.inventoryList
      .locator(".inventory_item")
      .filter({ hasText: productName });
    await expect(product).toHaveCount(1);
    await product.getByRole("button", { name: "Remove", exact: true }).click();
    await expect(
      product.getByRole("button", { name: "Add to cart", exact: true }),
    ).toBeVisible();
  }

  async checkThatCartCountShouldBe(expectedCount: number) {
    const expectedName =
      expectedCount === 0 ? "Cart, empty" : `Cart, ${expectedCount} items`;
    await expect(this.cartButton).toHaveAccessibleName(expectedName);
  }

  async openCart() {
    await this.cartButton.click();
  }
}
