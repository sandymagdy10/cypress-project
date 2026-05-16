class SearchPage {
  searchFor(query) {
    cy.searchFor(query)
  }

  getProductCards() {
    return cy.get('.card')
  }
}
export default new SearchPage()
