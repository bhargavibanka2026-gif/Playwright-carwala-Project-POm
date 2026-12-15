import { expect, Locator, Page } from '@playwright/test';

/** Page actions for the CarWale Kia Carens Clavis offer journey. */
export class KiaCarensClavisPage {
  readonly page: Page;
  readonly newCarsMenu: Locator;
  readonly findNewCars: Locator;
  readonly kiaBrand: Locator;
  readonly search: Locator;
  readonly priceSuggestion: Locator;
  readonly yearEndOffers: Locator;
  readonly city: Locator;
  readonly area: Locator;
  readonly confirmLocation: Locator;
  readonly offerPanel: Locator;
  readonly mobile: Locator;
  readonly fullName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newCarsMenu = page.getByText('NEW CARS', { exact: true });
    this.findNewCars = page.getByRole('link', { name: 'Find New Cars' });
    this.kiaBrand = page.getByRole('link', { name: 'Kia Cars Kia' });
    this.search = page.getByPlaceholder('Search', { exact: true });
    this.priceSuggestion = page.getByRole('listitem').filter({ hasText: /^Kia Carens Clavis Price$/ });
    this.yearEndOffers = page.getByRole('button', { name: 'Get Year End Offers', exact: true });
    this.city = page.getByRole('textbox', { name: 'Type your City or Enter Pincode' });
    this.area = page.getByRole('textbox', { name: 'Type your Area or Enter Pincode' });
    this.confirmLocation = page.getByRole('button', { name: 'Confirm', exact: true });
    this.offerPanel = page.locator('#leadform-popup-container');
    this.mobile = this.offerPanel.locator('input[type="tel"]');
    this.fullName = this.offerPanel.locator('input[autocomplete="name"]');
  }

  /** Open the home page and check that it loaded. */
  async navigate() {
    await this.page.goto('https://www.carwale.com/', { waitUntil: 'load' });
    await expect(this.page).toHaveTitle(/CarWale/i);
    await expect(this.newCarsMenu).toBeVisible();
    const english = this.page.getByRole('radio', { name: 'Continue in English' });
    await english.waitFor({ state: 'visible', timeout: 5000 }).catch(() => undefined);
    if (await english.isVisible()) {
      await this.page.getByText('Continue in English', { exact: true }).click();
    }
  }

  /** Open the New Cars menu and select Find New Cars. */
  async openNewCars() {
    await this.newCarsMenu.click();
    // A first click can dismiss the language selector instead of opening the menu.
    if (!(await this.findNewCars.isVisible())) {
      await this.newCarsMenu.click();
    }
    await expect(this.findNewCars).toBeVisible({ timeout: 10000 });
    await this.findNewCars.click();
    await expect(this.page).toHaveURL(/\/new-cars\//);
    await expect(this.page.getByRole('heading', { name: 'All Brands' })).toBeVisible();
  }

  /** Select Kia from All Brands. */
  async openKia() {
    await this.kiaBrand.click();
    await expect(this.page).toHaveURL(/\/kia-cars\//);
    await expect(this.page.getByRole('heading', { name: 'Kia Cars', exact: true })).toBeVisible();
  }

  /** Search for the model and open its price suggestion. */
  async searchCarensClavisPrice() {
    await this.search.fill('Kia Carens Clavis');
    await expect(this.priceSuggestion).toBeVisible({ timeout: 10000 });
    await this.priceSuggestion.click();
    await expect(this.page).toHaveURL(/\/kia-cars\/carens-clavis\//);
    await expect(this.page.getByRole('heading', { name: 'Kia Carens Clavis Price', exact: true })).toBeVisible();
  }

  /** Open the offer panel and select a location if prompted. */
  async openOffers() {
    await this.yearEndOffers.click();
    // A fresh session may require a city and area before showing the offer form.
    await expect(this.city.or(this.mobile)).toBeVisible({ timeout: 15000 });
    if (await this.city.isVisible()) {
      await this.city.fill('Mumbai');
      await this.page.getByText('Mumbai, Maharashtra', { exact: true }).click();
      await this.area.fill('Andheri');
      await this.page.getByText('Andheri (W) - Mumbai').click();
      await this.confirmLocation.click();
    }
    await expect(this.offerPanel).toBeVisible({ timeout: 10000 });
    await expect(this.offerPanel.getByText('Kia Carens Clavis', { exact: true })).toBeVisible();
    await expect(this.mobile).toBeVisible();
  }

  /** Fill the contact details without submitting the offer request. */
  async fillContactDetails(phone: string, name: string) {
    await this.mobile.fill(phone);
    await expect(this.fullName).toBeVisible({ timeout: 15000 });
    await this.fullName.fill(name);
    await expect(this.mobile).toHaveValue(phone);
    await expect(this.fullName).toHaveValue(name);
  }
}
