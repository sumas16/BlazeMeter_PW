const { test, expect } = require('@playwright/test');

test('Flipkart search suggestions contain "Samsung"', async ({ page }) => {
  
  await page.goto('https://www.flipkart.com/');

  const closeBtn = page.locator('button', { hasText: '✕' });
  if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }

  const searchBox = page.locator('input[type="text"][title="Search for Products, Brands and More"]');
  await searchBox.fill('Samsung');

  const suggestions = page.locator('[class*=YGcVZO]');

  await suggestions.first().waitFor();
  expect(await suggestions.count()).toBeGreaterThan(0);

  const suggestionTexts = await suggestions.allTextContents();
  
  for (const text of suggestionTexts) {
    console.log(text);
    expect(text.toLowerCase()).toContain('samsung');
  }
  });