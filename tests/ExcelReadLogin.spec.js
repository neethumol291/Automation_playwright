import{test,expect} from "@playwright/test";
const {getTestData}=require('../Utils/ExcelRead')
const loginData=getTestData()
test('User Login using Excel',async({page})=>{
    for(const user of loginData){
    await page.goto("https://www.saucedemo.com/")
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill(user.Username)
    const password=page.locator("//input[@id='password']")
    await password.fill(user.Password)
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
}
})