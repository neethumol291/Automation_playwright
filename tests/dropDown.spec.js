import {test,expect} from '@playwright/test'
test("Dropdown in Playwright",async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const java_DropDown=page.locator("//select[@id='dropdowm-menu-1']")
    //await java_DropDown.selectOption({index:2})
    //await java_DropDown.selectOption({value:'sql'})
    await java_DropDown.selectOption({label:'Python'})
})
test("Handling checkbox in Playwright",async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const checkBox=page.locator("//input[@value='option-1']")
    //await checkBox.click() //to click the check box
    //await checkBox.click() //uncheck
    await checkBox.check()
    await checkBox.uncheck()
})
test("Handling radio button",async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const radioButton1=page.locator("//input[@value='green']")
    await radioButton1.click()
    const radioButton2=page.locator("//input[@value='yellow']")
    await radioButton2.click()
})