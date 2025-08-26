const { test, expect } = require('@playwright/test');

test('validate unregistered mobile number error on Flipkart login', async ({ page }) => {
  await page.goto('https://www.flipkart.com/account/login?ret=/');

  // Enter the mobile number
  await page.locator('input.r4vIwl.BV\\+Dqf').fill('9784512036');

  // Click the "Request OTP" or "Continue" button
  await page.locator('text="Request OTP"').click();

   // Wait for the error message to appear and validate it

   const errorMsg = page.locator('.eIDgeN');
  //const errorMsg = page.locator('text=You are not registered with us. Please sign up.');
  console.log(await errorMsg.textContent());
  await expect(errorMsg).toContainText("You are not registered with us. Please sign up.");

  //await new Promise(() => {});
});