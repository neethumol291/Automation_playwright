import{test,expect} from '@playwright/test'
const dataset=require('../Utils/parameterisedLogin.json')
for(const data of dataset)   //will be executed 2 times as there is 2 entries in parameterised login
test(`Invalid Login for ${data.username} ${data.password}`,async({page})=>{
    
    await page.goto("https://www.saucedemo.com/")
    
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill(data.username)
    const password=page.locator("//input[@id='password']")
    await password.fill(data.password)
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()


})