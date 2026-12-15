import { test, expect } from '@playwright/test';
import { CarwaleHomePage } from '../pages/Carwale/carwalePages';

test.describe('CarWale Tata Punch scenario', () => {
  test('search Tata Punch, open Smart variant, and capture specifications', async ({ page }, testInfo) => {
    const carwale = new CarwaleHomePage(page, testInfo);

    await carwale.navigate();
    await carwale.searchTataPunch();
    await carwale.openTataPunchDetails();
    await carwale.openVariants();
    await carwale.openFirstVariant();
    await carwale.openSpecifications();

    const details = await carwale.verifyAndCaptureFuelAndEngine();
    expect(details.fuelType).toBe('Petrol');
    expect(details.engine).toContain('1199 cc');

    await testInfo.attach('tata-punch-specifications', {
      body: `Fuel Type: ${details.fuelType}\nEngine: ${details.engine}`,
      contentType: 'text/plain',
    });
  });
});
