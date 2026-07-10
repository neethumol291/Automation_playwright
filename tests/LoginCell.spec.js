import{test,expect} from "@playwright/test";
const {getCellData}=require('../Utils/ExcelRowCol')
//const loginData=getCellData()
test('User Login using Excel',async({page})=>{
    const username=getCellData(2,1)
    const password=getCellData(2,2)
    await page.goto("https://www.saucedemo.com/")
    await page.fill("//input[@id='user-name']",username)
    await page.fill("//input[@id='password']",password)
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

}) 