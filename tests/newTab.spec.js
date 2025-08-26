import {test, expect} from '@playwright/test';


test('new tab handling', async function({context}){


    const page = await context.newPage();
    await page.goto("https://www.flipkart.com/television-store");

    let tv= page.locator(".wjcEIp").nth(0);
    
    const [page2] = await Promise.all([  // this means wait for all promises to be fulfilled or rejected within this block. if fulfilled this block passes. if rejected it will fail. wait till pending is over
        context.waitForEvent('page'),
        tv.click()

    ]);
    //const page2 = context.waitForEvent('page'); // saying wait for click action to happen so u give context to page2
    //tv.click(); // action to open new tab
    let tvName = page2.locator('.VU-ZEz');

   // console.log(await tvName.textContent());
    await expect( tvName).toContainText("iFFALCON") // validate if its same

    let price = await page2.locator(".Nx9bqj.CxhGGd").textContent();
    console.log(price)

    let offerPrice = await page.locator(".Nx9bqj").first().textContent();

    console.log(offerPrice)

    expect(offerPrice).toBe(price)

});