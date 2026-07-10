import{test,expect} from '@playwright/test'
test("calender Validation ", async({page})=>{
    await page.goto("https://selenium.qabible.in/date-picker.php")
    const dateField=page.locator('#single-input-field')
    await dateField.click()

    const targetYear=1997 //define target year

    //wait for calender o appear
    await expect(page.locator('.datepicker-dropdown')).toBeVisible() //calder visile aavan tme koduthu
    //const selectDate=page.locator('.datepicker-switch:visible')
    const selectDate=page.locator('.datepicker-switch').first()
    selectDate.click()
    selectDate.click()
    let attempts=10
    while(attempts--){
        const decadeText=await selectDate.innerText()
        const startYear=parseInt(decadeText.split('-')[0].trim())
        if(targetYear>=startYear  && targetYear<=startYear+9) break
        const leftArrow=page.locator('.prev').first().click()
        await page.locator('.year:visible').filter({hasText:1997}).click()
        await page.locator('.month:visible').filter({hasText:Oct}).click()
        

    }
})