import { test, expect } from '../src/fixtures/page-fixtures';
import { inventoryData } from '../src/data/inventory';

test.describe('Inventory Page', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    // authenticatedPage fixture handles login automatically
  });

  test('should display products page title', async ({ inventoryPage }) => {
    const title = await inventoryPage.getPageHeader();
    expect(title).toBe(inventoryData.pageTitle);
  });

  test('should display 6 inventory items', async ({ inventoryPage }) => {
    const count = await inventoryPage.getItemCount();
    expect(count).toBe(inventoryData.expectedItemCount);
  });

  test('should add a single item to cart', async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    const badge = await inventoryPage.getCartBadgeCount();
    expect(badge).toBe('1');
  });

  test('should add multiple items to cart', async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(1);
    await inventoryPage.addItemToCartByIndex(2);
    const badge = await inventoryPage.getCartBadgeCount();
    expect(badge).toBe('3');
  });

  test('should remove item from cart on inventory page', async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.removeItemFromCartByIndex(0);
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });

  test('should sort items by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(inventoryData.sortOptions.nameAZ);
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should sort items by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(inventoryData.sortOptions.nameZA);
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('should sort items by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(inventoryData.sortOptions.priceLowHigh);
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('should sort items by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(inventoryData.sortOptions.priceHighLow);
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('should navigate to product detail page', async ({ inventoryPage, page }) => {
    await inventoryPage.clickOnItem(0);
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toBeVisible();
  });

  test('should logout successfully', async ({ inventoryPage, page }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL(/$/);
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});
