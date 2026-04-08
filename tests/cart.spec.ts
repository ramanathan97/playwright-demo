import { test, expect } from '../src/fixtures/page-fixtures';

test.describe('Cart Page', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    // authenticatedPage fixture handles login automatically
  });

  test('should display cart page title', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goToCart();
    const title = await cartPage.getPageHeader();
    expect(title).toBe('Your Cart');
  });

  test('should show added items in cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(1);
    await inventoryPage.goToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  test('should remove item from cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.goToCart();
    await cartPage.removeItemByIndex(0);
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });

  test('should continue shopping from cart', async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

  test('should proceed to checkout from cart', async ({ inventoryPage, cartPage, page }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('should persist cart items after navigating away and back', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(2);
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await inventoryPage.goToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });
});
