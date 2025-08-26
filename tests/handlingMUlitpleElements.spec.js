import {test} from '@playwright/test';


test('Multiple elements handling', async function({page}){


    await page.goto("https://www.flipkart.com/search?sid=czl&otracker=CLP_Filters&p%5B%5D=facets.brand%255B%255D%3DSamsung&p%5B%5D=facets.brand%255B%255D%3DSONY")

   let product = page.locator('.wjcEIp');
   //console.log(await product.nth(2).textContent());

   //console.log(await product.first().textContent())

   //console.log(await product.last().textContent())

   //await page.waitForLoadState('load')
 await product.first().waitFor(); // waiting till this element is accessible
   let products = await product.allTextContents();

   console.log(products)


});