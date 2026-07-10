import{test,expect} from '@playwright/test'
test("Frames in Playwright",async({page})=>{
    await page.goto("https://demoqa.com/frames")
    const frame=page.frameLocator('#frame1')
    console.log(await frame.locator('#sampleHeading').textContent())//-tofetch the content
    await expect(frame.locator('#sampleHeading')).toHaveText('This is a sample page') //assertion
})