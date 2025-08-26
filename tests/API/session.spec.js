import { expect, test } from "@playwright/test";

let webContext;

test.beforeAll("session storage", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://kirana-wala.com/m/login?r=%2Fm%2Faccount');
    await page.fill('input[name="email"]', 'akshayathetrainer@gmail.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForLoadState();
    await context.storageState({ path: 'sessionStorage.json' });
    webContext = await browser.newContext({ storageState: 'sessionStorage.json' });
    page.close();
});

test("login with stored session", async () => {
    const page1 = await webContext.newPage();

    await page1.goto('https://kirana-wala.com');

   await page1.locator('[data-aid="MEMBERSHIP_ICON_DESKTOP_RENDERED"][role="button"][id="3"]').click();


   await page1.getByText("My Account").nth(1).click();

   await expect(page1.getByText("Edit Profile")).toBeVisible();
})