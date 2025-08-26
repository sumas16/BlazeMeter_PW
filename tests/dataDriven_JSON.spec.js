import { expect, test } from '@playwright/test';
let testData = JSON.parse(JSON.stringify( require("./data/testdata.json")))

test('Data driven testing using json file', async function ({ page }) {


    await page.goto('https://kirana-wala.com/m/login');

    console.log(testData.email + " " + testData.password)
    await page.fill('input[name="email"]', testData.email);
    await page.fill('input[name="password"]', testData.password);
    await page.click('button[type="submit"]');

    await page.click('[data-aid="PRODUCT_CARD_NAME_RENDERED_Tide Double Power"]');
    await page.locator("#addtocart-btn-3").click();


    let dropdownSelector = "#ship_address_country_id";
    await page.locator("#checkout-btn").click();
    await page.waitForSelector(dropdownSelector);

     expect(await page.locator(`${dropdownSelector}`).textContent()).not.toBe("");
    //await new Promise(() => { });

});
