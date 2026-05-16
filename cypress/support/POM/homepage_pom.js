class HomePage {
  getProductCards() {
    return cy.get('.card')
  }
}
export default new HomePage()
