import { expect } from '@playwright/test'
export class AddToCart{
    constructor(page){
        this.page=page
        this.addToCartButton=page.locator("#add-to-cart-sauce-labs-backpack")
        
        this.cartButton=page.locator("//a[@class='shopping_cart_link']")
        //this.removeButton=page.locator("#remove-sauce-labs-backpack")
        //this.textAvailable=page.locator('.inventory_item_name')

    }

     async addItemToCart(){
        await this.addToCartButton.click()
    }

    async  cartButtonClick(){
        await this.cartButton.click()
    }

      async verifyItemAddedToCart(){
        await expect(this.page.locator('.inventory_item_name')).toHaveText("Sauce Labs Backpack")
        //await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
    }

    

}