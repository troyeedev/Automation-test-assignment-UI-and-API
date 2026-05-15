const { expect } = require('chai');
const { buildDriver } = require('../driver');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const data = require('../testData');

describe('Q3 - performance_glitch_user purchase with Z-A sort', function () {

    let driver, loginPage, inventory, cart, checkout;

    before(async function () {
        driver = await buildDriver();
        loginPage = new LoginPage(driver);
        inventory = new InventoryPage(driver);
        cart = new CartPage(driver);
        checkout = new CheckoutPage(driver);
    });

    after(async function () {
        if (driver) await driver.quit();
    });

    it('should login, reset, sort Z-A, buy first product, complete purchase and logout', async function () {

        // Step 1: Login (this user has intentional slow page loads)
        await loginPage.open();
        await loginPage.login(data.users.performance, data.password);
        expect(await inventory.isLoaded()).to.be.true;

        // Step 2: Reset App State
        await inventory.resetAppState();
        expect(await inventory.getCartCount()).to.equal(0);

        // Step 3: Sort by Name (Z to A)
        await inventory.sortBy('Name (Z to A)');

        // Step 4: Add the first product (whatever appears first after Z-A sort)
        const firstProduct = await inventory.addFirstProduct();
        console.log(`   First product after Z-A sort: ${firstProduct}`);
        expect(await inventory.getCartCount()).to.equal(1);

        // Step 5: Go to cart -> checkout
        await inventory.goToCart();
        const cartItems = await cart.getItemNames();
        expect(cartItems).to.have.lengthOf(1);
        expect(cartItems[0]).to.equal(firstProduct);

        await cart.proceedToCheckout();
        await checkout.fillInfoAndContinue(
            data.checkoutInfo.firstName,
            data.checkoutInfo.lastName,
            data.checkoutInfo.zipCode
        );

        // Step 6: Verify all products' names (just the one in this case)
        const overviewNames = await checkout.getProductNames();
        expect(overviewNames).to.have.lengthOf(1);
        expect(overviewNames[0]).to.equal(firstProduct);

        // Step 7: Verify total price math
        const itemTotal = await checkout.getItemTotal();
        const tax = await checkout.getTax();
        const total = await checkout.getTotal();
        console.log(`   Item total: $${itemTotal}, Tax: $${tax}, Total: $${total}`);
        expect((itemTotal + tax).toFixed(2)).to.equal(total.toFixed(2));

        // Step 8: Finish purchase
        await checkout.finish();
        const successMsg = await checkout.getSuccessMessage();
        expect(successMsg).to.equal(data.successMessage);

        // Step 9: Reset app state again and logout
        await checkout.goBackHome();
        await inventory.resetAppState();
        expect(await inventory.getCartCount()).to.equal(0);

        await inventory.logout();
        const currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.match(/saucedemo\.com\/?$/);
    });
});
