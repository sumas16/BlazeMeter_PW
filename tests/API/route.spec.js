import { test } from '@playwright/test';

let payload = {
    "countries": [
        {
            "id": 3,
            "iso_name": "OMEGA",
            "iso": "IN",
            "iso3": "IND",
            "name": "OMEGA",
            "numcode": 356,
            "states_required": true,
            "european_union_member": false,
            "localized_name": "Omega"
        },
        {
            "id": 7,
            "iso_name": "SIGMA",
            "iso": "ID",
            "iso3": "IDN",
            "name": "SIGMA",
            "numcode": 360,
            "states_required": false,
            "european_union_member": false,
            "localized_name": "Sigma"
        }
    ]
};


test('Mocking api response', async function ({ page }) {


    await page.goto('https://kirana-wala.com/m/login');
    await page.fill('input[name="email"]', 'akshayathetrainer@gmail.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    await page.click('[data-aid="PRODUCT_CARD_NAME_RENDERED_Tide Double Power"]');
    await page.locator("#addtocart-btn-3").click();

   

    let dropdownSelector = "#ship_address_country_id";
    
    // intercepting reponse -- browser makes an api call -> api response ->{ playwright} fake payload injection -> browser -> render to front end
    await page.route("https://ddbf4fe0-3ccd-46fe-a035-8136fccd0b11.mysimplestore.com/api/v2/countries?per_page=300", async route => {

        let response = await page.request.fetch(route.request());
        let body = JSON.stringify(payload);

        route.fulfill({
            response,
            body
        });
    });

     await page.locator("#checkout-btn").click();
    await page.waitForSelector(dropdownSelector);
    let options = await page.$$eval(`${dropdownSelector} option`, elements => {
    const result = [];
    for (let i = 0; i < elements.length; i++) {
      result.push({
        value: elements[i].value,
        text: elements[i].textContent
      });
    }
    return result;
  });

    console.log('Dropdown modified options:', options);

    page.locator(`${dropdownSelector}`).selectOption("SIGMA");

   // await new Promise(() => {});

});
