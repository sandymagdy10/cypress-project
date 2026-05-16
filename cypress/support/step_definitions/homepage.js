import { Then, When } from '@badeball/cypress-cucumber-preprocessor'
import homePage from '../POM/homepage_pom'
import navigationPage from '../POM/navigation_pom'

const home = homePage
const nav = navigationPage

Then('the page title should include {string}', (title) => {
  cy.title().should('include', title)
})

Then('the product cards should be visible', () => {
  home.getProductCards().should('be.visible')
})

When('I click the Home logo', () => {
  nav.clickHomeLogo()
})

Then('I should be on the homepage', () => {
  cy.url().should('eq', 'https://practicesoftwaretesting.com/')
})
