import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { parsePrice } from '../utils/helpers';

export class InventoryPage extends BasePage {
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenu = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async getPageHeader(): Promise<string | null> {
    return this.getText(this.title);
  }

  async getItemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async addItemToCartByIndex(index: number): Promise<void> {
    const item = this.inventoryItems.nth(index);
    await item.locator('button:has-text("Add to cart")').click();
  }

  async removeItemFromCartByIndex(index: number): Promise<void> {
    const item = this.inventoryItems.nth(index);
    await item.locator('button:has-text("Remove")').click();
  }

  async getItemNames(): Promise<string[]> {
    return this.inventoryItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const priceTexts = await this.inventoryItems.locator('[data-test="inventory-item-price"]').allTextContents();
    return priceTexts.map(parsePrice);
  }

  async sortBy(value: string): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async getCartBadgeCount(): Promise<string | null> {
    return this.getText(this.cartBadge);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async clickOnItem(index: number): Promise<void> {
    await this.inventoryItems.nth(index).locator('[data-test="inventory-item-name"]').click();
  }

  async logout(): Promise<void> {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }
}
