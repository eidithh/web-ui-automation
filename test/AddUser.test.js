const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Add User Feature', function () {

    this.timeout(30000);

    let driver;

    before(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();
    });

    it('should add user successfully', async function () {

        // 1. Buka website
        await driver.get('https://belajar-bareng.onrender.com/');

        // 2. Login
        const usernameLogin = await driver.findElement(
            By.css('[data-testid="username-input"]')
        );

        const passwordLogin = await driver.findElement(
            By.css('[data-testid="password-input"]')
        );

        const loginButton = await driver.findElement(
            By.css('[data-testid="login-button"]')
        );

        await usernameLogin.sendKeys('admin');
        await passwordLogin.sendKeys('admin');
        await loginButton.click();

        // 3. Tunggu dan klik tombol Add
        const addButton = await driver.wait(
            until.elementLocated(
                By.css('[data-testid="add-button"]')
            ),
            10000
        );

        await addButton.click();

        // 4. Isi form Add User
        const usernameInput = await driver.wait(
            until.elementLocated(
                By.css('[data-testid="username-input"]')
            ),
            10000
        );

        const ageInput = await driver.findElement(
            By.css('[data-testid="age-input"]')
        );

        const submitButton = await driver.findElement(
            By.css('[data-testid="submit-button"]')
        );

        await usernameInput.sendKeys('Aditest');
        await ageInput.sendKeys('27');

        // 5. Submit
        await submitButton.click();

        // 6. Assertion popup success
        const successToast = await driver.wait(
            until.elementLocated(
                By.css('[data-testid="toast-item-success-added"]')
            ),
            10000
        );

        await driver.wait(
            until.elementIsVisible(successToast),
            10000
        );

        const toastContent = await driver.findElement(
            By.css('[data-testid="toast-content"]')
        );

        const successMessage = await toastContent.getText();

        assert.ok(
            successMessage.includes('User successfully added'),
            'Success message should confirm user was added'
        );
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});