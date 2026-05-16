import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import loginPage from '../POM/login_pom'
import navigationPage from '../POM/navigation_pom'

const login = loginPage
const nav = navigationPage

Given('I open the login page', () => {
  nav.goToLogin()
})



When('I login with valid credentials', function () {
  login.enterEmail(this.data.validUser.email)
  login.enterPassword(this.data.validUser.password)
  login.clickLoginSubmit()
})

Then('I should see the sign out button', () => {
  login.getSignOutNav().should('exist')
})

When('I login with invalid credentials', function () {
  login.enterEmail(this.data.invalidUser.email)
  login.enterPassword(this.data.invalidUser.password)
  login.clickLoginSubmit()
})

Then('I should see a login error message', () => {
  login.getLoginError().should('be.visible')
})

When('I submit an empty login form', () => {
  login.clickLoginSubmit()
})

When('I click the register link', () => {
  login.clickRegisterLink()
})

Then('the email input should show a validation error', () => {
  login.getEmailInput().should('have.class', 'is-invalid')
})
