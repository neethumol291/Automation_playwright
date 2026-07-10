const {Given,Then,When}=require('@cucumber/cucumber')
const{chromium}=require('@playwright/test')
const {assert}=require('assert')
const {expect}=require('@playwright/test')
let browser,page

Given('the User is in Login Page',async function(){
  browser=await chromium.launch({headless:false})
  page=await browser.newPage()
  await page.goto("https://www.saucedemo.com/")
})

When('the user enter username {string} and password {string}',async function (username,password) {
    await page.fill('#user-name',username)
    await page.fill('#password',password)
})

When ('clicks on the login button',async function(){

    await page.click('#login-button')
})

Then('add two items to the cart',async function(){
    await page.click('#add-to-cart-sauce-labs-backpack')
    await page.click('#add-to-cart-sauce-labs-bike-light')
})

Then('verify the count of items added to the cart',async function () {
    const cartButton=page.locator('.shopping_cart_badge')
    await cartButton.click()
    await expect(cartButton).toHaveText("2")
    await browser.close()
})