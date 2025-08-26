import {test} from '@playwright/test';


test('Dropdown handling', async function({page}){


    await page.goto("https://www.flipkart.com/search?sid=czl&otracker=CLP_Filters&p%5B%5D=facets.brand%255B%255D%3DSamsung&p%5B%5D=facets.brand%255B%255D%3DSONY");

    let minPriceDropdown = page.locator(".Gn\\+jFg").first();

    await minPriceDropdown.selectOption("15000");



});