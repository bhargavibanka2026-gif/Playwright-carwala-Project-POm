import { test } from '@playwright/test';
import { KiaCarensClavisPage } from '../pages/Carwale/kiaCarensClavisPage';

test('open Kia Carens Clavis year-end offers and fill contact details', async ({ page }) => {
  test.setTimeout(90000);
  const carwale = new KiaCarensClavisPage(page);

  const phone = process.env.CARWALA_KIACARENSFORM_PHONENUM;
  if (!phone) {
    throw new Error('CARWALA_KIACARENSFORM_PHONENUM is not set');
  }

  await carwale.navigate();
  await carwale.openNewCars();
  await carwale.openKia();
  await carwale.searchCarensClavisPrice();
  await carwale.openOffers();
  await carwale.fillContactDetails(phone, 'Test User');
  // Deliberately do not submit the form or request an OTP.
});
