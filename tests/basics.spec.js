import {test,expect} from '@playwright/test'              //official test runner for playwright
/*test('browser context playwright test',async({browser})=>{  //browser initialisation
    const context=await browser.newContext()                //browser launch
    const page =await context.newPage()                     //to launch new page 
    await page.goto("https://selenium.qabible.in/")         //loads the required url

})*/

test.only(' Page playwright test ',async({page})=>{
    await page.goto("https://selenium.qabible.in/")
    const title =await page.title()
    console.log(title)
    await expect(page).toHaveTitle("Obscura testing")
})

