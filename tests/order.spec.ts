import { test } from "@playwright/test";
import { CartPage } from "../pages/cartPage";
import { CheckoutPage } from "../pages/checkoutPage";
import { InventoryPage } from "../pages/inventoryPage";
import { LoginPage } from "../pages/loginPage";
import testData from "../fixtures/existingUsers.ts";
import { UserTypes } from "../constants/userTypes.ts";

test.describe("Order Tests", { tag: ["@Order", "@Regression"] }, () => {
  test("complete an order with two products", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const productNames = ["Sauce Labs Backpack", "Sauce Labs Bike Light"];

    await loginPage.navigateToLoginPage();
    await loginPage.checkThatLoginPageShouldBeLoaded();
    await loginPage.fillLoginCredentials(
      testData.standard_user.username,
      testData.standard_user.password,
    );
    await loginPage.clickOnLoginButton();
    await inventoryPage.checkThatInventoryPageShouldBeLoaded(
      UserTypes.STANDARD_USER,
    );

    for (const productName of productNames) {
      await inventoryPage.addProductToCart(productName);
    }
    await inventoryPage.openCart();
    await cartPage.checkThatCartContainsProducts(productNames);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInformation("Ava", "Tester", "12345");
    await checkoutPage.continueToOrderOverview();
    await checkoutPage.checkThatOrderOverviewContainsProducts(productNames);
    await checkoutPage.finishOrder();
    await checkoutPage.checkThatOrderWasSubmitted();
  });
});
