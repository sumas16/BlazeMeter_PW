import { test, expect } from '@playwright/test';


test('smart locators', async function ({ page }) {

    await page.goto("https://kirana-wala.com/");


    //label
    await page.getByLabel("Email").fill("hello@gmail.com");

    //datatestid
    await page.getByTestId("SUBSCRIBE_SUBMIT_BUTTON_REND").click();

    //getbyRole
    console.log(await page.getByRole('heading', { name: 'Subscribe' }).innerText())


    //getbyText
    await expect(page.getByText("Refund Process:")).toBeVisible();


    //getbyPlaceHolder
    await expect(page.getByPlaceholder("Search Products")).toBeEditable();

    

});



test('alt text', async function({context}){


    const page = await context.newPage();
    await page.goto("https://www.flipkart.com/");

    //alt text
    await expect(page.getByAltText("Menu")).toBeHidden();

    
    //title
    await expect(page.getByTitle("Sign Up")).not.toBeVisible();

});