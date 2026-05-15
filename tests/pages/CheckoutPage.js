const { By } = require('selenium-webdriver');

class CheckoutPage {
    constructor(driver) {
        this.driver = driver;

        // Step 1 - info form
        this.firstNameInput = By.id('first-name');
        this.lastNameInput = By.id('last-name');
        this.postalCodeInput = By.id('postal-code');
        this.continueButton = By.id('continue');

        // Step 2 - overview
        this.productNames = By.className('inventory_item_name');
        this.itemTotalLabel = By.className('summary_subtotal_label');
        this.taxLabel = By.className('summary_tax_label');
        this.totalLabel = By.className('summary_total_label');
        this.finishButton = By.id('finish');

        // Step 3 - complete
        this.successHeader = By.className('complete-header');
    }

    async fillInfoAndContinue(firstName, lastName, zip) {
        await this.driver.findElement(this.firstNameInput).sendKeys(firstName);
        await this.driver.findElement(this.lastNameInput).sendKeys(lastName);
        await this.driver.findElement(this.postalCodeInput).sendKeys(zip);
        await this.driver.findElement(this.continueButton).click();
    }

    async getProductNames() {
        const elements = await this.driver.findElements(this.productNames);
        const names = [];
        for (const el of elements) {
            names.push(await el.getText());
        }
        return names;
    }

    async getItemTotal() {
        const text = await this.driver.findElement(this.itemTotalLabel).getText();
        // text is like "Item total: $29.99"
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async getTax() {
        const text = await this.driver.findElement(this.taxLabel).getText();
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async getTotal() {
        const text = await this.driver.findElement(this.totalLabel).getText();
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async finish() {
        await this.driver.findElement(this.finishButton).click();
    }

    async getSuccessMessage() {
        return await this.driver.findElement(this.successHeader).getText();
    }

    async goBackHome() {
        await this.driver.findElement(By.id('back-to-products')).click();
    }
}

module.exports = CheckoutPage;
