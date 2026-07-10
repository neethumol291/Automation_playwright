import{test,expect} from '@playwright/test'
test("Static Visual testing ",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForLoadState('networkidle')  //page full load aavvan
    await expect(page).toHaveScreenshot('sauceDemo.png',{
        threshold:0.02,
        maxDiffPixels:10
    })
   
    })
    