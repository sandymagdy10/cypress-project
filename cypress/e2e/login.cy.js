import loginPage from '../support/POM/login_pom'
import navigationPage from '../support/POM/navigation_pom'

const login = loginPage
const nav = navigationPage

describe('Login Tests', () => {
  beforeEach(() => {
    nav.goToLogin()
    cy.fixture('example').as('data')
  })

  it('TC-01: Valid credentials log the user in successfully', function() {
    login.enterEmail(this.data.validUser.email)
    login.enterPassword(this.data.validUser.password)
    login.clickLoginSubmit()
    login.getSignOutNav().should('exist')
  })

  it('TC-02: Invalid credentials show an error message', function() {
    login.enterEmail(this.data.invalidUser.email)
    login.enterPassword(this.data.invalidUser.password)
    login.clickLoginSubmit()
    login.getLoginError().should('be.visible')
  })

  it('TC-03: Submitting an empty form shows validation errors', () => {
    login.clickLoginSubmit()
    login.clickRegisterLink()
    login.getEmailInput().should('have.class', 'is-invalid')
  })
})