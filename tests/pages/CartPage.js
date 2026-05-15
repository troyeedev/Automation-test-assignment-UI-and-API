const { By } = require('selenium-webdriver');

class CartPage {
    constructor(driver) {
        this.driver = driver;
        this.cartItemNames = By.className('inventory_item_name');
        this.checkoutButton = By.id('checkout');
    }

    async getItemNames() {
        const elements = await this.driver.findElements(this.cartItemNames);
        const names = [];
        for (const el of elements) {
            names.push(await el.getText());
        }
        return names;
    }

    async proceedToCheckout() {
        await this.driver.findElement(this.checkoutButton).click();
    }
}

module.exports = CartPage;
