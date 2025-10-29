describe('Place Order', () => {
  it('Deve realizar um pedido após registrar um novo usuário', () => {
    const timestamp = new Date().getTime();
    const email = `qa-tester-${timestamp}@test.com`;

    cy.visit('https://automationexercise.com');
    cy.get('a[href="/login"]').click();

    cy.get('[data-qa="signup-name"]').type('Marty McFly');
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.get('#id_gender1').check();
    cy.get('[data-qa="password"]').type('minhaSenha123');
    cy.get('#days').select('12');
    cy.get('#months').select('May');
    cy.get('#years').select('1985');
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    cy.get('[data-qa="first_name"]').type('Marty');
    cy.get('[data-qa="last_name"]').type('McFly');
    cy.get('[data-qa="company"]').type('Dr. E. Brown Enterprises');
    cy.get('[data-qa="address"]').type('9303 Lyon Drive');
    cy.get('[data-qa="country"]').select('United States');
    cy.get('[data-qa="state"]').type('California');
    cy.get('[data-qa="city"]').type('Hill Valley');
    cy.get('[data-qa="zipcode"]').type('95420');
    cy.get('[data-qa="mobile_number"]').type('+1 555 1955');
    cy.get('[data-qa="create-account"]').click();

    cy.contains('Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();

    cy.contains('Logged in as').should('be.visible');

    cy.get('.features_items .product-image-wrapper').first().within(() => {
      cy.contains('Add to cart').click();
    });

    cy.contains('View Cart').click();
    cy.url().should('include', '/view_cart');
    cy.contains('Proceed To Checkout').click();

    cy.contains('Address Details').should('be.visible');
    cy.contains('Review Your Order').should('be.visible');

    cy.get('textarea[name="message"]').type('Por favor, entregar até 21/10/2015.');
    cy.contains('Place Order').click();

    cy.get('[data-qa="name-on-card"]').type('Marty McFly');
    cy.get('[data-qa="card-number"]').type('5555555555554444');
    cy.get('[data-qa="cvc"]').type('123');
    cy.get('[data-qa="expiry-month"]').type('12');
    cy.get('[data-qa="expiry-year"]').type('2030');
    cy.get('[data-qa="pay-button"]').click();

    cy.contains('Order Placed!').should('be.visible');
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible');

    cy.get('a[href="/delete_account"]').click();
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});
