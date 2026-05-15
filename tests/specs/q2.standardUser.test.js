const { expect } = require('chai');
const { buildDriver } = require('../driver');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const data = require('../testData');

describe('Q2 - Standard user complete purchase journey', function () {

    let driver, loginPage, inventory, cart, checkout;

    // Products we want to buy (any three from the catalogue)
    const productsToBuy = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ];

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

    it('should login, reset app state, buy 3 items, finish purchase and logout', async function () {

        // Step 1: Login
        await loginPage.open();
        await loginPage.login(data.users.standard, data.password);
        expect(await inventory.isLoaded()).to.be.true;

        // Step 2: Reset App State from hamburger menu
        await inventory.resetAppState();
        expect(await inventory.getCartCount()).to.equal(0);

        // Step 3: Add three products to the cart
        for (const product of productsToBuy) {
            await inventory.addProductByName(product);
        }
        expect(await inventory.getCartCount()).to.equal(3);

        // Step 4: Go to cart and start checkout
        await inventory.goToCart();
        const cartItems = await cart.getItemNames();
        expect(cartItems).to.have.lengthOf(3);
        await cart.proceedToCheckout();

        // Fill the customer info form
        await checkout.fillInfoAndContinue(
            data.checkoutInfo.firstName,
            data.checkoutInfo.lastName,
            data.checkoutInfo.zipCode
        );

        // Step 5: Verify product names on the FINAL checkout page (Overview)
        const overviewNames = await checkout.getProductNames();
        for (const product of productsToBuy) {
            expect(overviewNames).to.include(product, `${product} missing from overview`);
        }

        // Step 6: Verify total = item total + tax
        const itemTotal = await checkout.getItemTotal();
        const tax = await checkout.getTax();
        const total = await checkout.getTotal();

        console.log(`   Item total: $${itemTotal}, Tax: $${tax}, Total: $${total}`);

        // Compare with 2 decimal tolerance
        expect((itemTotal + tax).toFixed(2)).to.equal(total.toFixed(2));

        // Step 7: Finish the purchase
        await checkout.finish();
        const successMsg = await checkout.getSuccessMessage();
        expect(successMsg).to.equal(data.successMessage);

        // Step 8: Go back to inventory, reset state again, then logout
        await checkout.goBackHome();
        await inventory.resetAppState();
        expect(await inventory.getCartCount()).to.equal(0);

        await inventory.logout();

        // Confirm we're back at the login URL
        const currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.match(/saucedemo\.com\/?$/);
    });
});
