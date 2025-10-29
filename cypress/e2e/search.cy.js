describe('Search Product', () => {
  it('Deve buscar um produto e exibir os resultados relacionados', () => {
    cy.visit('https://automationexercise.com');

    cy.contains('Products').click();
    cy.contains('All Products').should('be.visible');

    cy.get('#search_product').type('Tshirt');
    cy.get('#submit_search').click();

    cy.contains('Searched Products').should('be.visible');
    cy.get('.features_items .product-image-wrapper').should('exist');
  });
});
