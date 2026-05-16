class ContactPage {
  fillContactForm(data) {
    cy.fillContactForm(data)
  }

  selectSubject(subject) {
    cy.get("#subject").select(subject)
  }

  // uploadFile(fileName){
  //   cy.get("#attachment").attachFile(fileName)

  // }

  clickSubmit() {
    cy.get('[data-test="contact-submit"]').click()
  }

  getSuccessAlert() {
    return cy.get('.alert-success')
  }

  getFirstNameError() {
    return cy.get('[data-test="first-name-error"]')
  }
}
export default new ContactPage()
