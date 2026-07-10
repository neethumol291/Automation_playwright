import { test, expect } from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { AddToCart } from '../Pages/AddToCart'

test('E2E Testing-add to cart ', async ({ page }) => {
    const loginpage = new LoginPage(page)
    const addtocart = new AddToCart(page)

    await loginpage.goto()
    await loginpage.validateCredentialLogin()
    await addtocart.addItemToCart()
    await addtocart.cartButtonClick()
    await addtocart.verifyItemAddedToCart()
})