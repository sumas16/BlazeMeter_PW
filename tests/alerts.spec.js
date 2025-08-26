import { test, expect } from '@playwright/test';


test('alerts 1', async function ({ page }) {

    await page.goto("https://www.mi.com/in/product/redmi-note-14-pro-plus-5g/buy");

    await page.locator('[aria-label="Add to cart"]').first().click();

    await page.locator(".xiaomi.icon-close").click();

    await page.locator("[class*='confirm']").click();

    await expect(page.locator('[aria-label="Shop Now >"]')).toBeVisible();

});

test('alerts 2', async function ({ page }) {

    await page.goto("https://services1.passportindia.gov.in/forms/PreLogin");

    await page.getByTestId("text-input-outlined").fill("dfadsahsd");
    await page.getByText("Continue").click();

    page.on('dialog', async dialog =>{
        const alertText = dialog.message();
    console.log('Alert message:', alertText);

        dialog.accept();
    }) ;
    await new Promise(() => {});

});