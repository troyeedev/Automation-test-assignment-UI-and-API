// Simple test data file - keeps credentials and expected values in one place

module.exports = {
    url: 'https://www.saucedemo.com/',

    users: {
        standard: 'standard_user',
        locked: 'locked_out_user',
        performance: 'performance_glitch_user'
    },

    password: 'secret_sauce',

    lockedOutError: 'Epic sadface: Sorry, this user has been locked out.',

    successMessage: 'Thank you for your order!',

    checkoutInfo: {
        firstName: 'Troyee',
        lastName: 'Dev',
        zipCode: '1212'
    }
};
