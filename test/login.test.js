const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Login Feature', function () {
    
    this.timeout(30000);

    let driver;

    before(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();
    });

    it('should login successfully', async function () {
        await driver.get('https://belajar-bareng.onrender.com/');
    
        const usernameInput = await driver.findElement(
            By.css('[data-testid="username-input"]')
        );
    
        const passwordInput = await driver.findElement(
            By.css('[data-testid="password-input"]')
        );
    
        const loginButton = await driver.findElement(
            By.css('[data-testid="login-button"]')
        );
    
        await usernameInput.sendKeys('admin');
        await passwordInput.sendKeys('admin');
    
        await loginButton.click();


        const addButton = await driver.wait(
            until.elementLocated(
                By.css('[data-testid="add-button"]')
            ),
            5000
        );
        
        assert.ok(await addButton.isDisplayed());
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});