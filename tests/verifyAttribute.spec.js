import {test, expect} from '@playwright/test';


test('Attribute validaton', async function({page}){


    await page.goto("https://www.couponzguru.com/");
       await expect(page.locator("#myCarousel")).toHaveAttribute("class", "carousel slide"); // vlidate the attributes

});