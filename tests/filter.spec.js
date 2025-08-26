import { test, expect } from '@playwright/test';


test('filtering and chaining locators', async function ({ page }) {

    await page.goto("https://www.flipkart.com/television-store");
    
    console.log(await page.locator(".wjcEIp").filter({hasText:'iFFALCON by TCL U65 138 cm (55 inch) Ultra HD (4K) LED Smart Goog...'}).isVisible());

    console.log(await page.locator(".Ip5wZF").nth(0).locator(".Nx9bqj").textContent())
});