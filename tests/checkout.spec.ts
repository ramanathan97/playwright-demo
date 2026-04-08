import { test, expect } from '../src/fixtures/page-fixtures';
import { checkoutData } from '../src/data/checkout';
import { users } from '../src/data/users';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ authenticatedPage, inventoryPage, cartPage }) => {
    // authenticatedPage fixture handles login
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.goToCart();
    await cartPage.checkout();
  });

  test('should display checkout step one title', async ({ checkoutPage }) => {
    const title = await checkoutPage.getPageHeader();
    expect(title).toBe('Checkout: Your Information');
  });

  test('should show error when first name is empty', async ({ checkoutPage }) => {
    const { lastName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation('', lastName, postalCode);
    await checkoutPage.clickContinue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(checkoutData.errorMessages.firstNameRequired);
  });

  test('should show error when last name is empty', async ({ checkoutPage }) => {
    const { firstName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, '', postalCode);
    await checkoutPage.clickContinue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(checkoutData.errorMessages.lastNameRequired);
  });

  test('should show error when postal code is empty', async ({ checkoutPage }) => {
    const { firstName, lastName } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, lastName, '');
    await checkoutPage.clickContinue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain(checkoutData.errorMessages.postalCodeRequired);
  });

  test('should proceed to checkout step two', async ({ checkoutPage, page }) => {
    const { firstName, lastName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL(/checkout-step-two/);
    const title = await checkoutPage.getPageHeader();
    expect(title).toBe('Checkout: Overview');
  });

  test('should display order summary on step two', async ({ checkoutPage }) => {
    const { firstName, lastName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    const itemCount = await checkoutPage.getSummaryItemCount();
    expect(itemCount).toBe(1);
    const total = await checkoutPage.getSummaryTotal();
    expect(total).toContain('Total:');
  });

  test('should complete the order successfully', async ({ checkoutPage, page }) => {
    const { firstName, lastName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    await expect(page).toHaveURL(/checkout-complete/);
    const header = await checkoutPage.getCompleteHeader();
    expect(header).toBe(checkoutData.successMessages.orderComplete);
  });

  test('should navigate back to products after order completion', async ({ checkoutPage, page }) => {
    const { firstName, lastName, postalCode } = checkoutData.validInfo;
    await checkoutPage.fillInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/inventory/);
  });
});

test.describe('End-to-End Purchase Flow', () => {
  test('should complete a full purchase with multiple items', async ({ page, loginPage, inventoryPage, cartPage, checkoutPage }) => {
    const { username, password } = users.standardUser;
    await loginPage.goto();
    await loginPage.login(username, password);

    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(3);
    await inventoryPage.addItemToCartByIndex(5);
    const badge = await inventoryPage.getCartBadgeCount();
    expect(badge).toBe('3');

    await inventoryPage.goToCart();
    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(3);

    await cartPage.checkout();
    const { firstName, lastName, postalCode } = checkoutData.alternateInfo;
    await checkoutPage.fillInformation(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    const summaryCount = await checkoutPage.getSummaryItemCount();
    expect(summaryCount).toBe(3);

    await checkoutPage.clickFinish();
    const header = await checkoutPage.getCompleteHeader();
    expect(header).toBe(checkoutData.successMessages.orderComplete);

    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/inventory/);
  });
});
