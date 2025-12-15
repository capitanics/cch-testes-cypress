describe('Automation Exercise - CCH Test', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC01: Pesquisar Produto', () => {
    cy.get('a[href="/products"]').click();
    cy.get('#search_product').type('T-Shirt');
    cy.get('#submit_search').click();
    cy.get('.features_items').should('contain', 'Searched Products');
    cy.get('.product-image-wrapper').should('have.length.at.least', 1);
  });

  it('TC02: Adicionar Produto ao Carrinho', () => {
    cy.get('a[href="/products"]').click();
    // Navegar para detalhes do primeiro produto
    cy.get('.features_items .choose a').first().click();
    // Na pagina de detalhes, adicionar ao carrinho
    cy.get('button.cart').click();
    cy.get('.modal-content').should('be.visible');
    cy.contains('View Cart').click();
    cy.url().should('include', '/view_cart');
    cy.get('#cart_info').should('be.visible');
  });

  it('TC03: Tentar Login com credenciais inválidas', () => {
    cy.get('a[href="/login"]').click();
    cy.get('[data-qa="login-email"]').type('email_errado@teste.com');
    cy.get('[data-qa="login-password"]').type('senhaerrada');
    cy.get('[data-qa="login-button"]').click();
    cy.get('.login-form > form > p').should('contain', 'incorrect');
  });

  it('TC04: Verificar Assinatura (Subscription)', () => {
    cy.scrollTo('bottom');
    cy.get('#susbscribe_email').should('be.visible');
    cy.get('#susbscribe_email').type('teste@teste.com');
    cy.get('#subscribe').click();
    cy.get('.alert-success').should('be.visible').and('contain', 'You have been successfully subscribed!');
  });

  it('TC05: Enviar Formulário de Contato', () => {
    cy.get('a[href="/contact_us"]').click();
    cy.contains('Get In Touch').should('be.visible');
    cy.get('[data-qa="name"]').type('Tester CCH');
    cy.get('[data-qa="email"]').type('tester@cch.com');
    cy.get('[data-qa="subject"]').type('Assunto de Teste');
    cy.get('[data-qa="message"]').type('Esta é uma mensagem de teste automatizada.');
    
    // Stub do window.confirm
    const stub = cy.stub();
    cy.on('window:confirm', stub);
    
    cy.get('[data-qa="submit-button"]').click();
    
    // Verifica se o alerta foi chamado
    // Nota: O site as vezes não usa confirm nativo dependendo da implementação, mas vamos assumir padrão
    // Caso falhe, ajustaremos. AutomationExercise costuma usar confirm nativo para o contact form.
    
    cy.get('.status').should('have.text', 'Success! Your details have been submitted successfully.');
  });

});