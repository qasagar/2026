// @ts-check
const { test, expect } = require('@playwright/test');

test('home page loads, navigates to careers, and verifies Our Team Values', async ({ browser }) => {
    const context = await browser.newContext();
    await context.clearCookies();

    const page = await context.newPage();
    

    await page.goto('https://www.stridelysolutions.com/');
    console.log('Navigated to home:', page.url());

    await expect(page).toHaveURL(/stridelysolutions\.com\/?$/);

    const careersLink = page.locator(
        '//span[contains(@class, "e-n-menu-title-text") and normalize-space()="Careers"]'
    ).first();

    await expect(careersLink).toBeVisible();
    console.log('Careers link is visible');

    await careersLink.click();
    console.log('Clicked Careers link');

    await expect(page).toHaveURL(/careers/);

    await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page has loaded

    await page.evaluate(() => window.scrollBy(0, 400));
    const teamValues = page.locator("//h2[normalize-space()='Our Team Values']");
    await expect(teamValues).toBeVisible();
    console.log('Scroll Down to Our Team Values');

    await page.waitForTimeout(5000);

    
    
});