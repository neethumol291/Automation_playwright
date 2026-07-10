import {test,expect} from '@playwright/test'  
test("Locators in playwright",async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const messageBox=page.locator('#button-one') //id locator
    const inputBox=page.locator('.form-control')  //class locator
    const inputBox2=page.locator("//button[@id='button-two']")  //xpath locator
    const messageField=page.locator('#single-input-field')
    //await messageField.type("neethu")
    //await messageField.type("Ajith")//existing data de koode thanne puthiya text add on ayi varum
    //keep exixsting value unless cleared
    await messageField.fill("neethu")
    //await messageField.fill("Ajith")       //existing data will be cleared
    await messageBox.click()


})

//special locators in playwright
test.only("Special loacators in playwright",async({page})=>{
    await page.goto("https://groceryapp.uniqassosiates.com/admin/login")
    const username=page.locator("//input[@name='username']")
    await username.fill("admin")
    const password=page.locator("//input[@name='password']")
    await password.fill("admin")
    const signinbutton=page.locator("//button[@type='submit']")
    await signinbutton.click()
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
    //await page.getByRole('button',{name:'Active'}).nth(4).click()     //get byrole
    //await page.locator("span[@class='badge bg-success']").nth(4).click()//xpath

    await page.getByText('Active').nth(6).click()


})
