import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;
  readonly completeHeader: Locator;
  readonly errorMessage: Locator;
  readonly title: Locator;
  readonly summaryTotal: Locator;
  readonly summaryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.title = page.locator('[data-test="title"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.summaryItems = page.locator('[data-test="inventory-item"]');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  async clickBackHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  async getCompleteHeader(): Promise<string | null> {
    return this.getText(this.completeHeader);
  }

  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorMessage);
  }

  async getPageHeader(): Promise<string | null> {
    return this.getText(this.title);
  }

  async getSummaryTotal(): Promise<string | null> {
    return this.getText(this.summaryTotal);
  }

  async getSummaryItemCount(): Promise<number> {
    return this.summaryItems.count();
  }
}
