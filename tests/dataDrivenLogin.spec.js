import{test,expect} from '@playwright/test'
const data=require('../Utils/loginCredentials.json')
test("Data drven Testing-Login Using Valid credentials",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const userNameValue=data.userName
    const passwordValue=data.password
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill(userNameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordValue)
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()


})