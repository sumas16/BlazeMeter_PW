
const { test, expect } = require('@playwright/test');

test('locator test', async({page}) =>{

    await page.goto("https://www.naukri.com/");

    await expect(page.locator('[class*=Submit]')).toBeVisible(); // classname


     let jobHai = page.locator('[title="JobHai.com"]');

    await jobHai.scrollIntoViewIfNeeded();

    await jobHai.waitFor("visible")
    await jobHai.click();




    /*

    await page.locator('#register_Layer').click(); // id

    await page.locator("[id='name']").fill("Ananya"); // id in another method

    console.log(await page.locator("text=Create your Naukri profile").isEnabled()); // true

    console.log(await page.locator("text=Register now").isEnabled()); // false
 
    await page.locator('[type="password"]').click();
    await page.locator('[type="password"]').fill("nsdfgsdfh");


    await page.locator('css=input[placeholder="Enter your mobile number"]').click();
    await page.locator('css=input[placeholder="Enter your mobile number"]').fill("955622255");


    await page.locator('xpath=//input[@id="email"]').click();
    await page.locator("//input[@placeholder='Tell us your Email ID']").fill("hello@gmail.com");
*/
    await new Promise(() => {});
});
