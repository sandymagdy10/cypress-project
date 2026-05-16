class NavigationPage {
  visitHomePage() {
    cy.visit('https://practicesoftwaretesting.com/')
  }

  goToLogin() {
    cy.visit('https://practicesoftwaretesting.com/auth/login')
  }

  goToContact() {
    cy.visit('https://practicesoftwaretesting.com/contact')
  }

  goToCart() {
    cy.get('[data-test="nav-cart"]').click()
  }

  clickHomeLogo() {
    cy.get('[data-test="nav-home"]').click()
  }

  openCategoriesMenu() {
    cy.get('[data-test="nav-categories"]').click()
  }

  goToCategory(categoryDataTest) {
    cy.get(`[data-test="${categoryDataTest}"]`).click()
  }
}

export default new NavigationPage()
