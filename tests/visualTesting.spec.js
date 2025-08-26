import { test, expect } from "@playwright/test";
const fs = require('fs');
const PNG = require('pngjs').PNG;
import pixelmatch from 'pixelmatch';


test("Visual testing", async ({ page }) => {
    await page.goto('https://kirana-wala.com/');

 
    const PromoBannerText = page.locator('[data-ux="PromoBannerText"]');

    await expect(PromoBannerText).toBeVisible();
    await PromoBannerText.screenshot({ path: 'watch.png' });

    const img1 = PNG.sync.read(fs.readFileSync('PromoBannerText.png'));
    const img2 = PNG.sync.read(fs.readFileSync('watch.png'));
    const { width, height } = img1;

    const diff = new PNG({ width, height });

    const numDiffPixels = pixelmatch(
        img1.data, img2.data, diff.data, width, height,
        { threshold: 0.1 }
    );

    fs.writeFileSync('diff.png', PNG.sync.write(diff));
    console.log(`Found ${numDiffPixels} pixel differences`);

});

test("full screen test", async ({page})=>{

    await page.goto("https://www.blazemeter.com/");

    await page.screenshot({path: "blazemeter.png"});

    expect(await page.screenshot()).toMatchSnapshot("blazemeter.png");

});