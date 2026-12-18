import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { InventoryPage } from "../pages/inventoryPage";
import testData from "../fixtures/existingUsers.ts";
import { UserTypes } from "../constants/userTypes.ts";

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.describe("Login Tests", { tag: ["@Login", "@Regression"] }, () => {
  test.beforeEach(async ({ page }, testInfo) => {
    // eslint-disable-next-line no-undef
    console.log(`Running test: ${testInfo.title}`);
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.checkThatLoginPageShouldBeLoaded();
  });

  test("Login with valid credentials", async () => {
    await loginPage.fillLoginCredentials(
      testData.standard_user.username,
      testData.standard_user.password,
    );
    await loginPage.clickOnLoginButton();
    await inventoryPage.checkThatInventoryPageShouldBeLoaded(
      UserTypes.STANDARD_USER,
    );
  });

  test("should show error for wrong password", async () => {
    await loginPage.fillLoginCredentials(
      testData.standard_user.username,
      "wrong_password",
    );
    await loginPage.clickOnLoginButton();
    await loginPage.checkThatErrorMessageShouldBeVisible(
      "Username and password do not match",
    );
  });

  test("should show error for locked user", async () => {
    await loginPage.fillLoginCredentials(
      testData.locked_out_user.username,
      testData.locked_out_user.password,
    );
    await loginPage.clickOnLoginButton();
    await loginPage.checkThatErrorMessageShouldBeVisible(
      "Sorry, this user has been locked out.",
    );
  });
});
