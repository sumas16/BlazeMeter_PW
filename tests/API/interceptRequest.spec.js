import { expect, test } from '@playwright/test';

var email = process.env.email;
var password = process.env.password;

test('Intercept api request', async function ({ page }) {


    await page.goto('https://kirana-wala.com/m/login');

    console.log(email + " " + password)
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', password);
    await page.click('button[type="submit"]');

    await page.click('[data-aid="PRODUCT_CARD_NAME_RENDERED_Tide Double Power"]');
    await page.locator("#addtocart-btn-3").click();

    // intercepting request -- browser make api call -> intercept the request and pass your request -> validate new response
    await page.route("https://ddbf4fe0-3ccd-46fe-a035-8136fccd0b11.mysimplestore.com/api/v2/countries?per_page=300", async route =>
        route.continue({ url: "https://ddbf4fe0-3ccd-46fe-a035-8136fccd0b12.mysimplestore.com/api/v2/countries?per_page=300" }));

    let dropdownSelector = "#ship_address_country_id";
    await page.locator("#checkout-btn").click();
    await page.waitForSelector(dropdownSelector);

     expect(await page.locator(`${dropdownSelector}`).textContent()).toBe("");
    //await new Promise(() => { });

});
