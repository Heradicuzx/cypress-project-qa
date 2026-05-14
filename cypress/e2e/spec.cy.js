describe('Login Portal Comercial', () => {

  it('Iniciar sesion correctamente', () => {

    cy.visit('https://portal-comercial.controlonlineinternational.com/')

    cy.get('input').eq(0).type('JohnDoe')

    cy.get('input').eq(1).type('PruebaH.1234')





        cy.window().then((win) => {

  win.grecaptcha = {

    getResponse: () => 'token-falso-para-test',

  };

});

cy.contains('Ingresar', { timeout: 10000 }).click();



  cy.contains('Ingresar')
  .should('be.visible')
  .click({ force: true })

cy.get('img[alt="Radicación"]').trigger('mouseover', {force: true})

cy.contains('Radicación ventanilla recibida')
  .should('be.visible')
  .click({ force: true })


  })

})