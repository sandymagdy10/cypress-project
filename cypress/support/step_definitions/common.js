import { Given, When } from '@badeball/cypress-cucumber-preprocessor'
import navigationPage from '../POM/navigation_pom'
import productPage from '../POM/product_pom'

const nav = navigationPage
const product = productPage

Given('I load the example test data', function () {
  cy.fixture('example').as('data')
})

Given('I open the homepage', () => {
  nav.visitHomePage()
})

When('I open the first product', () => {
  product.openFirstProduct()
})
