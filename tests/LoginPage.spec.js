import{test,expect} from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";

test('User Login using Valid Credentials',async({page})=>{
    const loginPage=new LoginPage(page)
    await loginPage.goto()
    await loginPage.validateCredentialLogin()
})