import 'cypress-file-upload';

Cypress.Commands.add('visitHomePage', () => {
  cy.visit('https://practicesoftwaretesting.com/')
})

Cypress.Commands.add('login', (email, password) => {
  cy.get('[data-test="email"]').type(email)
  cy.get('[data-test="password"]').type(password)
  cy.get('[data-test="login-submit"]').click()
})

Cypress.Commands.add('searchFor', (query) => {
  cy.get('[data-test="search-query"]').type(query)
  cy.get('[data-test="search-submit"]').click()
})

Cypress.Commands.add('openFirstProduct', () => {
  cy.get('a.card', { timeout: 10000 }).first().click()
})

Cypress.Commands.add('addToCart', () => {
  cy.get('[data-test="add-to-cart"]', { timeout: 10000 }).click()
  cy.get('[data-test="nav-cart"]', { timeout: 10000 }).click()
})

Cypress.Commands.add('fillContactForm', (data) => {
  cy.get('[data-test="first-name"]').type(data.firstName)
  cy.get('[data-test="last-name"]').type(data.lastName)
  cy.get('[data-test="email"]').type(data.email)
  if (data.subject) cy.get('[data-test="subject"]').select(data.subject)
  cy.get('[data-test="message"]').type(data.message)
})
