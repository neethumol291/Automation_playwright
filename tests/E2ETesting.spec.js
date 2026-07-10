import{test,expect} from '@playwright/test'
test.only('E2E Testing -SauceDemo',async({page})=>{
    //Login Page
    await page.goto("https://www.saucedemo.com/")

    await page.fill('#user-name','standard_user')
    //const username=page.locator('#user-name')
    //await username.fill("standard_user")
    const password=page.locator('#password')
    await password.fill("secret_sauce")
    const button_Login=page.locator('#login-button')
    await button_Login.click()
    //item selection-add to cart
    const element_addToCart=page.locator('#add-to-cart-sauce-labs-backpack')
    await element_addToCart.click()
    const shopping_Cart_Link=page.locator("//a[@class='shopping_cart_link']")
    await shopping_Cart_Link.click()
    const checkout_Button=page.locator('#checkout')
    await checkout_Button.click()
    //checkout page
    const firstname=page.locator('#first-name')
    await firstname.fill("neethu")
    const lastname=page.locator('#last-name')
    await lastname.fill("Ajith")
    const postalcode=page.locator('#postal-code')
    await postalcode.fill("12345")
    const continue_Button=page.locator('#continue')
    await continue_Button.click()
    const finish_Button=page.locator('#finish')
    await finish_Button.click()
    const thanku_Message=page.locator("//h2[text()='Thank you for your order!']")
    await expect(thanku_Message).toHaveText("Thank you for your order!")


})