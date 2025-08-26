import { expect } from "@playwright/test";

export class BM_HomePage {
    constructor(page) {
        this.page = page;

        //header section
        this.partner = this.page.getByRole('link', { name: 'Partners' });
        this.login = this.page.getByLabel('Log In');


    }

    async validateHomePageHeader() {
        await expect(this.partner).toBeVisible();
       // await expect(this.login).toHaveText("Log In");
    }
}