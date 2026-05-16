import { Then, When } from '@badeball/cypress-cucumber-preprocessor'
import productPage from '../POM/product_pom'
import navigationPage from '../POM/navigation_pom'

const product = productPage
const nav = navigationPage

Then('I should be on a product detail page', () => {
  cy.url().should('include', '/product/')
})

Then('the product images should be visible', () => {
  product.getProductImages().should('be.visible')
})

When('I open the categories menu', () => {
  nav.openCategoriesMenu()
})

When('I navigate to the {string} category', (category) => {
  nav.goToCategory(category)
})

Then('I should be on the {string} page', (categoryPath) => {
  cy.url().should('include', categoryPath)
})
