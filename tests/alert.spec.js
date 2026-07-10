import {test,expect} from '@playwright/test'

test.only("Alert concept ",async({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog=>{
        expect(dialog.message()).tobe("I am a Javascript alert box!")
        await dialog.accept()
    })  //listener --making th pgm to get ready to deal with alert

})