import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, checkoutInfo } from './test-data';

// NOTE ON TEST ISOLATION:
// Each test below gets its own fresh browser context automatically (Playwright
// creates a new context per test by default). That's what prevents the classic
// "flaky test" scenario where two tests share cart/session state and interfere
// with each other when run in parallel. We never reuse a page/context across
// tests here — each test logs in, builds its own cart state, and tears down
// cleanly when it finishes.

test.describe('Checkout flow', () => {
  test('single product checkout completes successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
    await inventoryPage.goToCart();

    await cartPage.expectItemCount(1);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test('multi-product checkout completes successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.expectCartCount(2);
    await inventoryPage.goToCart();

    await cartPage.expectItemCount(2);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });
});
