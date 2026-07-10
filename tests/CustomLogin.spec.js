import { test, expect } from '../Utils/CustomTest.js'

test('valid login', async ({ validLogin }) => {  
await expect(validLogin).toHaveURL('https://www.saucedemo.com/inventory.html')
})