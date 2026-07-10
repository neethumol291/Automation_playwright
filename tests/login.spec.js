import{test,expect} from "@playwright/test";
import{faker, Faker} from "@faker-js/faker"
//hooks is a special function that lets u run code automatically at acertain stage og your test in playwright
test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/")
})
test('@smoke @sanity User Login using Valid Credentials',async({page})=>{
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill("standard_user")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret_sauce")
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})
test('@smoke User Login using Invalid Credentials',async({page})=>{
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill("standard")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret")
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/')
})
test("User Login using valid username and Invalid password",async({page})=>{
    const userName=page.locator("//input[@id='user-name']")
    await userName.fill("standard_user")
    const password=page.locator("//input[@id='password']")
    await password.fill("secret")
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/')
})

test.only("User Login using In valid username and valid password",async({page})=>{
    const invalidusername =faker.internet.username()
    const invalidpassword =faker.internet.password()

    const userName=page.locator('#user-name')
    await userName.fill(invalidusername)
    const password=page.locator('#password')
    await password.fill(invalidpassword)
    const button_Login=page.locator("//input[@id='login-button']")
    await button_Login.click()
    await expect(page).toHaveURL('https://www.saucedemo.com/')
})