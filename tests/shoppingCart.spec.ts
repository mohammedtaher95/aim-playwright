import { test } from "@playwright/test";
import testData from "../fixtures/existingUsers.ts";
import { UserTypes } from "../constants/userTypes.ts";
import { CartPage } from "../pages/cartPage";
import { InventoryPage } from "../pages/inventoryPage";
import { LoginPage } from "../pages/loginPage";

test.describe("Shopping Cart Tests", { tag: ["@Cart", "@Regression"] }, () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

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
  });

  test("adds one product to the cart", async () => {
    const productName = "Sauce Labs Backpack";

    await inventoryPage.addProductToCart(productName);
    await inventoryPage.checkThatCartCountShouldBe(1);
    await inventoryPage.openCart();

    await cartPage.checkThatCartCountShouldBe(1);
    await cartPage.checkThatCartContainsProducts([productName]);
  });

  test("adds multiple products to the cart", async () => {
    const productNames = ["Sauce Labs Backpack", "Sauce Labs Bike Light"];

    for (const [index, productName] of productNames.entries()) {
      await inventoryPage.addProductToCart(productName);
      await inventoryPage.checkThatCartCountShouldBe(index + 1);
    }
    await inventoryPage.openCart();

    await cartPage.checkThatCartCountShouldBe(productNames.length);
    await cartPage.checkThatCartContainsProducts(productNames);
  });

  test("removes a product from the inventory page", async () => {
    const removedProduct = "Sauce Labs Backpack";
    const remainingProduct = "Sauce Labs Bike Light";
    const productNames = [removedProduct, remainingProduct];

    for (const [index, productName] of productNames.entries()) {
      await inventoryPage.addProductToCart(productName);
      await inventoryPage.checkThatCartCountShouldBe(index + 1);
    }

    await inventoryPage.removeProductFromCart(removedProduct);
    await inventoryPage.checkThatCartCountShouldBe(1);
    await inventoryPage.openCart();

    await cartPage.checkThatCartCountShouldBe(1);
    await cartPage.checkThatCartContainsProducts([remainingProduct]);
  });

  test("removes products from the cart page until it is empty", async () => {
    const firstProduct = "Sauce Labs Backpack";
    const secondProduct = "Sauce Labs Bike Light";
    const productNames = [firstProduct, secondProduct];

    for (const [index, productName] of productNames.entries()) {
      await inventoryPage.addProductToCart(productName);
      await inventoryPage.checkThatCartCountShouldBe(index + 1);
    }
    await inventoryPage.openCart();

    await cartPage.removeProductFromCart(firstProduct);
    await cartPage.checkThatCartCountShouldBe(1);
    await cartPage.checkThatCartContainsProducts([secondProduct]);

    await cartPage.removeProductFromCart(secondProduct);
    await cartPage.checkThatCartIsEmpty();
  });
});
