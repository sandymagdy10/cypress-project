import { When, Then } from '@badeball/cypress-cucumber-preprocessor'
import cartPage from '../POM/cart_pom'
import productPage from '../POM/product_pom'

const cart = cartPage
const product = productPage

When('I add the product to cart', () => {
  product.addToCart()
})

Then('I should be on the checkout page', () => {
  cy.url().should('include', '/checkout')
})

When('I remove the first product from the cart', () => {
  cart.clickDeleteFirstProduct()
})

Then('the product title should not exist in the cart', () => {
  cart.getProductTitle().should('not.exist')
})

Then('the cart total should be visible', () => {
  cart.getCartTotal().should('be.visible')
})

When('I change the first product quantity to {string}', (quantity) => {
  cart.changeFirstProductQuantity(quantity)
})
