import { expect, Locator, Page } from "@playwright/test";
import { UserTypes } from "../constants/userTypes";

export class InventoryPage {
  readonly page: Page;
  readonly inventoryList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryList = this.page.locator(".inventory_list");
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
}
