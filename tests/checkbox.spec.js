import { test, expect } from '@playwright/test';

test("handling checkbox test", async ({ page }) => {

    let url = "https://app.termly.io/user/sign-up";
    await page.goto(url);

    let tcCheckbox = page.locator("[data-testid='cb-ui']").last();
    await tcCheckbox.check();

    for (let i = 1; i <=5; i++) {
        if (await tcCheckbox.isChecked()) {
            await tcCheckbox.uncheck();
            console.log("inside");
        }
        else {
            await tcCheckbox.check();
        }
    }
    //await new Promise(function () { }); 
});

test("handling check box test 2", async ({ page }) => {

    let url = "https://www.flipkart.com/search?q=mobiles&as=on&as-show=on&otracker=AS_Query_TrendingAutoSuggest_1_0_na_na_na&otracker1=AS_Query_TrendingAutoSuggest_1_0_na_na_na&as-pos=1&as-type=TRENDING&suggestionId=mobiles&requestId=f1751015-e677-49da-b707-26ff6394d07a";

    await page.goto(url);

    await page.locator("text='Apple'").click();

    await new Promise(function () { }); 
});