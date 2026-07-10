import{test,expect} from '@playwright/test'
test("Multiple window handling",async({page,context})=>{
    await page.goto("https://demo.guru99.com/popup.php")
    const newWindow=context.waitForEvent('page')//starts waiting for a new window which is not yet opened
    const clickElement=page.locator("//a[text()='Click Here']")
    //await clickElement.click()
    const secondWindow=await newWindow //waiting until the 2nd page is created
    await secondWindow.waitForLoadState()
    const emailBox=secondWindow.locator("//input[@name='emailid']")
    await emailBox.fill("neethumol291@gmail.com")
    const submitButton=secondWindow.locator("//input[@value='Submit']")
    submitButton.click()

})

