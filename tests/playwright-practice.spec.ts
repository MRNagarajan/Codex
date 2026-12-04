import { expect, test } from 'playwright/test';
import { PlaywrightPracticePage } from '../src/pages/playwright-practice.page.js';

test('opens the Playwright practice page in Chrome', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);

  await practicePage.open();

  await expect(practicePage.pageHeading).toBeVisible();
  await expect(practicePage.usernameInput).toBeVisible();
  await expect(practicePage.acceptTermsCheckbox).toBeVisible();
});
