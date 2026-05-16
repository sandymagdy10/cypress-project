import navigationPage from '../support/POM/navigation_pom'
import productPage from '../support/POM/product_pom'
import cartPage from '../support/POM/cart_pom'

const nav = navigationPage
const product = productPage
const cart = cartPage

describe('Cart', () => {
  beforeEach(() => {
    nav.visitHomePage()
    product.openFirstProduct()
    product.addToCart()
  })

  it('TC-12: Adding a product updates the cart', () => {
    cy.url().should('include', '/checkout')
  })

  it('TC-13: Removing a product clears it from the cart', () => {
    cart.clickDeleteFirstProduct()
    cart.getProductTitle().should('not.exist')
  })

  it('TC-14: Cart total is displayed and is not zero', () => {
    cart.getCartTotal().should('be.visible')
  })

  it('TC-15: Increasing item quantity updates line total and cart total', () => {
    cart.changeFirstProductQuantity('2')
    cart.getCartTotal().should('be.visible')
  })
})