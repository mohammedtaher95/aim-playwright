import { expect, Locator, Page } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly orderItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = this.page.locator("#first-name");
    this.lastNameInput = this.page.locator("#last-name");
    this.postalCodeInput = this.page.locator("#postal-code");
    this.continueButton = this.page.getByRole("button", { name: "Continue" });
    this.orderItems = this.page.locator(".cart_item");
  }

  async fillCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ) {
    await expect(
      this.page.getByText("Checkout: Your Information", { exact: true }),
    ).toBeVisible();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOrderOverview() {
    await this.continueButton.click();
  }

  async checkThatOrderOverviewContainsProducts(productNames: string[]) {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(
      this.page.getByText("Checkout: Overview", { exact: true }),
    ).toBeVisible();
    await expect(this.orderItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      const item = this.orderItems.filter({ hasText: productName });
      await expect(item).toHaveCount(1);
      await expect(item.locator(".cart_quantity")).toHaveText("1");
    }
  }

  async finishOrder() {
    await this.page.getByRole("button", { name: "Finish" }).click();
  }

  async checkThatOrderWasSubmitted() {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(
      this.page.getByRole("heading", { name: "Thank you for your order!" }),
    ).toBeVisible();
    await expect(
      this.page.getByText(
        "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
      ),
    ).toBeVisible();
  }
}
