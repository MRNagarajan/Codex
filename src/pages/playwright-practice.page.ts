import type { Locator, Page } from 'playwright';

export class PlaywrightPracticePage {
  static readonly url =
    'https://testautomationpractice.blogspot.com/p/playwrightpractice.html';

  readonly pageHeading: Locator;
  readonly usernameInput: Locator;
  readonly acceptTermsCheckbox: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly productSearchInput: Locator;
  readonly logoImage: Locator;

  constructor(private readonly page: Page) {
    this.pageHeading = page.getByRole('heading', { name: 'PlaywrightPractice' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username:' });
    this.acceptTermsCheckbox = page.getByRole('checkbox', { name: 'Accept terms' });
    this.fullNameInput = page.getByPlaceholder('Enter your full name');
    this.emailInput = page.getByLabel('Email Address:');
    this.productSearchInput = page.getByRole('searchbox', {
      name: 'Search products...',
    });
    this.logoImage = page.getByAltText('logo image');
  }

  async open(): Promise<void> {
    await this.page.goto(PlaywrightPracticePage.url, { waitUntil: 'domcontentloaded' });
    await this.pageHeading.waitFor({ state: 'visible' });
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async acceptTerms(): Promise<void> {
    await this.acceptTermsCheckbox.check();
  }

  async enterFullName(name: string): Promise<void> {
    await this.fullNameInput.fill(name);
  }

  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async searchProducts(query: string): Promise<void> {
    await this.productSearchInput.fill(query);
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
  }

  async hasImportantLocatorText(): Promise<boolean> {
    return this.page.getByText('important', { exact: true }).isVisible();
  }

  async isLogoVisible(): Promise<boolean> {
    return this.logoImage.isVisible();
  }
}
