import { Locator, Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator("#user-name");
    this.passwordInput = this.page.locator("#password");
    this.loginButton = this.page
      .getByRole("button", { name: "Login" })
      .or(this.page.locator("#login-button"));
    this.errorMessage = this.page.locator('[data-test="error"]');
  }

  async navigateToLoginPage() {
    await this.page.goto("/");
  }

  /*********************** Assertions ********************* */

  async checkThatLoginPageShouldBeLoaded() {
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.screenshot({
      path: "test-results/screenshots/login-page.png",
    });
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async checkThatErrorMessageShouldBeVisible(expectedErrorMessage: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedErrorMessage);
  }

  /*********************** Actions ********************* */

  async fillLoginCredentials(username: string, password: string) {
    await expect(this.page).toHaveScreenshot(
      "test-results/screenshots/login-page.png",
    );

    await this.usernameInput.pressSequentially(username);
    await this.passwordInput.fill(password);
  }

  async clickOnLoginButton() {
    await this.loginButton.click();
  }
}
