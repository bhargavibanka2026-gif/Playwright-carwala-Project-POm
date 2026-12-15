import { test } from '@playwright/test';
import { KiaCarensClavisPage } from '../pages/Carwale/kiaCarensClavisPage';

test('open Kia Carens Clavis year-end offers and fill contact details', async ({ page }) => {
  test.setTimeout(90000);
  const carwale = new KiaCarensClavisPage(page);

  await carwale.navigate();
  await carwale.openNewCars();
  await carwale.openKia();
  await carwale.searchCarensClavisPrice();
  await carwale.openOffers();
  await carwale.fillContactDetails('9999999999', 'Test User');
  // Deliberately do not submit the form or request an OTP.
});
