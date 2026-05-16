import homePage from '../support/POM/homepage_pom'
import navigationPage from '../support/POM/navigation_pom'

const home = homePage
const nav = navigationPage

describe('Homepage', () => {
  beforeEach(() => {
    nav.visitHomePage()
  })

  it('TC-04: Homepage loads with correct title and product cards', () => {
    cy.title().should('include', 'Practice Software Testing')
    home.getProductCards().should('be.visible')
  })

  it('TC-05: Logo / Home nav click navigates back to homepage', () => {
    nav.goToLogin()
    nav.clickHomeLogo()
    cy.url().should('eq', 'https://practicesoftwaretesting.com/')
  })
})