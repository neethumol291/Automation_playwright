const {Given,When,Then} =require('@cucumber/cucumber')
const {chromium}=require('playwright')
const assert=require('assert')
const {expect}=require('@playwright/test')
let browser,page
Given('the user is on login Page',async function(){
    browser=await chromium.launch({headless:false});
    page=await browser.newPage()
    await page.goto("https://www.saucedemo.com/")

})
When('the user enters username {string} and password {string}',async function(username,password){
    await page.fill('#user-name',username)
    await page.fill('#password',password)
})
When ('clicks the login button',async function(){
    await page.click('#login-button')
})
Then('the inventory page should be displayed',async function(){
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await browser.close()

})