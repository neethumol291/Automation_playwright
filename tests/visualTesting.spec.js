import{test,expect} from '@playwright/test'
test("Visual testing using Banner Hiding",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.waitForLoadState('networkidle')  //page full load aavvan
    await page.locator('.carousel').evaluate((element)=>{
        element.style.display='none'
    })
    //to compare the ss with baseleine image
    await page.waitForTimeout(1000)
    await expect(page).toHaveScreenshot('Obsqura.png',{
        threshold:0.02,
        maxDiffPixels:1800
    })

})