const {test, expect} = require('@playwright/test')

test('First program', async function({browser}){

    //browser context -- to say we need a new instance in this browser

    const context = await browser.newContext();
    const page =  await context.newPage();

    await page.goto("https://www.blazemeter.com/")

    expect(page).toHaveTitle('BlazeMeter Continuous Testing | BlazeMeter by Perforce')
});

test('Second program', async function({page}){


    await page.goto("https://www.blazemeter.com/")

    expect(page).toHaveTitle(/BlazeMeter/)
});