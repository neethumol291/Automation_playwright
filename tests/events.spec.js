import{test,expect} from '@playwright/test'
test ("Events in playwright ",async({page})=>{
    await page.goto("https://selenium.qabible.in/")
    const otherOption=page.locator('#others').hover()

})