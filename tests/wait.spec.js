import {test,expect} from '@playwright/test'
test("waits is playwright",async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await page.waitForLoadState('networkidle')
    await page.waitForLoadState('networkidle')
    const messageEnter=page.locator('#single-input-field')
    await messageEnter.fill("Neethu")
})

