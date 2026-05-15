const { By, until } = require('selenium-webdriver');

class InventoryPage {
    constructor(driver) {
        this.driver = driver;
        this.pageTitle = By.className('title');
        this.menuButton = By.id('react-burger-menu-btn');
        this.resetLink = By.id('reset_sidebar_link');
        this.logoutLink = By.id('logout_sidebar_link');
        this.closeMenuButton = By.id('react-burger-cross-btn');
        this.sortDropdown = By.className('product_sort_container');
        this.cartIcon = By.id('shopping_cart_container');
        this.cartBadge = By.className('shopping_cart_badge');
        this.productNames = By.className('inventory_item_name');
    }

    async isLoaded() {
        await this.driver.wait(until.urlContains('inventory'), 15000);
        // Wait for an inventory item to actually be on the page
        await this.driver.wait(
            until.elementLocated(By.className('inventory_item')),
            15000
        );
        const title = await this.driver.findElement(this.pageTitle).getText();
        return title === 'Products';
    }

    async openMenu() {
        await this.driver.findElement(this.menuButton).click();
        // Wait for the menu slide-in animation to finish
        const reset = await this.driver.wait(
            until.elementLocated(this.resetLink),
            5000
        );
        await this.driver.wait(until.elementIsVisible(reset), 5000);
        await this.driver.sleep(700);
    }

    async resetAppState() {
        await this.openMenu();
        await this.driver.findElement(this.resetLink).click();
        await this.driver.sleep(500);

        // Close the menu by clicking the X
        const closeBtn = await this.driver.findElement(this.closeMenuButton);
        await closeBtn.click();

        // Wait for the menu to actually finish sliding away
        // The wrapper has aria-hidden=true when fully closed
        await this.driver.wait(async () => {
            const wrapper = await this.driver.findElement(By.className('bm-menu-wrap'));
            const hidden = await wrapper.getAttribute('aria-hidden');
            return hidden === 'true';
        }, 5000).catch(() => { /* fall through */ });

        await this.driver.sleep(500);

        // Refresh to force the cart badge to clear (saucedemo quirk: reset
        // clears server state but the React badge doesn't always re-render)
        await this.driver.navigate().refresh();

        // After refresh, wait for the inventory to be fully re-loaded before
        // any further actions — this is critical for performance_glitch_user
        await this.driver.wait(
            until.elementLocated(By.className('inventory_item')),
            15000
        );
        await this.driver.sleep(500);
    }

    async logout() {
        await this.openMenu();
        await this.driver.findElement(this.logoutLink).click();
    }

    async sortBy(visibleText) {
        // Wait until at least one product is rendered before sorting
        await this.driver.wait(
            until.elementLocated(By.className('inventory_item')),
            15000
        );
        const dropdown = await this.driver.findElement(this.sortDropdown);
        await dropdown.click();
        const option = await this.driver.findElement(
            By.xpath(`//option[text()='${visibleText}']`)
        );
        await option.click();
        // Wait a moment for the list to re-order
        await this.driver.sleep(1000);
    }

    async addProductByName(productName) {
        // saucedemo uses ids like add-to-cart-sauce-labs-backpack
        const id = 'add-to-cart-' + productName.toLowerCase().replace(/ /g, '-');
        const button = await this.driver.wait(
            until.elementLocated(By.id(id)),
            10000
        );
        await this.driver.wait(until.elementIsVisible(button), 5000);
        await button.click();
    }

    async addFirstProduct() {
        // Wait until products are rendered (matters for performance_glitch_user)
        await this.driver.wait(
            until.elementLocated(By.className('inventory_item')),
            15000
        );

        // Get the first product name
        const names = await this.driver.findElements(this.productNames);
        const firstName = await names[0].getText();

        // Click its add-to-cart button
        const items = await this.driver.findElements(By.className('inventory_item'));
        const button = await items[0].findElement(By.css('button[id^="add-to-cart"]'));
        await this.driver.wait(until.elementIsVisible(button), 5000);
        await button.click();

        return firstName;
    }

    async getCartCount() {
        // Wait briefly for the badge to render after a click
        await this.driver.sleep(500);
        try {
            const badge = await this.driver.findElement(this.cartBadge);
            return parseInt(await badge.getText(), 10);
        } catch (e) {
            return 0;
        }
    }

    async goToCart() {
        await this.driver.findElement(this.cartIcon).click();
    }
}

module.exports = InventoryPage;
