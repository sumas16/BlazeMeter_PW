import { test, expect } from '@playwright/test';
    
    
    test('frame switch', async function ({ page }) {
    
        await page.goto("https://resume.naukri.com/");

        await page.locator(".chatbotIcon").click();

        const frameContext =  page.frameLocator("#chatIframe");

        await frameContext.getByText("No, Thanks").click();
    
        await expect(frameContext.locator(".human.botui-message-content.text")).toContainText("No, Thanks");


    });
