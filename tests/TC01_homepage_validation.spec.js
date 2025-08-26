import test from "@playwright/test";
import { CommonPages } from "../pages/CommonPages";

var url = process.env.url;
let commonPages;

test.beforeEach(async ({page})=>{
    commonPages = new CommonPages(page);
});

test('Validate the home page elements ',    
    { tag: ['@tc01', '@regression', '@live', '@chrome'] },
    async ({ page }) =>{

        await test.step('Given I open BlazeMeter website', async () => {
            await commonPages.openBlazeMeter(url);
        });

        await test.step('Validate the home page elements', async () => {
            await commonPages.BM_homePage.validateHomePageHeader();
            await commonPages.screenshot(page, test.info(), 'home page header');
        });
        
    });