class LoginPage {
  enterEmail(email) {
    cy.get('[data-test="email"]').type(email)
  }

  enterPassword(password) {
    cy.get('[data-test="password"]').type(password)
  }

  clickLoginSubmit() {
    cy.get('[data-test="login-submit"]').click()
  }

  clickRegisterLink() {
    cy.get('a[href="/auth/login"]').click()
  }

  getLoginError() {
    return cy.get('[data-test="login-error"]')
  }

  getEmailInput() {
    return cy.get('[data-test="email"]')
  }

  getSignOutNav() {
    return cy.get('[data-test="nav-sign-out"]')
  }
}
export default new LoginPage()
