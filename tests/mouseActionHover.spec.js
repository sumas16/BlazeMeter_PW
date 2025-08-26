import { test, expect } from '@playwright/test';


test('mouse hover action', async function ({ page }) {

    await page.goto("https://flipkart.com");

    await expect(page.locator("[title='Orders']")).toBeHidden();
    await page.locator('[class="_1TOQfO"][title="Login"]').hover();
    await expect(page.locator("[title='Orders']")).toBeVisible();

});