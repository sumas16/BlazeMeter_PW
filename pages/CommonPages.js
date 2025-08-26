import { BM_HomePage } from "./BM_HomePage";
import { LoginPage } from "./LoginPage";

export class CommonPages {

    //constructor to initialize locators and to have page objects

    constructor(page) {

        this.page = page; 

        this.loginPage = new LoginPage(page);
        this.BM_homePage = new BM_HomePage(page);

    }

    // open blaze meter website
    async openBlazeMeter(url){
        await this.page.goto(url);
        await this.page.waitForLoadState();

    }

    // take screenshot and label it
    async screenshot(page, testInfo, label){
        await testInfo.attach(`screenshot after step ${label}`,{
            body: await page.screenshot(),
            contentType: 'image/png'
        });
    }

}