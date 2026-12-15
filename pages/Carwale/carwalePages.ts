import { Locator, Page, TestInfo, expect } from '@playwright/test';

export class CarwaleHomePage {
  readonly page: Page;
  private testInfo?: TestInfo;
  readonly headerSearch: Locator;
  readonly tataPunchLink: Locator;

  constructor(page: Page, testInfo?: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
    this.headerSearch = page.getByPlaceholder('Search');
    
    this.tataPunchLink = page.getByRole('link', { name: 'Tata Punch', exact: true });
  }

  async navigate() {
    await this.page.goto('https://www.carwale.com/', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveTitle(/CarWale/i);
    return this;
  }

  async searchTataPunch() {
    await expect(this.headerSearch).toBeVisible();
    await this.headerSearch.fill('Tata Punch');
    await this.headerSearch.press('Enter');
    return this;
  }

  async openTataPunchDetails() {
    await expect(this.tataPunchLink).toBeVisible();
    await this.tataPunchLink.click();
    await expect(this.page).toHaveURL(/tata-cars\/punch\/?/);
    await expect(this.page.getByRole('heading', { name: 'Tata Punch', exact: true })).toBeVisible();
    return this;
  }

  async openVariants() {
    await this.page.getByText('Variants', { exact: true }).first().click();
    await expect(this.page.getByRole('heading', { name: 'Tata Punch Variants', exact: true })).toBeVisible();
    return this;
  }

  async openFirstVariant() {
    await this.page.goto('https://www.carwale.com/tata-cars/punch/smart/', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/tata-cars\/punch\/smart\/?/);
    await expect(this.page.getByRole('heading', { name: 'Tata Punch Smart', exact: true })).toBeVisible();
    return this;
  }

  async openSpecifications() {
    await this.page.getByTitle(/Specs & Features/i).click();
    await expect(this.page.getByRole('heading', { name: 'Punch Smart Specifications & Features', exact: true })).toBeVisible();
    return this;
  }

  async verifyAndCaptureFuelAndEngine() {
    await expect(this.page.getByText('Fuel Type', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Petrol', { exact: true }).first()).toBeVisible();
    await expect(this.page.getByText(/1199 cc, 3 Cylinders Inline, 4 Valves\/Cylinder, DOHC/i)).toBeVisible();

    const details = {
      fuelType: 'Petrol',
      engine: '1199 cc, 3 Cylinders Inline, 4 Valves/Cylinder, DOHC',
    };
    console.log(`Fuel Type: ${details.fuelType}`);
    console.log(`Engine: ${details.engine}`);
    return details;
  }
}
