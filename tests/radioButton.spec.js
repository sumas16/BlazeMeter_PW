import {test, expect} from '@playwright/test';


test('Radio button handling', async function({page}){


    await page.goto("https://www.flipkart.com/coocaa-s4u-plus-80-cm-32-inch-hd-ready-led-smart-coolita-tv-2025/p/itme41e93ee3c18d?pid=TVSHBFTTHBQQUMRB&lid=LSTTVSHBFTTHBQQUMRBT5UJSX&marketplace=FLIPKART&store=ckf%2Fczl&srno=b_1_1&otracker=CLP_Filters&fm=organic&iid=en_PH0sE-bngJTl5WanCkRQLRDz0dQ3Namfz-z5AxLUsz0V15WVoFaUZllyU_S1otOWp34YXqfct7Ex5irA8ngPVA%3D%3D&ppt=browse&ppn=browse&ssid=adii0n606o0000001754484462693");
   await page.locator("#pincodeInputId").fill("560045");

   await page.locator(".i40dM4").click();
    await page.locator(".qsHXPi").last().click();
    await expect(page.locator(".qsHXPi")).toBeChecked();
    
 await page.locator("[class*=gtm1So]").click();

  //  await new Promise(() => {});

});