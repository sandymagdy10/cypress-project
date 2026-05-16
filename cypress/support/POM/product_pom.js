class ProductPage {
  openFirstProduct() {
    cy.openFirstProduct()
  }

  addToCart() {
    cy.addToCart()
  }

  getProductImages() {
    return cy.get('img')
  }
}
export default new ProductPage()
