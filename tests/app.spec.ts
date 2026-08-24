import { test, expect } from '@playwright/test';

test('Flipkart Chrome search and Duroflex product flow', async ({ page }) => {
  await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.waitForTimeout(2000);

  await expect(page).toHaveTitle(/Flipkart/i);

  await page.goto('https://www.flipkart.com/search?q=sofas', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.waitForTimeout(3000);

  const productLink = page.locator('a').filter({
    hasText: /Duroflex.*(Zivo|Meadow|Ease|Easy|Plus).*2\s*Seater.*Sofa/i,
  }).first();

  await expect(productLink).toBeVisible({ timeout: 30_000 });
  await productLink.click({ timeout: 30_000 });

  await page.waitForLoadState('domcontentloaded', { timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(4000);

  await expect(page.locator('body')).toContainText(/Duroflex|Sofa/i);

  const addToCart = page.getByRole('button', { name: /add to cart/i }).first();
  const buyNow = page.getByRole('button', { name: /buy now/i }).first();

  if (await addToCart.count()) {
    await addToCart.click({ timeout: 30_000 });
    await expect(page.locator('body')).toContainText(/Cart|Added to Cart|Go to Cart/i, { timeout: 20_000 });
    return;
  }

  if (await buyNow.count()) {
    await buyNow.click({ timeout: 30_000 });
    await expect(page.locator('body')).toContainText(/Login|cart|checkout/i, { timeout: 20_000 });
    return;
  }

  const altAdd = page.locator('button').filter({ hasText: /add to cart/i }).first();
  await expect(altAdd).toBeVisible({ timeout: 20_000 });
  await altAdd.click({ timeout: 30_000 });
});

test('Flipkart login flow is ready when credentials are provided', async ({ page }) => {
  const username = process.env.FLIPKART_USERNAME?.trim();
  const password = process.env.FLIPKART_PASSWORD?.trim();

  test.skip(!username || !password, 'Set FLIPKART_USERNAME and FLIPKART_PASSWORD to run the live login flow.');

  await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.getByRole('link', { name: /login/i }).click({ timeout: 20_000 }).catch(() => {});

  const phoneInput = page.locator('input[type="text"], input[autocomplete="tel"]').first();
  if (await phoneInput.count()) {
    await phoneInput.fill(username!);
    await page.getByRole('button', { name: /request otp|continue|login/i }).first().click({ timeout: 20_000 });
  }

  const passwordInput = page.locator('input[type="password"]').first();
  if (await passwordInput.count()) {
    await passwordInput.fill(password!);
    await page.getByRole('button', { name: /login/i }).first().click({ timeout: 20_000 });
  }

  await expect(page.locator('body')).toContainText(/my account|welcome|search/i, { timeout: 30_000 });
});
