describe('Contact Us', () => {
  it('Deve enviar o formulário de contato com sucesso', () => {
    cy.fixture('user').then((user) => {
      cy.visit('https://automationexercise.com');

      cy.contains('Contact us').click();

      cy.contains('Get In Touch').should('be.visible');

      cy.get('[data-qa="name"]').type('Emmett Brown');
      cy.get('[data-qa="email"]').type(user.email);
      cy.get('[data-qa="subject"]').type('Problema com capacitor de fluxo');
      cy.get('[data-qa="message"]').type('Estou tendo dificuldades em atingir 1.21 gigawatts!');

      // Cria arquivo temporário pra upload
      cy.writeFile('cypress/fixtures/temp.txt', 'Arquivo de teste Cypress');
      cy.get('input[name="upload_file"]').selectFile('cypress/fixtures/temp.txt');

      cy.get('[data-qa="submit-button"]').click();

      cy.on('window:confirm', () => true);

      cy.contains('Success! Your details have been submitted successfully.').should('be.visible');

      cy.contains('Home').click();
      cy.url().should('eq', 'https://automationexercise.com/');
    });
  });
});
