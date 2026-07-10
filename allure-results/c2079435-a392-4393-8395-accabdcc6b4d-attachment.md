# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> User Login using In valid username and valid password
- Location: tests\login.spec.js:35:6

# Error details

```
ReferenceError: faker is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import{test,expect} from "@playwright/test";
  2  | import{Faker} from "@faker-js/faker"
  3  | //hooks is a special function that lets u run code automatically at acertain stage og your test in playwright
  4  | test.beforeEach(async({page})=>{
  5  |     await page.goto("https://www.saucedemo.com/")
  6  | })
  7  | test('@smoke @sanity User Login using Valid Credentials',async({page})=>{
  8  |     const userName=page.locator("//input[@id='user-name']")
  9  |     await userName.fill("standard_user")
  10 |     const password=page.locator("//input[@id='password']")
  11 |     await password.fill("secret_sauce")
  12 |     const button_Login=page.locator("//input[@id='login-button']")
  13 |     await button_Login.click()
  14 |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
  15 | })
  16 | test('@smoke User Login using Invalid Credentials',async({page})=>{
  17 |     const userName=page.locator("//input[@id='user-name']")
  18 |     await userName.fill("standard")
  19 |     const password=page.locator("//input[@id='password']")
  20 |     await password.fill("secret")
  21 |     const button_Login=page.locator("//input[@id='login-button']")
  22 |     await button_Login.click()
  23 |     await expect(page).toHaveURL('https://www.saucedemo.com/')
  24 | })
  25 | test("User Login using valid username and Invalid password",async({page})=>{
  26 |     const userName=page.locator("//input[@id='user-name']")
  27 |     await userName.fill("standard_user")
  28 |     const password=page.locator("//input[@id='password']")
  29 |     await password.fill("secret")
  30 |     const button_Login=page.locator("//input[@id='login-button']")
  31 |     await button_Login.click()
  32 |     await expect(page).toHaveURL('https://www.saucedemo.com/')
  33 | })
  34 | 
  35 | test.only("User Login using In valid username and valid password",async({page})=>{
> 36 |     const invalidusername =faker.internet.username()
     |                            ^ ReferenceError: faker is not defined
  37 |     const invalidpassword =faker.internet.password()
  38 | 
  39 |     const userName=page.locator("//input[@id='user-name']")
  40 |     await userName.fill(invalidusername)
  41 |     const password=page.locator("//input[@id='password']")
  42 |     await password.fill(invalidpassword)
  43 |     const button_Login=page.locator("//input[@id='login-button']")
  44 |     await button_Login.click()
  45 |     await expect(page).toHaveURL('https://www.saucedemo.com/')
  46 | })
```