export class LoginPage{
    constructor(page){
        this.page=page
        this.username=page.locator('#user-name')
        this.password=page.locator('#password')
        this.loginbutton=page.locator('#login-button')

    }
    async goto(){
        await this.page.goto("https://www.saucedemo.com/")
    }

    async validateCredentialLogin(){
        await this.username.fill("standard_user")
        await this.password.fill("secret_sauce")
        await this.loginbutton.click()
        

    }
}