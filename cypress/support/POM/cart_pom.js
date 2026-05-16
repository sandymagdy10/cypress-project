class CartPage {
  getCartTotal() {
    return cy.get('[data-test="cart-total"]')
  }

  getProductTitle() {
    return cy.get('[data-test="product-title"]')
  }

  getProductQuantity() {
    return cy.get('[data-test="product-quantity"]')
  }

  clickDeleteFirstProduct() {
    cy.get('td a.btn-danger', { timeout: 10000 }).first().click()
  }

  changeFirstProductQuantity(qty) {
    this.getProductQuantity().first().clear().type(qty)
  }
}
export default new CartPage()
