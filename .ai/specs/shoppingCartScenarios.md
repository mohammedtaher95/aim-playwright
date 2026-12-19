# Shopping Cart Scenarios

## Why

Adding and removing products is a core shopping-cart flow, and regressions can leave the cart badge and cart contents out of sync. Focused end-to-end coverage will verify that inventory actions and cart-page actions both update the visible cart state correctly.

## What

Add Playwright end-to-end scenarios for adding products to the cart and removing them from either the inventory page or cart page. Reuse the project's existing page-object model and verify the cart badge, product rows, and quantities at each relevant step.

## Constraints

### Must

- Use `@playwright/test` and the existing page-object pattern.
- Use the `standard_user` credentials from `fixtures/existingUsers.ts`.
- Reuse and extend `InventoryPage` and `CartPage` rather than introducing a separate cart abstraction.
- Use product-scoped accessible button names (`Add to cart` and `Remove`) so actions target the intended item.
- Keep each test isolated with a fresh browser context and navigate through the existing `LoginPage` flow.
- Verify cart contents and badge state after every add or remove operation covered by a scenario.

### Must Not

- Add dependencies, change application behavior, or modify unrelated tests and page classes.
- Assert implementation details that are not necessary for the user-visible cart behavior.
- Continue into checkout; checkout/order submission is covered by the existing order flow.

### Out of Scope

- Product sorting, checkout, order submission, and cart persistence across logout or browser sessions.
- Other SauceDemo user types and product-detail-page cart actions.

## Current State

SauceDemo was explored at `https://www.saucedemo.com/` using `standard_user` / `secret_sauce`.

- Relevant files: `pages/inventoryPage.ts`, `pages/cartPage.ts`, `pages/loginPage.ts`, `fixtures/existingUsers.ts`, `tests/order.spec.ts`, `playwright.config.ts`
- `InventoryPage.addProductToCart(productName)` already scopes the product and checks that its button changes to `Remove`. `InventoryPage.openCart()` opens the cart.
- `CartPage.checkThatCartContainsProducts(productNames)` verifies the cart URL, heading, product rows, and quantity `1`; `CartPage` does not yet expose a remove action or cart-badge assertion.
- Existing tests instantiate page objects with the Playwright `page` fixture, use the `LoginPage` to sign in, and use `test.describe` tags.
- Observed behavior: adding products updates the cart button count; cart rows show each selected product with quantity `1`; removing a product from the inventory or cart removes that row and decrements the count; removing the final product leaves the cart page open with no product rows and an empty cart button.

## Tasks

### T1: Add cart-state page-object actions and assertions

What: Extend `InventoryPage` and `CartPage` with the minimal locators/actions/assertions needed to verify the cart badge and remove a named product from either page. The inventory remove action should be product-scoped. The cart remove action should be scoped to the matching cart row. Cart assertions should verify the expected number of rows, exact selected product names, and quantity `1` for each product; also support asserting an empty cart.

Files: `pages/inventoryPage.ts`, `pages/cartPage.ts`

Verify: Run the targeted shopping-cart spec after T2 and confirm all page-object checks pass against SauceDemo.

### T2: Cover adding and removing cart products

What: Add `tests/shoppingCart.spec.ts` with a `Shopping Cart Tests` describe group and `@Cart` / `@Regression` tags. Sign in as `standard_user` before each test using the existing login and inventory page objects. Include these scenarios:

1. Add one product from inventory; verify its inventory action changes to `Remove`, the cart badge shows `1`, and the cart contains that product once with quantity `1`.
2. Add two distinct products; verify the badge shows `2` and both products appear in the cart with quantity `1`.
3. Add two distinct products, remove one from the inventory page, then open the cart; verify the badge shows `1` and only the other product remains.
4. Add two distinct products, open the cart, and remove them one at a time; after the first removal verify the badge and cart show only the remaining product, then verify the final removal leaves zero rows and an empty cart badge.

Files: `tests/shoppingCart.spec.ts`

Verify: `yarn playwright test tests/shoppingCart.spec.ts --project=chromium`

## Validation

- `yarn playwright test tests/shoppingCart.spec.ts --project=chromium`
- `yarn lint`
- Manual check: On SauceDemo, sign in as `standard_user`, add two products, remove one from inventory and the other from the cart, and verify the badge count and cart rows update to empty.
