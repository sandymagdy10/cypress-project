describe('test contact', () => {
  it('contactus', () => {
    cy.visit('https://automationexercise.com/')
    cy.get('[href="/contact_us"]').click()
    cy.url().should('include', 'contact_us')
  })
})