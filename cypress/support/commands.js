// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
Cypress.Commands.add('login', (username, password) => {
    cy.get('input[data-test="username"]').type(username);
    cy.log('Entered username: ' + username);
    cy.get('input[data-test="password"]').type(password);
    cy.log('Entered password: ' + password);
    cy.get('input[data-test="login-button"]').click();
    cy.log('Clicked Login Button');
    cy.contains('div[class="app_logo"]', 'Swag Labs').should('be.visible');
    cy.log('Swag Labs Logo is displayed on homepage');
});
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
Cypress.Commands.add('addRandomProductsToCart', () => {
    cy.get('div[data-test="inventory-item"] button')
        .should('have.length', 6)
        .each(($item, $index) => {
            if ($index < 3) {
                cy.get($item).click();
            }
        });
    cy.log('Added 3 random products to cart');
    cy.get('div[id="shopping_cart_container"]').click();
    cy.log('Clicked on Checkout Icon');
    cy.contains('span[data-test="title"]', 'Your Cart').should('be.visible');
});
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
Cypress.Commands.add('addCheckoutInformation', (userFirstName, userLastName, userPostalCode) => {
    cy.get('button[data-test="checkout"]').click();
    cy.log('Clicked on Checkout Button');
    cy.get('input[data-test="firstName"]').type(userFirstName);
    cy.get('input[data-test="lastName"]').type(userLastName);
    cy.get('input[data-test="postalCode"]').type(userPostalCode);
    cy.get('input[data-test="continue"]').click();
    cy.log('Entered checkout information and clicked on Continue Button');
});
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('completeProductPurchase', () => {
    cy.get('button[data-test="finish"]').click();
    cy.get('h2[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    cy.get('div[data-test="complete-text"]').should('have.text', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});

// Cypress.Commands.add('addProductsToCartbasedOnBudget', budget => {
//     let prices = [];

//     cy
//         .get('[data-test="inventory-item-price"]')
//         .each($el => {
        
//     })
// })